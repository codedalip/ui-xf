// frontend/src/pages/Results.jsx
import { useLocation } from "react-router-dom";
import { useState, useMemo, useCallback } from "react";

import ChartComponent from "../components/ChartComponent.jsx";
import BarChartComparison from "../components/BarChartComparison.jsx";
import PieChartAllocation from "../components/PieChartAllocation.jsx";
import RiskToggle from "../components/RiskToggle.jsx";

import { generateAISummary, simulatePortfolio } from "../api";

export default function Results() {
  const { state } = useLocation();
  const input = state?.input;
  const initialResult = state?.result;

  const [currentResult, setCurrentResult] = useState(initialResult);
  const [summary, setSummary] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);
  const [loadingRisk, setLoadingRisk] = useState(false);
  const [selectedRisk, setSelectedRisk] = useState(Number(input.risk ?? 5));

  if (!initialResult || !input) {
    return (
      <div className="text-center mt-20 text-white/70">
        No result — please create a plan first.
      </div>
    );
  }

  // ------------------------------
  // Bank FD Series
  // ------------------------------
  const bankRate = Number(input.bankRate) / 100;

  const bankSeries = useMemo(() => {
    return currentResult.years.map((year) =>
      Number(input.amount) * Math.pow(1 + bankRate, year)
    );
  }, [input.amount, bankRate, currentResult.years]);

  // ------------------------------
  // RISK CHANGE → Re-simulate
  // ------------------------------
  const handleRiskChange = useCallback(
    async (riskValue) => {
      if (riskValue === selectedRisk) return;

      setSelectedRisk(riskValue);
      setLoadingRisk(true);

      try {
        const payload = {
          amount: Number(input.amount),
          risk: Number(riskValue),
          horizon: Number(input.horizon),
          goal: input.goal,
        };

        const res = await simulatePortfolio(payload);
        setCurrentResult(res.data);
      } catch (err) {
        console.error(err);
        alert("Failed to update portfolio.");
      } finally {
        setLoadingRisk(false);
      }
    },
    [input, selectedRisk]
  );

  // ------------------------------
  // AI SUMMARY → Gemini
  // ------------------------------
  const askSummary = async () => {
    setLoadingAI(true);
    try {
      const payload = {
        allocation: currentResult.allocation,
        horizon: input.horizon,
        expected_final: currentResult.expected_final,
        median_final: currentResult.median_final,
        p10_final: currentResult.p10_final,
        p90_final: currentResult.p90_final,
        goal: input.goal,
      };

      const res = await generateAISummary(payload);
      setSummary(res.data.summary);
    } catch (e) {
      console.error(e);
      alert("AI summary failed");
    } finally {
      setLoadingAI(false);
    }
  };

  // ------------------------------
  // Final Values
  // ------------------------------
  const optimizedFinal = Math.round(currentResult.p50.at(-1));
  const bankFinal = Math.round(bankSeries.at(-1));

  return (
    <div className="w-full flex flex-col lg:flex-row gap-8">

      {/* ---------------------- LEFT MAIN AREA ---------------------- */}
      <div className="flex-1 max-w-[78%] space-y-8">

        {/* Top Chart Card */}
        <div className="bg-card p-7 rounded-2xl shadow-lg w-full">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <h3 className="text-3xl font-bold">
                {input.goal} — {input.horizon} years
              </h3>

              <div className="mt-1 text-white/70 text-lg">
                Expected Final:
                <span className="text-primary font-semibold ml-2">
                  ₹{Math.round(currentResult.expected_final).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Risk Toggle */}
            <RiskToggle
              value={selectedRisk}
              onChange={handleRiskChange}
              loading={loadingRisk}
            />
          </div>

          <div className="mt-6 w-full">
            <ChartComponent
              years={currentResult.years}
              median={currentResult.p50}
              p10={currentResult.p10}
              p90={currentResult.p90}
              bank={bankSeries}
            />
          </div>
        </div>

        {/* Bar + Pie Side-by-side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Bar Chart */}
          <div className="bg-card p-6 rounded-xl shadow-lg w-full">
            <h4 className="text-lg font-semibold mb-4">Optimized vs Bank FD</h4>
            <BarChartComparison optimized={optimizedFinal} bank={bankFinal} />
          </div>

          {/* Pie Chart */}
          <div className="bg-card p-6 rounded-xl shadow-lg flex flex-col gap-4 w-full">
            <h4 className="text-lg font-semibold">Portfolio Allocation</h4>

            <div className="flex items-center gap-6">
              <div style={{ width: 150, height: 150 }}>
                <PieChartAllocation allocation={currentResult.allocation} />
              </div>

              <div className="text-white/80">
                <div>
                  Equity:
                  <span className="text-primary font-semibold ml-1">
                    {currentResult.allocation.equity}%
                  </span>
                </div>
                <div>
                  Bonds:
                  <span className="text-primary font-semibold ml-1">
                    {currentResult.allocation.bonds}%
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* ---------------------- RIGHT SIDEBAR ---------------------- */}
      <aside className="lg:w-[300px] w-full bg-card p-6 rounded-xl shadow-xl space-y-6">

        <div>
          <h4 className="font-semibold text-xl mb-2">Simulation Output</h4>
          <div>Median: ₹{Math.round(currentResult.median_final).toLocaleString()}</div>
          <div>P10: ₹{Math.round(currentResult.p10_final).toLocaleString()}</div>
          <div>P90: ₹{Math.round(currentResult.p90_final).toLocaleString()}</div>
          <div>CAGR: {(currentResult.cagr * 100).toFixed(2)}%</div>
        </div>

        <div className="p-4 rounded-lg bg-[#0a1725] border border-[#1d2a3a]">
          <h4 className="font-semibold text-lg mb-2">Gain Over Bank</h4>

          <div className="text-white/80">
            Bank Final:
            <span className="text-yellow-300 font-semibold ml-1">
              ₹{bankFinal.toLocaleString()}
            </span>
          </div>

          <div className="text-white/80">
            Optimized:
            <span className="text-primary font-semibold ml-1">
              ₹{optimizedFinal.toLocaleString()}
            </span>
          </div>

          <div className="mt-2 font-semibold text-green-400">
            Gain: ₹{(optimizedFinal - bankFinal).toLocaleString()}
          </div>
        </div>

        <button
          onClick={askSummary}
          disabled={loadingAI}
          className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-[#06B6D4] to-[#8B5CF6] text-black font-bold disabled:opacity-60"
        >
          {loadingAI ? "Generating..." : "AI Summary (Gemini)"}
        </button>

        {summary && (
          <div className="p-3 bg-[#0b1622] rounded text-white/80 leading-relaxed border border-[#1d2a3a]">
            <div dangerouslySetInnerHTML={{ __html: summary.replace(/\n/g, "<br/>") }} />
          </div>
        )}
      </aside>
    </div>
  );
}
