
import { Link } from "react-router-dom";
import "./Principal.css";

function Inicio() {
  return (
    <div className="pagina-inicio">

      <header className="encabezado">

        <div className="iconos">
          <span>☰</span>
        </div>

        <div className="logo">
          <h1>Heirloom</h1>
          <h2>Studio</h2>
        </div>

        <div className="iconos">
          <span>♧</span>
          <span>♙</span>
          <span>⌂</span>
        </div>

      </header>

      {/* Presentación */}
      <main className="contenido">

        <p className="frase">
          Dale un segundo vistazo a tu ropa favorita.
        </p>

        <Link to="/Nosotras" className="boton-nosotros">
          Nosotras
        </Link>

        <section className="categorias">

          <div className="categoria">
            <img
              src="/img/blusa-cafe-con-capa.jpg"
              alt="Ropa superior"
            />

            <Link to="/superior" className="boton-categoria">
              Superior
            </Link>
          </div>

          <div className="categoria">
            <img
              src="img/mezclilla.jpg"
              alt="Ropa inferior"
            />

            <Link to="/inferior" className="boton-categoria">
              Inferior
            </Link>
          </div>

          <div className="categoria">
            <img
              src= "/img/pulseras.jpg"
              alt="Accesorios"
            />

            <Link to="/Acesorios" className="boton-categoria">
              Accesorios
            </Link>
          </div>

          <div className="categoria">
            <img
              src="/img/bolso de cuero.jpg"
              alt="Más productos"
            />

            <Link to="/Mas" className="boton-categoria">
              Más
            </Link>
          </div>

        </section>

      </main>

    </div>
  );
}

export default Inicio;
