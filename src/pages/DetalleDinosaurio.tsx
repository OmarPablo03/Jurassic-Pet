import { useParams, Link } from 'react-router-dom'
import { dinosaurios } from '../data/dinosaurios'
import { useLanguage } from '../context/useLanguage'
import { useCarrito } from '../context/useCarrito'
import ExcavationInfo from '../components/ExcavationInfo'

function DetalleDinosaurio() {
  const { id } = useParams()
  const { language } = useLanguage()
  const { agregar } = useCarrito()

  const dino = dinosaurios.find((d) => d.id === Number(id))

  if (!dino) {
    return (
      <div>
        <h1>{language === 'es' ? 'Dinosaurio no encontrado' : 'Dinosaur not found'}</h1>
        <Link to="/catalogo">
          {language === 'es' ? 'Volver al catálogo' : 'Back to catalog'}
        </Link>
      </div>
    )
  }

  return (
    <div className="detalle-dino">
      <img src={dino.imagen} alt={language === 'es' ? dino.nombre : dino.nombreEn} />
      <h1>{language === 'es' ? dino.nombre : dino.nombreEn}</h1>
      <p>
        <strong>{language === 'es' ? 'Dieta' : 'Diet'}:</strong>{' '}
        {language === 'es' ? dino.dieta : dino.dietaEn}
      </p>
      <p>
        <strong>{language === 'es' ? 'Tamaño' : 'Size'}:</strong>{' '}
        {language === 'es' ? dino.tamano : dino.tamanoEn}
      </p>
      <p>
        <strong>{language === 'es' ? 'Precio' : 'Price'}:</strong> ${dino.precio}
      </p>
      <p>{language === 'es' ? dino.descripcion : dino.descripcionEn}</p>
      <ExcavationInfo nombreCientifico={dino.nombreEn} />
      <button onClick={() => agregar(dino)}>
        {language === 'es' ? 'Agregar al carrito' : 'Add to cart'}
      </button>
      <Link to="/catalogo">
        {language === 'es' ? '← Volver al catálogo' : '← Back to catalog'}
      </Link>
    </div>
  )
}

export default DetalleDinosaurio