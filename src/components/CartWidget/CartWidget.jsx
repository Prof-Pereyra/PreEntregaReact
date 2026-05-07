import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import './CartWidget.css'

const CartWidget = () => {
  const { totalItems } = useCart()

  return (
    <Link to="/carrito" className="cart-widget" aria-label="Ver carrito">
      🛒
      {totalItems > 0 && (
        <span className="cart-widget__badge">{totalItems}</span>
      )}
    </Link>
  )
}

export default CartWidget
