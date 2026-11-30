

function Mas () {

    const productos =[
        {
            nombre: "Tacones de color marron",
            precio:"$155",
            imagen: "/img/tacones cafes.jpg",
        },
        {
            nombre:"Bolso de cuero ",
            precio:"$320",
            imagen:"/img/bolso de cuero.jpg", 

        },
        {
            nombre:"Traje de baño ",
            precio:"$200",
            imagen:"/img/traje de baño.jpg",
        },
        {
            nombre:"Traje de baño de color negro",
            precio:"$300",
            imagen:"/img/traje de baño negro.jpg",
        },
        {
            nombre:"Calcetas de algodón",
            precio:"$100",
            imagen:"/img/calcetas.jpg",
        },
        {
            nombre:"Gorra de tela ",
            precio:"$250",
            imagen:"/img/gorra de tela.jpg",
        }

    ];

    return(
        <main>
            <div className="contenedor-mas">
                <a href="/"className="btn-regresar">
                    
                    <img src="/img/inicio.png" alt="Inicio"  style={{ width: '50px', height: '35px' }}/>  
                </a>
                <h1>Más productos</h1>

                <div className="contenedor-productos">
                    {productos.map((producto, index) => (
                        <div key={index} className="producto">
                            <img src={producto.imagen} alt={producto.nombre} />
                            <h3>{producto.nombre}</h3>
                            <p>{producto.precio}</p>
                        </div>
                    ))}
                </div>    

            </div>

        </main>
    
    );
}
export default Mas;