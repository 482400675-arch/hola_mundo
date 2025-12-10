import { useState } from "react";

export default function App() {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [logueado, setLogueado] = useState(false);

  const manejarSubmit = (e) => {
    e.preventDefault();
    // Aquí podrías validar usuario/contraseña si lo deseas
    if (usuario !== "" && password !== "") {
      setLogueado(true);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      {logueado ? (
        <h1>Hola Mundo</h1>
      ) : (
        <form onSubmit={manejarSubmit}>
          <h2>Login</h2>

          <div>
            <label>Usuario: </label>
            <input
              type="text"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              required
            />
          </div>

          <div style={{ marginTop: "10px" }}>
            <label>Contraseña: </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            style={{ marginTop: "15px", padding: "5px 15px" }}
          >
            Entrar
          </button>
        </form>
      )}
    </div>
  );
}
