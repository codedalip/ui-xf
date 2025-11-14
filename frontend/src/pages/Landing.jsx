import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <section className="grid gap-8 md:grid-cols-2 items-center">
      <div className="space-y-6">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          Building <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#06B6D4] to-[#8B5CF6]">Future</span> Assets
        </h1>
        <p className="text-white/70 max-w-xl">
          Smart Investment & Savings Optimizer transforms complex financial math into simple recommendations.
          Use simulations, modern portfolio ideas, and AI summaries to plan your goals.
        </p>

        <div className="flex gap-4 items-center">
          <Link to="/create" className="px-6 py-3 rounded-lg bg-gradient-to-r from-[#06B6D4] to-[#8B5CF6] text-black font-semibold">
            Get Started
          </Link>
          <Link to="/about" className="text-sm text-white/70 underline">Learn more</Link>
        </div>
      </div>

      <div className="bg-card p-6 rounded-2xl shadow-2xl">
        <div className="text-sm text-white/70 mb-4">Preview — Monte Carlo paths</div>
        <div className="h-56 grid place-items-center">
          <img src="https://images.unsplash.com/photo-1559526324-593bc073d938?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=8f5a3f7b6f8c7b2a8a9bfc7b8f5a2ec6" alt="chart preview" className="w-full h-full object-cover rounded-xl opacity-90" />
        </div>
      </div>
    </section>
  );
}
