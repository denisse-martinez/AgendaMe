function AppointmentsList() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Lista de citas</h2>

      {citas.map(c => (
        <div key={c.id}>
          {c.fecha} {c.hora} - {c.nombre} ({c.estado})
        </div>
      ))}
    </div>
  );
}

export default AppointmentsList;
