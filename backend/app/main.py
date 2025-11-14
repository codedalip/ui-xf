from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .portfolio import router as portfolio_router
from .ai import router as ai_router

app = FastAPI(title="Smart Investment Optimizer API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(portfolio_router, prefix="/api/portfolio", tags=["portfolio"])
app.include_router(ai_router, prefix="/api/ai", tags=["ai"])

@app.get("/")
def home():
    return {"message": "Backend Running!"}
