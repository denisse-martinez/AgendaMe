import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AppointmentCard from "../components/AppointmentCard";

function Dashboard({ citas, confirmarCita, cancelarCita }) {
  const navigate = useNavigate();
  const [fechaFiltro, setFechaFiltro] = useState("");

  const citasFiltradas = citas.filter(
    c => fechaFiltro === "" || c.fecha === fechaFiltro
  );

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2>Citas</h2>

        <div style={styles.topBar}>
          <button style={styles.newButton} onClick={() => navigate("/new")}>
            + Nueva cita
          </button>

          <input
            type="date"
            value={fechaFiltro}
            onChange={(e) => setFechaFiltro(e.target.value)}
          />
        </div>

        {citasFiltradas.length === 0 && (
          <p>No hay citas para esta fecha</p>
        )}

        {citasFiltradas.map((cita) => (
          <AppointmentCard
            key={cita.id}
            cita={cita}
            confirmarCita={confirmarCita}
            cancelarCita={cancelarCita}
          />
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#1f1f1f",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "10px"
  },
  card: {
    background: "white",
    width: "100%",
    maxWidth: "600px",
    padding: "20px",
    borderRadius: "12px"
  },
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "15px",
    gap: "10px"
  },
  newButton: {
    padding: "8px 12px",
    background: "black",
    color: "white",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer"
  }
};

export default Dashboard;
