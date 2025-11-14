import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const loc = useLocation();
  return (
    <header className="w-full py-4 px-6 bg-transparent backdrop-blur-sm border-b border-white/5">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4] flex items-center justify-center text-white font-bold shadow-lg">
            SI
          </div>
          <div>
            <div className="text-lg font-bold">Smart Investment</div>
            <div className="text-xs text-white/60 -mt-1">Savings Optimizer</div>
          </div>
        </Link>

        <nav className="flex items-center gap-4">
          <Link className={`text-sm ${loc.pathname === "/" ? "text-primary" : "text-white/80"}`} to="/">Home</Link>
          <Link className={`text-sm ${loc.pathname === "/about" ? "text-primary" : "text-white/80"}`} to="/about">About</Link>
          <Link className={`ml-4 px-4 py-2 rounded-lg text-sm font-semibold bg-gradient-to-r from-[#06B6D4] to-[#8B5CF6]`} to="/create">Get Started</Link>
        </nav>
      </div>
    </header>
  );
}
