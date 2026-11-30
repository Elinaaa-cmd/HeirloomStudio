import { useState, useRef, useEffect } from "react";
import "./Perfil.css";

// Ajusta estas rutas a donde tengas tus íconos
import Buscar from "./assets/buscar.png";
import Carrito from "./assets/carrito.png";
import inicio from "./assets/inicio.png";
import Usuario from "./assets/usuario.png";
import IconoFoto from "./assets/agregar-foto.png";

function Perfil({ onGuardar }) {
  const [titulo, setTitulo] = useState("");
  const [precio, setPrecio] = useState("");
  const [talla, setTalla] = useState("");
  const [marca, setMarca] = useState("");
  const [detalles, setDetalles] = useState("");

  // Estado de la fotografía
  const [foto, setFoto] = useState(null); // archivo (File)
  const [vistaPrevia, setVistaPrevia] = useState(null); // URL para mostrarla

  // Estado del buscador
  const [busqueda, setBusqueda] = useState("");

  // Mensajes
  const [errores, setErrores] = useState({});
  const [guardado, setGuardado] = useState(false);

  const inputFotoRef = useRef(null);

  // Libera la URL temporal de la foto cuando cambia o se cierra la página
  useEffect(() => {
    return () => {
      if (vistaPrevia) URL.revokeObjectURL(vistaPrevia);
    };
  }, [vistaPrevia]);

  // Seleccionar fotografía
  const seleccionarFoto = (evento) => {
    const archivo = evento.target.files[0];
    if (!archivo) return;

    if (!archivo.type.startsWith("image/")) {
      setErrores((prev) => ({ ...prev, foto: "El archivo debe ser una imagen" }));
      return;
    }

    setFoto(archivo);
    setVistaPrevia(URL.createObjectURL(archivo));
    setErrores((prev) => ({ ...prev, foto: undefined }));
    setGuardado(false);
  };

  const quitarFoto = () => {
    setFoto(null);
    setVistaPrevia(null);
    if (inputFotoRef.current) inputFotoRef.current.value = "";
  };

  // Buscador
  const buscar = (evento) => {
    evento.preventDefault();
    console.log("Buscando:", busqueda);
    // Aquí luego puedes navegar a la página de resultados
  };

  const validar = () => {
    const nuevos = {};
    if (!foto) nuevos.foto = "Sube una foto de la prenda";
    if (!titulo.trim()) nuevos.titulo = "Agrega un título";
    if (!precio || Number(precio) <= 0) nuevos.precio = "Agrega un precio válido";
    if (!talla.trim()) nuevos.talla = "Agrega la talla";
    if (!marca.trim()) nuevos.marca = "Agrega la marca";
    return nuevos;
  };

  const limpiarFormulario = () => {
    setTitulo("");
    setPrecio("");
    setTalla("");
    setMarca("");
    setDetalles("");
    quitarFoto();
  };

  const guardarPrenda = (evento) => {
    evento.preventDefault();

    const nuevos = validar();
    setErrores(nuevos);
    if (Object.keys(nuevos).length > 0) return;

    const prenda = {
      titulo,
      precio: Number(precio),
      talla,
      marca,
      detalles,
      foto,
    };

    if (onGuardar) onGuardar(prenda);
    console.log("Prenda guardada:", prenda);

    setGuardado(true);
    limpiarFormulario();
  };

  return (
    <div className="perfil">
      {/* Encabezado */}
      <header className="perfil-header">
        <form className="perfil-buscador-caja" onSubmit={buscar}>
          <button type="submit" aria-label="Buscar">
            <img src={Buscar} alt="" />
          </button>
          <input
            type="search"
            className="perfil-buscador"
            aria-label="Buscar"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </form>

        <div className="perfil-titulos">
          <span className="perfil-marca">HEIRLOOM STUDIO</span>
          <h1 className="perfil-titulo">PERFIL</h1>
        </div>

        <nav className="perfil-iconos">
          <button type="button" aria-label="Perfil">
            <img src={Usuario} alt="" />
          </button>
          <button type="button" aria-label="Carrito">
            <img src={Carrito} alt="" />
          </button>
          <button type="button" aria-label="Inicio">
            <img src={inicio} alt="" />
          </button>
        </nav>
      </header>

      {/* Formulario */}
      <form className="perfil-contenido" onSubmit={guardarPrenda} noValidate>
        {/* Foto */}
        <div className="perfil-foto-columna">
          <div
            className={`perfil-foto ${errores.foto ? "con-error" : ""}`}
            onClick={() => inputFotoRef.current.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && inputFotoRef.current.click()}
            aria-label="Subir foto de la prenda"
          >
            {vistaPrevia ? (
              <img src={vistaPrevia} alt="Vista previa de la prenda" />
            ) : (
              <img className="perfil-foto-icono" src={IconoFoto} alt="" />
            )}
          </div>

          <input
            ref={inputFotoRef}
            type="file"
            accept="image/*"
            onChange={seleccionarFoto}
            hidden
          />

          {vistaPrevia && (
            <button type="button" className="perfil-quitar" onClick={quitarFoto}>
              Quitar foto
            </button>
          )}
          {errores.foto && <span className="perfil-error">{errores.foto}</span>}
        </div>

        {/* Datos */}
        <div className="perfil-campos">
          <div className="campo">
            <input
              type="text"
              className="campo-input campo-grande"
              placeholder="Título"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
            />
            {errores.titulo && <span className="perfil-error">{errores.titulo}</span>}
          </div>

          <div className="campo">
            <input
              type="number"
              className="campo-input campo-grande"
              placeholder="Precio"
              min="0"
              step="0.01"
              value={precio}
              onChange={(e) => setPrecio(e.target.value)}
            />
            {errores.precio && <span className="perfil-error">{errores.precio}</span>}
          </div>

          <div className="campo">
            <label className="campo-etiqueta" htmlFor="talla">Talla:</label>
            <input
              id="talla"
              type="text"
              className="campo-input"
              placeholder="Agregue la talla"
              value={talla}
              onChange={(e) => setTalla(e.target.value)}
            />
            {errores.talla && <span className="perfil-error">{errores.talla}</span>}
          </div>

          <div className="campo">
            <label className="campo-etiqueta" htmlFor="marca">Marca:</label>
            <input
              id="marca"
              type="text"
              className="campo-input"
              placeholder="Agregue la marca original"
              value={marca}
              onChange={(e) => setMarca(e.target.value)}
            />
            {errores.marca && <span className="perfil-error">{errores.marca}</span>}
          </div>

          <div className="campo">
            <label className="campo-etiqueta" htmlFor="detalles">Detalles:</label>
            <textarea
              id="detalles"
              className="campo-input"
              placeholder="Agregue detalles u observaciones de la prenda"
              rows="3"
              value={detalles}
              onChange={(e) => setDetalles(e.target.value)}
            />
          </div>

          <button type="submit" className="perfil-guardar">Guardar prenda</button>
          {guardado && <span className="perfil-exito">¡Prenda guardada!</span>}
        </div>
      </form>
    </div>
  );
}

export default Perfil;