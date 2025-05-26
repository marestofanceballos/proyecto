import React,{useState} from 'react'
import CardProducts from '../componentes/CardProducts'

const Ellos0a2Screen = () => {
  const [productos, setProductos] = useState(() => {
      const storedProductos = localStorage.getItem("ellos0mesa2");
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

export default Ellos0a2Screen