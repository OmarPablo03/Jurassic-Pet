import { useEffect, useState } from 'react'
import { useLanguage } from '../context/useLanguage'
import type { DinoApiResult, DinoApiResponse } from '../types/dinoApi' 
import Loader from '../components/Loader'

function Blog() {
  const { language } = useLanguage()
  const [datos, setDatos] = useState<DinoApiResult[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch('https://restasaurus.onrender.com/api/v1/dinosaurs/random/6')
      .then((res) => {
        if (!res.ok) throw new Error('Error en la respuesta')
        return res.json()
      })
      .then((data: DinoApiResponse) => {
        setDatos(data.data)
        setCargando(false)
      })
      .catch(() => {
        setError(true)
        setCargando(false)
      })
  }, [])

  return (
    <div>
      <h1>{language === 'es' ? 'Curiosidades de Dinosaurios' : 'Dinosaur Facts'}</h1>
      <p>
        {language === 'es'
          ? 'Datos reales obtenidos desde RESTasaurus API'
          : 'Real data fetched from RESTasaurus API'}
      </p>

      {cargando && (
        <Loader
          mensaje={
            language === 'es'
              ? 'Cargando información... (puede tardar unos segundos)'
              : 'Loading information... (may take a few seconds)'
          }
        />
      )}

      {error && (
        <p>
          {language === 'es'
            ? 'Ocurrió un error al obtener los datos. Intenta más tarde.'
            : 'An error occurred while fetching data. Try again later.'}
        </p>
      )}

      {!cargando && !error && (
        <div className="blog-grid">
          {datos.map((dino) => (
            <div key={dino.id} className="blog-card">
              <h3>{dino.name}</h3>
              <p>
                <strong>{language === 'es' ? 'Periodo' : 'Period'}:</strong>{' '}
                {dino.temporalRange}
              </p>
              <p>
                <strong>{language === 'es' ? 'Dieta' : 'Diet'}:</strong> {dino.diet}
              </p>
              <p>
                <strong>{language === 'es' ? 'Locomoción' : 'Locomotion'}:</strong>{' '}
                {dino.locomotionType}
              </p>
              <p>{dino.description.slice(0, 200)}...</p>
              {dino.image && (
                <a href={dino.image.imageURL} target="_blank" rel="noreferrer">
                  {language === 'es' ? 'Ver imagen original' : 'View original image'}
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Blog