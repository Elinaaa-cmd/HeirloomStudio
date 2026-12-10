import "./superior.css";

function Superior() {
  const productos = [
    {
      nombre: "blusa cafe con capa",
      precio: "$340",
      imagen: "/img/topSup.jpeg",
    },
    {
      nombre: "chaqueta cafe",
      precio: "$200",
      imagen: "/img/topSup.jpeg",
    },
    {
      nombre: "Sudadera con gorro azul ",
      precio: "$155",
      imagen: "/img/topSup.jpeg",
    },
    {
      nombre: "Blusa ajustado con rayas cafe ",
      precio: "$500",
      imagen: "/img/topSup.jpeg",
    },
    {
      nombre: "Playera blanca con estampado",
      precio: "$190",
      imagen: "/img/topSup.jpeg",
    },
    {
      nombre: "Top de puntos",
      precio: "$300",
      imagen: "/img/topSup.jpeg",
    },


];

return (
    <div className="contenedor-superior">
      {productos.map((producto, index) => (
        <div key={index} className="producto">
          <img src={producto.imagen} alt={producto.nombre} />
          <h3>{producto.nombre}</h3>
          <p>{producto.precio}</p>
        </div>
      ))}
    </div>

);

}
export default Superior;
