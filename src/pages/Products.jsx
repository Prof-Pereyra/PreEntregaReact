import { useParams } from 'react-router-dom'
import ItemListContainer from '../components/ItemListContainer/ItemListContainer'
import './Products.css'

const categorias = [
  { id: 'todos', label: '🛍️ Todos' },
  { id: 'electronica', label: '💻 Electrónica' },
  { id: 'accesorios', label: '🎒 Accesorios' },
  { id: 'hogar', label: '🏠 Hogar' },
]

const Products = () => {
  const { categoria } = useParams()
  const categoriaActiva = categoria || 'todos'

  return (
    <div className="products-page">
      <div className="products-page__container">
        <div className="products-page__header">
          <h1 className="products-page__title">Catálogo de Productos</h1>
          <p className="products-page__subtitle">
            Encontrá todo lo que necesitás al mejor precio
          </p>
        </div>

        <div className="products-page__filters">
          {categorias.map((cat) => (
            <a
              key={cat.id}
              href={cat.id === 'todos' ? '/productos' : `/categorias/${cat.id}`}
              className={`products-page__filter-btn ${categoriaActiva === cat.id ? 'active' : ''}`}
            >
              {cat.label}
            </a>
          ))}
        </div>

        <ItemListContainer categoria={categoriaActiva === 'todos' ? null : categoriaActiva} />
      </div>
    </div>
  )
}

export default Products
