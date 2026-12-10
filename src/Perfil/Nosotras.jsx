// Importa la hoja de estilos exclusiva de esta pagina.
import "./Nosotras.css";
import { Link } from "react-router-dom";

// Componente que muestra la seccion "Nosotras" dentro de la aplicacion.
function Nosotras() {
  return (
    // El contenedor pagina limita el ancho y crea el fondo general del contenido.
    <div className="pagina">
      {/* Cabecera: contiene el buscador, los iconos y los titulos. */}
      <header className="header">

        {/* Formulario de busqueda con rol semantico para usuarios y tecnologias asistivas. */}
        <form className="buscador" role="search">
          {/* Campo de texto visualizado como una barra redondeada. */}
          <input
            type="search"
            placeholder="Buscar..."
            aria-label="Buscar"
          />
          {/* Boton de la lupa; el simbolo se ubica dentro de la barra con CSS. */}
          <button type="submit" aria-label="Buscar">
            ⌕
          </button>
        </form>

        {/* Contenedor de la lista de enlaces y los titulos. */}
        <div>
          {/* Lista horizontal de iconos alineados a la derecha en el encabezado. */}
          <ul className="LINKSSSS">
            <li>
              {/* Enlace interno que redirige a la pagina Perfil. */}
              <Link
                to="/Perfil"
                className="IMG"
                aria-label="Ir a Perfil"
              >
                {/* Icono de usuario con un tamano cuadrado definido por CSS. */}
                <img src="/img/Buscador.png" alt="Usuario" />
              </Link>
            </li>

            <li>
              {/* Enlace interno que redirige a la pagina Principal. */}
              <Link
                to="/Principal"
                className="IMG"
                aria-label="Ir a Principal"
              >
                {/* Imagen que representa una prenda de ropa. */}
                <img src="/img/blusa cafe con capa.jpg" alt="Ropa" />
              </Link>
            </li>

            <li>
              {/* Enlace interno que redirige a la pagina Inicio. */}
              <Link
                to="/Inicio"
                className="IMG"
                aria-label="Ir a Inicio"
              >
                {/* Imagen con un icono de inicio. */}
                <img src="/img/inicio.png" alt="Inicio" />
              </Link>
            </li>
          </ul>

          {/* Nombre del estudio, mostrado como texto pequeno y centrado. */}
          <p className="titulo-de-studio">
            Heirloom Studio
          </p>

          {/* Encabezado principal; visualmente aparece mas grande que el nombre del estudio. */}
          <h1 className="titulo-de-studio">
            PRUEBA DE CAMBIOS
          </h1>
        </div>
      </header>

      {/* Contenido principal con dos bloques informativos y sus imagenes. */}
      <main>
        {/* Primer bloque: texto a la izquierda e imagen a la derecha. */}
        <div className="img-and-text">
          {/* Parrafo que explica el objetivo principal de la pagina. */}
          <p>
            Somos una página de ropa de segunda mano que busca
            reducir la contaminación y el desperdicio textil,
            dando una segunda oportunidad a las prendas.
          </p>

          {/* Imagen de apoyo ocupando aproximadamente el 35% del bloque. */}
          <img
            src="/img/blanco.jpg"
            alt="Ropa de segunda mano"
          />
        </div>

        {/* Segundo bloque: la clase invertido intercambia visualmente imagen y texto. */}
        <div className="img-and-text invertido">
          {/* Parrafo que describe el enfoque responsable y sostenible. */}
          <p>
            Promovemos el consumo responsable y el cuidado
            del medio ambiente, demostrando que vestir bien
            también puede ser sostenible.
          </p>

          {/* Imagen visualmente colocada a la izquierda por flex-direction: row-reverse. */}
          <img
            src="/img/falda.jpg"
            alt="Revista de moda"
          />
        </div>
      </main>

      {/* Pie de pagina con un enlace de contacto centrado. */}
      <footer>
        {/* Borde redondeado y fondo blanco definidos por la clase contacto. */}
        <a href="/contacto" className="contacto">
          contacto
        </a>
      </footer>
    </div>
  );
}

// Exporta el componente para poder usarlo desde el sistema de rutas o App.jsx.
export default Nosotras;