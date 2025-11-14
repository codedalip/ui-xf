import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import About from "./pages/About";
import CreatePlan from "./pages/CreatePlan";
import Results from "./pages/Results";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-10">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/about" element={<About />} />
          <Route path="/create" element={<CreatePlan />} />
          <Route path="/results" element={<Results />} />
        </Routes>
      </main>
    </div>
  );
}
