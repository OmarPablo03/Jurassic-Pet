import { useLanguage } from '../context/useLanguage' 

function Ubicacion() {
  const { language } = useLanguage()

  return (
    <div>
      <h1>{language === 'es' ? 'Nuestra Ubicación' : 'Our Location'}</h1>
      <p>
        {language === 'es' 
          ? 'Visítanos en nuestra tienda física:'
          : 'Visit us at our physical store:'}
      </p>
      <p>C. La Paz 1120, Villa Imperial de Potosí, Bolivia</p>

      <iframe
        title="Jurassic Pet Location"
        width="100%"
        height="400"
        style={{ border: 0 }}
        loading="lazy"
        src="https://www.google.com/maps?q=C.+La+Paz+1120,+Villa+Imperial+de+Potos%C3%AD,+Bolivia&output=embed"
      ></iframe>
    </div>
  )
}
export default Ubicacion