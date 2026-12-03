import "./Nosotras.css";

function Nosotras() {
  return (
    <div className="pagina">
      <header className="header">

        <form className="buscador" role="search">
          <input
            type="search"
            placeholder="Buscar..."
            aria-label="Buscar"
          />
          <button type="submit" aria-label="Buscar">
            ⌕
          </button>
        </form>

        <div>
          <ul className="LINKSSSS">
            <li>
              <a
                href="https://cupcady.mx/"
                className="IMG"
                target="_blank"
                rel="noreferrer"
                aria-label="Visitar Cupcady"
              >
                <img src="/img/Buscador.png" alt="Usuario" />
              </a>
            </li>

            <li>
              <a
                href="https://cupcady.mx/"
                className="IMG"
                target="_blank"
                rel="noreferrer"
                aria-label="Visitar Cupcady"
              >
                <img src="/img/blusa cafe con capa.jpg" alt="Ropa" />
              </a>
            </li>

            <li>
              <a
                href="https://cupcady.mx/"
                className="IMG"
                target="_blank"
                rel="noreferrer"
                aria-label="Visitar Cupcady"
              >
                <img src="/img/inicio.png" alt="Inicio" />
              </a>
            </li>
          </ul>

          <p className="titulo-de-studio">
            Heirloom Studio
          </p>

          <h1 className="titulo-de-studio">
            PRUEBA DE CAMBIOS
          </h1>
        </div>
      </header>

      <main>
        <div className="img-and-text">
          <p>
            Somos una página de ropa de segunda mano que busca
            reducir la contaminación y el desperdicio textil,
            dando una segunda oportunidad a las prendas.
          </p>

          <img
            src="/img/blanco.jpg"
            alt="Ropa de segunda mano"
          />
        </div>

        <div className="img-and-text invertido">
          <p>
            Promovemos el consumo responsable y el cuidado
            del medio ambiente, demostrando que vestir bien
            también puede ser sostenible.
          </p>

          <img
            src="/img/falda.jpg"
            alt="Revista de moda"
          />
        </div>
      </main>

      <footer>
        <a href="/contacto" className="contacto">
          contacto
        </a>
      </footer>
    </div>
  );
}

export default Nosotras;