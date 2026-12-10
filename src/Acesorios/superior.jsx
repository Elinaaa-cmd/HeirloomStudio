
function Superior() {
  const productos = [
    {
      nombre: "blusa cafe con capa",
      precio: "$340",
      imagen: "/img/blusacafeconcapa.jpg",
    },
    {
      nombre: "chaqueta cafe",
      precio: "$200",
      imagen: "/img/chaquetacafe.jpg",
    },
    {
      nombre: "Sudadera con gorro azul ",
      precio: "$155",
      imagen: "/img/sudaderacongorroazul..jpg",
    },
    {
      nombre: "Blusa ajustado con rayas cafe ",
      precio: "$500",
      imagen: "/img/blusaajustadoconrayascafe.jpg",
    },
    {
      nombre: "Playera blanca con estampado",
      precio: "$190",
      imagen: "/img/playerablancaconestampado.jpg",
    },
    {
      nombre: "Top de puntos",
      precio: "$300",
      imagen: "/img/topdepunto.jpg",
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
