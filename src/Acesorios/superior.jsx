
function superior() {
  const productos = [
    {
      nombre: "blusa cafe con capa",
      precio: "$340",
      imagen: "/images/blusa cafe con capa.png",
    },
    {
      nombre: "chaqueta cafe",
      precio: "$200",
      imagen: "/images/chaqueta cafe.png",
    },
    {
      nombre: "Sudadera con gorro azul ",
      precio: "$155",
      imagen: "/images/sudadera con gorro azul.png",
    },
    {
      nombre: "Blusa ajustado con rayas cafe ",
      precio: "$500",
      imagen: "/images/blusa ajustado con rayas cafe.png",
    },
    {
      nombre: "Playera blanca con estampado",
      precio: "$190",
      imagen: "/images/playera blanca con estampado.png",
    },
    {
      nombre: "Top de puntos",
      precio: "$300",
      imagen: "/images/top de puntos.png",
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
export default superior;
