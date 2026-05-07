import { useState, useEffect } from 'react'
import Item from '../Item/Item'
import './ItemListContainer.css'

const ItemListContainer = ({ categoria }) => {
  const [productos, setProductos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    fetch('/src/data/productos.json')
      .then((res) => res.json())
      .then((data) => {
        const filtrados = categoria
          ? data.filter((p) => p.categoria === categoria)
          : data
        setProductos(filtrados)
        setLoading(false)
      })
      .catch((err) => {
        console.error('Error al cargar productos:', err)
        setLoading(false)
      })
  }, [categoria])

  if (loading) {
    return (
      <div className="item-list__loading">
        <div className="item-list__spinner" />
        <p>Cargando productos...</p>
      </div>
    )
  }

  if (productos.length === 0) {
    return (
      <div className="item-list__empty">
        <span>📦</span>
        <p>No hay productos en esta categoría.</p>
      </div>
    )
  }

  return (
    <section className="item-list">
      <div className="item-list__grid">
        {productos.map((producto) => (
          <Item key={producto.id} {...producto} />
        ))}
      </div>
    </section>
  )
}

export default ItemListContainer
