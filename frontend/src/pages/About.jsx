export default function About() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Smart Investment & Savings Optimizer</h2>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="bg-card p-6 rounded-xl">
          <h3 className="font-semibold text-lg">Our Story</h3>
          <p className="mt-3 text-white/70">
            We are engineering students building tools that make finance accessible.
            The optimizer runs simulations and suggests portfolio splits to meet goals.
          </p>
        </div>

        <div className="bg-card p-6 rounded-xl">
          <h3 className="font-semibold text-lg">What we built</h3>
          <ul className="list-disc ml-5 mt-3 text-white/70 space-y-2">
            <li>Allocation engine</li>
            <li>Monte Carlo simulations</li>
            <li>Time-value calculations</li>
            <li>AI summaries (simple)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
