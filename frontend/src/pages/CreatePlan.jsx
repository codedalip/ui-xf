// frontend/src/pages/CreatePlan.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { simulatePortfolio } from "../api";

export default function CreatePlan() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    amount: "",
    risk: 5,
    horizon: "",
    goal: "",
    bankRate: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await simulatePortfolio({
        amount: Number(form.amount),
        risk: Number(form.risk),
        horizon: Number(form.horizon),
        goal: form.goal,
      });

      navigate("/results", {
        state: {
          input: form,   // <-- includes bankRate too
          result: res.data,
        },
      });
    } catch (err) {
      console.error(err);
      alert("Failed to simulate portfolio");
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-card p-6 rounded-xl shadow-lg mt-10">
      <h1 className="text-3xl font-bold mb-4 text-center">Create New Plan</h1>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Goal Name */}
        <div>
          <label className="block mb-1 font-semibold">Goal Name</label>
          <input
            type="text"
            name="goal"
            value={form.goal}
            onChange={handleChange}
            className="input"
            placeholder="e.g. Retirement, Car, Education"
            required
          />
        </div>

        {/* Amount */}
        <div>
          <label className="block mb-1 font-semibold">
            Investment Amount (₹)
          </label>
          <input
            type="number"
            name="amount"
            value={form.amount}
            onChange={handleChange}
            className="input"
            placeholder="e.g. 5000"
            required
          />
        </div>

        {/* Horizon */}
        <div>
          <label className="block mb-1 font-semibold">
            Time Horizon (Years)
          </label>
          <input
            type="number"
            name="horizon"
            value={form.horizon}
            onChange={handleChange}
            className="input"
            placeholder="e.g. 10"
            required
          />
        </div>

        {/* Risk Level */}
        <div>
          <label className="block mb-1 font-semibold">
            Risk Level: {form.risk}
          </label>
          <input
            type="range"
            name="risk"
            min="1"
            max="10"
            value={form.risk}
            onChange={handleChange}
            className="w-full"
          />
        </div>

        {/* Bank Rate */}
        <div>
          <label className="block mb-1 font-semibold">
            Bank Annual Interest Rate (%)
          </label>
          <input
            type="number"
            name="bankRate"
            value={form.bankRate}
            onChange={handleChange}
            placeholder="e.g. 6.5"
            className="input"
            required
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-3 rounded-lg bg-gradient-to-r from-[#06B6D4] to-[#8B5CF6] text-black font-semibold"
        >
          Simulate Investment
        </button>
      </form>
    </div>
  );
}
