import { useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Itinerary from "./pages/Itinerary";
import TripSetup from "./pages/TripSetup";

function App() {
  useEffect(() => {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

    fetch(`${apiBaseUrl}/api/health/ping`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    }).catch(() => {
      // Ignore ping failures; the app should still work if the backend is cold starting.
    });
  }, []);

  return (
    <Routes>
      <Route path="/" element={<TripSetup />} />
      <Route path="/itinerary" element={<Itinerary />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
