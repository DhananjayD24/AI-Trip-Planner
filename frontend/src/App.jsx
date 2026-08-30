import { Navigate, Route, Routes } from "react-router-dom";
import Itinerary from "./pages/Itinerary";
import TripSetup from "./pages/TripSetup";

function App() {
  return (
    <Routes>
      <Route path="/" element={<TripSetup />} />
      <Route path="/itinerary" element={<Itinerary />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
