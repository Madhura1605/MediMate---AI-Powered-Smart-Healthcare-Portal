import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Page Components
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import SymptomChecker from "./pages/SymptomChecker";
import Chatbot from "./pages/AIChatbot";
import DiseaseRiskPredictor from "./pages/DiseaseRiskPredictor";
import EmergencyHelp from "./pages/EmergencyHelp";
import Profile from "./pages/Profile";
import Appointment from "./pages/Appointment";

import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/symptom-checker" element={<SymptomChecker />} />
          <Route path="/chatbot" element={<Chatbot />} />
          <Route path="/risk-predictor" element={<DiseaseRiskPredictor />} />
          <Route path="/emergency" element={<EmergencyHelp />} />
          <Route path="/appointment" element={<Appointment />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
