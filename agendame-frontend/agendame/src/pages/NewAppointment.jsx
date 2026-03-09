import { useState } from "react";
import { useNavigate } from "react-router-dom";

function NewAppointment({ addCita }) {
  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");
  const [motivo, setMotivo] = useState("");

  const guardarCita = () => {
  if (!nombre || !telefono || !fecha || !hora || !motivo) {
    alert("Todos los campos son obligatorios");
    return;
  }

  if (!/^[0-9]{10}$/.test(telefono)) {
    alert("Teléfono inválido (10 dígitos)");
    return;
  }

  const nuevaCita = {
    id: Date.now(),
    nombre,
    telefono,
    fecha,
    hora,
    motivo,
    estado: "Pendiente"
  };

  addCita(nuevaCita);
  navigate("/dashboard");
};

  return (
    <div style={styles.container}>
      <h2>Nueva Cita</h2>

      <input placeholder="Nombre" onChange={(e)=>setNombre(e.target.value)} style={styles.input}/>
      <input placeholder="Teléfono" onChange={(e)=>setTelefono(e.target.value)} style={styles.input}/>
      <input type="date" onChange={(e)=>setFecha(e.target.value)} style={styles.input}/>
      <input type="time" onChange={(e)=>setHora(e.target.value)} style={styles.input}/>
      <input placeholder="Motivo" onChange={(e)=>setMotivo(e.target.value)} style={styles.input}/>

      <button style={styles.button} onClick={guardarCita}>
        Guardar cita
      </button>
    </div>
  );
}

const styles = {
  container: { padding: "20px" },
  input: { padding: "8px", marginBottom: "10px" },
  button: { padding: "10px" },
};

export default NewAppointment;