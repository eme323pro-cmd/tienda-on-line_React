
import './App.css'; 

export default function ModalDetalle({ producto, alCerrar }) {
  // Si no nos pasan ningún producto, el componente no dibuja nada
  if (producto === null) {
    return null;
  }

  // Si hay producto, dibuja la ventana flotante encima de todo
  return (
    <div className="modal-fondo">
      <div className="modal-caja">
        <h2>{producto.title}</h2>
        
        <img 
          className="modal-imagen" 
          src={producto.images[0]} 
          alt={producto.title} 
        />
        
        <p className="product-price">${producto.price}</p>
        <p><strong>Descripción:</strong> {producto.description}</p>
        
        <button className="card-button" onClick={alCerrar}>
          Cerrar Ventana
        </button>
      </div>
    </div>
  );
}