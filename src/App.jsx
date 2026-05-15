import { useState, useEffect } from 'react';
import './App.css';
import TarjetaProducto from './TarjetaProducto';
import ModalDetalle from './ModalDetalle';
import Carrito from './Carrito';

export default function App() {
  const [productos, setProductos] = useState([]);
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const [cantidad, setCantidad] = useState(10);
  const [cargando, setCargando] = useState(false);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(null);
  const [vista, setView] = useState('tienda'); 

  // Guardar los datos del carrito en localStorage
  const [carrito, setCarrito] = useState(() => {
    const guardado = localStorage.getItem('mi_carrito');
    if (guardado) {
      return JSON.parse(guardado);
    } else {
      return [];
    }
  });

  useEffect(() => {
    setCargando(true);
    let url = `https://api.escuelajs.co/api/v1/products?offset=0&limit=${cantidad}`;
    
    if (categoriaSeleccionada !== null) {
      url = `https://api.escuelajs.co/api/v1/categories/${categoriaSeleccionada}/products?offset=0&limit=${cantidad}`;
    }

    fetch(url)
      .then((respuesta) => respuesta.json())
      .then((datos) => {
        setProductos(datos);
        setCargando(false);
      })
      .catch((error) => {
        console.error("Error buscando productos:", error);
        setCargando(false);
      });
  }, [cantidad, categoriaSeleccionada]);

  function cargarMasProductos() {
    setCantidad(cantidad + 10);
  }

  // Scroll, cada 10 productos
  useEffect(() => {
    function revisarScroll() {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
        if (cargando === false) {
          cargarMasProductos();
        }
      }
    }
    window.addEventListener('scroll', revisarScroll);
    return () => window.removeEventListener('scroll', revisarScroll);
  }, [cargando]);

  function agregarAlCarrito(producto) {
    const nuevoCarrito = [...carrito, producto];
    setCarrito(nuevoCarrito); 
    localStorage.setItem('mi_carrito', JSON.stringify(nuevoCarrito));
  }

  let contenidoPrincipal = null;

  if (vista === 'carrito') {
    // Si la vista es carrito, guardamos el componente Carrito en la variable
    contenidoPrincipal = (
      <Carrito elementos={carrito} alVolver={() => setView('tienda')} />
    );
  } else {
    // Si no es carrito, guardamos toda la tienda normal en la variable
    contenidoPrincipal = (
      <div>
        <div className="barra-categories">
          <button className="boton-categoria" onClick={() => { setCategoriaSeleccionada(null); setCantidad(10); }}>Todos</button>
          <button className="boton-categoria" onClick={() => { setCategoriaSeleccionada(1); setCantidad(10); }}>Ropa</button>
          <button className="boton-categoria" onClick={() => { setCategoriaSeleccionada(2); setCantidad(10); }}>Electrónica</button>
          <button className="boton-categoria" onClick={() => { setCategoriaSeleccionada(3); setCantidad(10); }}>Muebles</button>
        </div>

        <h2 className="subtitle">Listado de Productos</h2>
        
        <div className="grid-productos">
          {productos.map((prod) => (
            <TarjetaProducto 
              key={prod.id} 
              producto={prod} 
              alPinchar={setProductoSeleccionado}
              alAgregar={agregarAlCarrito} 
            />
          ))}
        </div>
        
        {/* Si está cargando lo mostramos, sino cargamos el boton */}
        {cargando === true && <p className="mensaje-carga">Cargando...</p>}

        {cargando === false && (
          <div className="contenedor-boton">
            <button className="boton-cargar" onClick={cargarMasProductos}>
              Cargar Más ➕
            </button>
          </div>
        )}
      </div>
    );
  }

  
  return (
    <div className="container">
      {/* Barra superior de la app */}
      <div className="barra-superior">
        <h1 className="title" onClick={() => setView('tienda')} style={{ cursor: 'pointer' }}>Tienda</h1>
        <button className="boton-carrito-nav" onClick={() => setView('carrito')}>
          🛒 Carrito ({carrito.length})
        </button>
      </div>

      {/* Pintamos lo que haya decidido nuestro if else de arriba */}
      {contenidoPrincipal}

      <ModalDetalle producto={productoSeleccionado} alCerrar={() => setProductoSeleccionado(null)} />
    </div>
  );
}