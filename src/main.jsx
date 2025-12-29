import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import EmployeeLogin from "./assets/components/EmployeeLogin.jsx";
import Dashboard from "./assets/components/Dashboard.jsx";
import ProtectedRoute from "./assets/components/ProtectedRoute.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<EmployeeLogin />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="*" element={<EmployeeLogin />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
