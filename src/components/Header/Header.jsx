import { Link } from 'react-router-dom'
import CartWidget from '../CartWidget/CartWidget'
import './Header.css'

const Header = () => {
  return (
    <header className="header">
      <div className="header__container">
        <Link to="/" className="header__logo">
          <span className="header__logo-icon">⚡</span>
          <span className="header__logo-text">MiApp</span>
        </Link>

        <nav className="header__nav">
          <ul className="header__nav-list">
            <li><Link to="/" className="header__nav-link">Inicio</Link></li>
            <li><Link to="/productos" className="header__nav-link">Productos</Link></li>
            <li><Link to="/categorias" className="header__nav-link">Categorías</Link></li>
            <li><Link to="/contacto" className="header__nav-link">Contacto</Link></li>
          </ul>
        </nav>

        <div className="header__actions">
          <CartWidget />
        </div>
      </div>
    </header>
  )
}

export default Header
