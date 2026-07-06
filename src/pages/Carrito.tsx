import { Link } from 'react-router-dom'
import { useCarrito } from '../context/useCarrito' 
import { useLanguage } from '../context/useLanguage'

function Carrito() {
  const { items, quitar } = useCarrito()
  const { language } = useLanguage()

  const total = items.reduce((sum, item) => sum + item.precio, 0)

  if (items.length === 0) {
    return (
      <div>
        <h1>{language === 'es' ? 'Tu carrito' : 'Your cart'}</h1>
        <p>{language === 'es' ? 'No tienes dinosaurios en tu carrito.' : 'Your cart is empty.'}</p>
        <Link to="/catalogo">
          {language === 'es' ? 'Ir al catálogo' : 'Go to catalog'}
        </Link>
      </div>
    )
  }

  return (
    <div>
      <h1>{language === 'es' ? 'Tu carrito' : 'Your cart'}</h1>

      {items.map((item, index) => (
        <div key={index} className="carrito-item">
          <img src={item.imagen} alt={language === 'es' ? item.nombre : item.nombreEn} />
          <span>{language === 'es' ? item.nombre : item.nombreEn}</span>
          <span>${item.precio}</span>
          <button onClick={() => quitar(item.id)}>
            {language === 'es' ? 'Quitar' : 'Remove'}
          </button>
        </div>
      ))}

      <h2>Total: ${total}</h2>
    </div>
  )
}

export default Carrito