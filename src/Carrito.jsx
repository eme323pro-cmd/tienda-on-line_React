import './App.css';

export default function Carrito({ elementos, alVolver }) {
  
  let total = 0;
  elementos.forEach((prod) => {
    total = total + prod.price;
  });

  function realizarPedido() {
    alert("Pedido realizado con éxito");
  }

  return (
    <div className="carrito-contenedor">
      <h2>Carrito de Compra</h2>
      <button className="card-button" onClick={alVolver}>
        Volver a la Tienda
      </button>

      {/* Por si el carrito está vacio */}
      {elementos.length === 0 ? (
        <p className="carrito-vacio">El carrito está vacío</p>
      ) : (
        <div>

          <ul className="carrito-lista">
            {elementos.map((prod, index) => (
              <li key={index} className="carrito-item">
                <span>{prod.title}</span>
                <strong className="product-price">€{prod.price}</strong>
              </li>
            ))}
          </ul>
          
          <h3>Total a pagar: <span className="product-price">€{total}</span></h3>
          
          <button className="boton-pagar" onClick={realizarPedido}>
            Simular Realización del Pedido ✅
          </button>
        </div>
      )}
    </div>
  );
}