import './TarjetaProducto.css';

// Componente para la ventana al pinchar el producto
export default function TarjetaProducto({ producto, alPinchar, alAgregar }) {
  return (
    <div className="card">
      <img className="card-image" src={producto.images[0]} alt={producto.title} />
      <h3 className="card-title">{producto.title}</h3>
      <p className="card-price">${producto.price}</p>
      
      
      <div className="card-botones">
        <button className="card-button" onClick={() => alPinchar(producto)}>
          Detalle
        </button>
        <button className="boton-cargar" onClick={() => alAgregar(producto)}>
          Añadir 🛒
        </button>
      </div>
    </div>
  );
}