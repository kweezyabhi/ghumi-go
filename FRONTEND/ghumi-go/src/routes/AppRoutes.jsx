import { Routes, Route, Navigate } from "react-router-dom";

import LandingPage from "../pages/LandingPage";
import LoginPage from "../pages/Login";
import RegisterPage from "../pages/Register";
import ConsumerDashboard from "../pages/ConsumerDashboard";
import HostDashboard from "../pages/HostDashboard";
import AdminDashboard from "../pages/AdminDashboard";
import NotFound from "../pages/NotFound";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      <Route path="/login" element={<LoginPage />} />

      <Route path="/register" element={<RegisterPage />} />

      <Route path="/consumer" element={<ConsumerDashboard />} />

      <Route
        path="/dashboard"
        element={<Navigate to="/consumer" replace />}
      />

      <Route path="/host" element={<HostDashboard />} />

      <Route
        path="/owner"
        element={<Navigate to="/host" replace />}
      />

      <Route path="/admin" element={<AdminDashboard />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;