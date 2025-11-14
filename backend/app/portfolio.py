# backend/app/portfolio.py
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import numpy as np
import math
from typing import List, Dict

router = APIRouter()

class SimRequest(BaseModel):
    amount: float
    risk: int            # 1..10
    horizon: int         # years
    goal: str = "Goal"
    n_sims: int = 5000   # number of monte-carlo runs
    steps_per_year: int = 1  # annual steps

def _risk_to_alloc(risk: int):
    """
    Map user risk (1..10) to allocation.
    More advanced allocators may use MPT or LP.
    For hackathon: simple linear mapping:
      - equity weight from 10% (risk=1) to 90% (risk=10)
      - rest to bonds and cash
    """
    eq = 10 + (risk - 1) * 8  # 10 .. 82
    bonds = 100 - eq
    cash = 0
    return {"equity": round(eq, 2), "bonds": round(bonds, 2), "cash": cash}

@router.post("/simulate")
async def simulate_portfolio(req: SimRequest):
    if req.amount <= 0 or req.horizon < 1:
        raise HTTPException(status_code=400, detail="Invalid input")

    alloc = _risk_to_alloc(req.risk)

    # assumptions for asset returns (annual expected return, volatility)
    # These are illustrative; tune for your use-case.
    mu_equity = 0.08 + (req.risk - 5) * 0.01  # higher risk -> slightly higher mean
    sigma_equity = 0.16 + (10 - req.risk) * 0.01
    mu_bonds = 0.03
    sigma_bonds = 0.05

    # correlation between equity and bonds
    corr = -0.1

    cov = np.array([
        [sigma_equity**2, corr * sigma_equity * sigma_bonds],
        [corr * sigma_equity * sigma_bonds, sigma_bonds**2]
    ])

    mean = np.array([mu_equity, mu_bonds])

    n_steps = req.horizon * req.steps_per_year
    n_sims = req.n_sims
    # pre-allocate results
    final_values = np.zeros(n_sims)
    # store median/p10/p90 per year (at step boundaries)
    yearly_values = np.zeros((n_steps + 1, n_sims))

    # initial weights
    w_eq = alloc["equity"] / 100.0
    w_bonds = alloc["bonds"] / 100.0

    initial = req.amount
    yearly_values[0, :] = initial

    # Simulate continuous compounding each step using lognormal approx
    rng = np.random.default_rng()
    chol = np.linalg.cholesky(cov)

    for sim in range(n_sims):
        value = initial
        path = [value]
        # sample correlated returns for each year
        normals = rng.standard_normal((n_steps, 2))
        correlated = normals @ chol.T + mean  # approx annual returns (not scaled)
        for t in range(n_steps):
            # approximate annualized returns (this is simple and fast)
            re = correlated[t, 0]
            rb = correlated[t, 1]
            # portfolio return = weighted sum (approx)
            port_ret = w_eq * re + w_bonds * rb
            # apply compound
            value = value * (1 + port_ret)
            path.append(value)
        yearly_values[:, sim] = np.array(path)

    # compute percentiles per year
    p10 = np.percentile(yearly_values, 10, axis=1).tolist()
    p50 = np.percentile(yearly_values, 50, axis=1).tolist()
    p90 = np.percentile(yearly_values, 90, axis=1).tolist()

    # build timeseries points (year labels)
    years = list(range(0, req.horizon + 1))

    # statistics
    final_vals = yearly_values[-1, :]
    expected_final = float(np.mean(final_vals))
    median_final = float(np.median(final_vals))
    p10_final = float(np.percentile(final_vals, 10))
    p90_final = float(np.percentile(final_vals, 90))

    # approximate CAGR
    cagr = (expected_final / req.amount) ** (1 / req.horizon) - 1

    result = {
        "allocation": alloc,
        "years": years,
        "p10": p10,
        "p50": p50,
        "p90": p90,
        "expected_final": expected_final,
        "median_final": median_final,
        "p10_final": p10_final,
        "p90_final": p90_final,
        "cagr": cagr,
        # give front-end a small sample of the median series for charting
        "median_series": p50,
    }

    return result
