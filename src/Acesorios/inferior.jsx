import "./inferior.css";


function Inferior(){
    const productos =[
        {
            nombre: "Mini short de mezclilla",
            precio:"$155",
            imagen: "/img/short.jpg",
        },
        {
            nombre:"Jeans de campana",
            precio:"$155",
            imagen:"/img/campanado.jpg",

        },
        {
            nombre:"Pantalones rectos blancos",
            precio:"$155",
            imagen:"/img/blanco.jpg",
        },
        {
            nombre:"Jeans de mezclilla",
            precio:"$155",
            imagen:"/img/mezclilla.jpg",
        },
        {
            nombre:"falda de mezclilla",    
            precio:"$155",
            imagen:"/img/falda.jpg",
        },
        {
            nombre:"Pants terciopelo negro",
            precio:"$155",
            imagen:"/img/negro.jpg",
        },

    ];

    return(
        <div className="contedor-inferior">
            <a href="/" className="btm-regresar">
               ← volver a la página principal 
            </a>

            <h1>Sección de Inferior</h1>

            <div className="contenedor-productos">  
                {productos.map((producto,index) => (
                    <div className="tarjeta-producto" key={index}>
                        <img src={producto.imagen} alt={producto.nombre} />
                        <h2>{producto.nombre}</h2>
                        <p>{producto.precio}</p>
                    </div>
                ))}

            </div>
        </div>



        
    )

}
export default Inferior;