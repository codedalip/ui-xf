import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
const api = axios.create({ baseURL: API_URL });

export const simulatePortfolio = (payload) =>
  api.post("/api/portfolio/simulate", payload);

export const generateAISummary = (payload) =>
  api.post("/api/ai/summary", payload);

export default api;
