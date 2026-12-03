import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import prendas from "./prendas";
import "./Descripcion.css";

// Ajusta estas rutas a donde tengas tus íconos
import Buscar from "./assets/buscar.png";
import Carrito from "./assets/carrito.png";
import Usuario from "./assets/usuario.png";

function Descripcion() {
  const { id } = useParams(); // el número que viene en la dirección /descripcion/1
  const navegar = useNavigate();

  const prenda = prendas.find((p) => p.id === Number(id));

  const [fotoActiva, setFotoActiva] = useState(0);
  const [busqueda, setBusqueda] = useState("");

  // Añadir al carrito (se guarda en el navegador)
  const añadirAlCarrito = () => {
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    carrito.push(prenda);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    alert("Prenda añadida al carrito");
  };

  return (
    <div className="descripcion">
      <header className="descripcion-header">
        <form
          className="descripcion-buscador-caja"
          onSubmit={(e) => e.preventDefault()}
        >
          <button type="submit">
            <img src={Buscar} alt="Buscar" />
          </button>
          <input
            type="search"
            className="descripcion-buscador"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </form>

        <span className="descripcion-marca">HEIRLOOM STUDIO</span>

        <nav className="descripcion-iconos">
          <button type="button" onClick={() => navegar("/perfil")}>
            <img src={Usuario} alt="Perfil" />
          </button>
          <button type="button" onClick={() => navegar("/carrito")}>
            <img src={Carrito} alt="Carrito" />
          </button>
        </nav>
      </header>

      <h1 className="descripcion-titulo">Descripción del producto</h1>

      {!prenda ? (
        <p className="descripcion-vacio">No se encontró la prenda.</p>
      ) : (
        <div className="descripcion-contenido">
          {/* Fotos */}
          <div className="descripcion-fotos">
            <div className="descripcion-foto-grande">
              <img src={prenda.fotos[fotoActiva]} alt={prenda.titulo} />
            </div>

            <div className="descripcion-miniaturas">
              {prenda.fotos.map((foto, indice) => (
                <button
                  key={indice}
                  type="button"
                  className={indice === fotoActiva ? "activa" : ""}
                  onClick={() => setFotoActiva(indice)}
                >
                  <img src={foto} alt={`${prenda.titulo} ${indice + 1}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Datos */}
          <div className="descripcion-datos">
            <h2 className="descripcion-nombre">{prenda.titulo}</h2>
            <p className="descripcion-precio">${prenda.precio}</p>

            <p className="descripcion-detalle">
              <em>Talla:</em> {prenda.talla}
              <br />
              <em>Marca:</em> {prenda.marca}
              <br />
              <em>Detalles:</em> {prenda.detalles}
            </p>

            <button
              type="button"
              className="descripcion-boton"
              onClick={añadirAlCarrito}
            >
              Añadir al carrito
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Descripcion;