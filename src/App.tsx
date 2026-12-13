
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Zones from "./pages/admin/Zones";

import Home from "./pages/Home";
import Visite from "./pages/Visite";
import Budget from "./pages/Budget";
import InteractiveMap from "./pages/InteractiveMap";
import Dashboard from "./pages/admin/Dashboard";
import Parcs from "./pages/admin/Parcs";
import Animaux from "./pages/admin/Animaux";
import Plantes from "./pages/admin/Plantes";
import Batiments from "./pages/admin/Batiments";
import PointsInteret from "./pages/admin/PointsInteret";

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

      <Route path="/budget" element={<Budget />} />      
      
      <Route path="/carte" element={<InteractiveMap />} />
      <Route path="/admin" element={<Dashboard />} />
      <Route path="/admin/parcs" element={<Parcs />} />
      <Route path="/admin/zones" element={<Zones />} />
      <Route path="/admin/animaux" element={<Animaux />} />
      <Route path="/admin/plantes" element={<Plantes />} />
      <Route path="/admin/batiments" element={<Batiments />} />
      <Route path="/admin/points-interet" element={<PointsInteret />} />

    </Routes>
  );
}

export default App;
