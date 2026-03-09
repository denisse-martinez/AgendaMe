import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import AppointmentsList from "./pages/AppointmentsList";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import NewAppointment from "./pages/NewAppointment";
import Settings from "./pages/Settings";

function App() {

  const [citas, setCitas] = useState(() => {
    const saved = localStorage.getItem("citas");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("citas", JSON.stringify(citas));
  }, [citas]);

  const addCita = (cita) => setCitas([...citas, cita]);

  const confirmarCita = (id) => {
    setCitas(citas.map(c => c.id === id ? { ...c, estado: "Confirmada" } : c));
  };

  const cancelarCita = (id) => {
    setCitas(citas.map(c => c.id === id ? { ...c, estado: "Cancelada" } : c));
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={
          <Dashboard citas={citas} confirmarCita={confirmarCita} cancelarCita={cancelarCita} />
        }/>
        <Route path="/new" element={<NewAppointment addCita={addCita} />} />
        <Route path="/list" element={<AppointmentsList citas={citas} />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

