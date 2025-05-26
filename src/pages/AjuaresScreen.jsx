import React,{useState} from 'react'
import CardProducts from '../componentes/CardProducts'

const AjuaresScreen = () => {
  const [productos, setProductos] = useState(() => {
    const storedProductos = localStorage.getItem("ajuares");
    return storedProductos ? JSON.parse(storedProductos) : [];
  });
  return (
    <div className='productos-container'>
      <div className='productos-row'>
        {productos.map((producto, idx) => (
          <CardProducts
            key={idx}
            img={producto.img}
            titulo={producto.titulo}
            descripcion={producto.descripcion}
            precio={producto.precio}
          />
        ))}
      </div>      
    </div>
  )
}

export default AjuaresScreen