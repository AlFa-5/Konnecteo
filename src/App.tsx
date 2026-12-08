
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Scanner from "./pages/Scanner";
import Visite from "./pages/Visite";
import InteractiveMap from "./pages/InteractiveMap";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/scanner" element={<Scanner />} />
      <Route path="/visite" element={<Visite />} />
      <Route path="/carte" element={<InteractiveMap />} />
    </Routes>
  );
}

export default App;
