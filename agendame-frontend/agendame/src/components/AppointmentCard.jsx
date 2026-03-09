function AppointmentCard({ cita, confirmarCita, cancelarCita }) {
  return (
    <div style={styles.card}>
      <strong>{cita.fecha} {cita.hora} - {cita.nombre}</strong>
      <p>Motivo: {cita.motivo}</p>
      <p>Teléfono: {cita.telefono}</p>
      <p>Estado: {cita.estado}</p>

      {cita.estado === "Pendiente" && (
        <div style={{ marginTop: "8px" }}>
          <button style={styles.confirm} onClick={() => confirmarCita(cita.id)}>Confirmar</button>
          <button style={styles.cancel} onClick={() => cancelarCita(cita.id)}>Cancelar</button>
        </div>
      )}
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ccc",
    padding: "12px",
    borderRadius: "8px",
    marginBottom: "10px",
    background: "#f9f9f9"
  },
  confirm: {
    marginRight: "8px",
    padding: "6px 10px"
  },
  cancel: {
    padding: "6px 10px"
  }
};

export default AppointmentCard;

