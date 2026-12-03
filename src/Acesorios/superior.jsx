
function Superior() {
  const productos = [
    {
      nombre: "blusa cafe con capa",
      precio: "$340",
      imagen: "/img/blusa cafe con capa.jpg",
    },
    {
      nombre: "chaqueta cafe",
      precio: "$200",
      imagen: "/img/chaqueta cafe.jpg",
    },
    {
      nombre: "Sudadera con gorro azul ",
      precio: "$155",
      imagen: "/img/sudadera con gorro azul..jpg",
    },
    {
      nombre: "Blusa ajustado con rayas cafe ",
      precio: "$500",
      imagen: "/img/blusa ajustado con rayas cafe.jpg",
    },
    {
      nombre: "Playera blanca con estampado",
      precio: "$190",
      imagen: "/img/playera blanca con estampado.jpg",
    },
    {
      nombre: "Top de puntos",
      precio: "$300",
      imagen: "/img/top de punto.jpg",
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
