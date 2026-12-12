
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Visite from "./pages/Visite";
import InteractiveMap from "./pages/InteractiveMap";

const Scanner = lazy(() => import("./pages/Scanner"));

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/scanner"
        element={
          <Suspense fallback={<p className="p-8 text-center">Chargement du scanner…</p>}>
            <Scanner />
          </Suspense>
        }
      />
      <Route path="/visite" element={<Visite />} />
      <Route path="/carte" element={<InteractiveMap />} />
    </Routes>
  );
}

export default App;
