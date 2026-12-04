import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./InicioAdmin.css";

function InicioAdmin() {
  const navegar = useNavigate();

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");

  // Iniciar sesión como administrador
  const iniciarSesion = (evento) => {
    evento.preventDefault();

    // Aquí después se verificará con la base de datos.
    // Por ahora, si llenó todo, entra a la página del administrador.
    navegar("/administrador");
  };

  return (
    <div className="admin-login">
      <form className="admin-login-tarjeta" onSubmit={iniciarSesion}>
        <h1 className="admin-login-titulo">HEIRLOOM STUDIO</h1>
        <p className="admin-login-subtitulo">Administrador</p>

        <input
          type="text"
          className="admin-login-input"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />

        <input
          type="email"
          className="admin-login-input"
          placeholder="Correo"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          required
        />

        <input
          type="password"
          className="admin-login-input"
          placeholder="Contraseña"
          value={contrasena}
          onChange={(e) => setContrasena(e.target.value)}
          required
        />

        <button type="submit" className="admin-login-boton">
          Iniciar sesión
        </button>

        <button
          type="button"
          className="admin-login-enlace"
          onClick={() => navegar("/inicio")}
        >
          Iniciar sesión como usuario
        </button>
      </form>
    </div>
  );
}

export default InicioAdmin;