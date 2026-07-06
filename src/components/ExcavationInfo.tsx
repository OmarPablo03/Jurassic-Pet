import { useState } from 'react'
import { useLanguage } from '../context/useLanguage'  
import type { PbdbResponse, PbdbOccurrence } from '../types/pbdbApi' 
import Loader from './Loader'

interface ExcavationInfoProps {
  nombreCientifico: string
}

function ExcavationInfo({ nombreCientifico }: ExcavationInfoProps) {
  const { language } = useLanguage()
  const [datos, setDatos] = useState<PbdbOccurrence[]>([])
  const [cargando, setCargando] = useState(false)
  const [mostrar, setMostrar] = useState(false)
  const [error, setError] = useState(false)
  const [buscado, setBuscado] = useState(false)

  function buscarDatos() {
    if (mostrar) {
      setMostrar(false)
      return
    }

    if (buscado) {
      setMostrar(true)
      return
    }

    setCargando(true)
    setError(false)

    const url = `https://paleobiodb.org/data1.2/occs/list.json?base_name=${nombreCientifico}&show=loc,coords&limit=5`

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error('Error')
        return res.json()
      })
      .then((data: PbdbResponse) => {
        setDatos(data.records || [])
        setCargando(false)
        setMostrar(true)
        setBuscado(true)
      })
      .catch(() => {
        setError(true)
        setCargando(false)
      })
  }

  return (
    <div className="excavation-info">
      <button onClick={buscarDatos}>
        {mostrar
          ? language === 'es' ? 'Ocultar datos de excavación' : 'Hide excavation data'
          : language === 'es' ? 'Ver datos de excavación' : 'View excavation data'}
      </button>

      {cargando && (
        <Loader mensaje={language === 'es' ? 'Buscando registros...' : 'Searching records...'} />
      )}

      {error && (
        <p>
          {language === 'es'
            ? 'No se pudo obtener información en este momento.'
            : 'Could not fetch information at this time.'}
        </p>
      )}

      {mostrar && !error && datos.length === 0 && (
        <p>
          {language === 'es'
            ? 'No se encontraron registros de excavación para esta especie.'
            : 'No excavation records found for this species.'}
        </p>
      )}

      {mostrar && datos.length > 0 && (
        <ul className="excavation-list">
          {datos.map((registro, index) => (
            <li key={index}>
              <strong>{language === 'es' ? 'País' : 'Country'}:</strong> {registro.cc2}
              {registro.sfm && (
                <>
                  {' '}
                  | <strong>{language === 'es' ? 'Formación' : 'Formation'}:</strong>{' '}
                  {registro.sfm}
                </>
              )}
              {' '}
              | <strong>{language === 'es' ? 'Antigüedad' : 'Age'}:</strong>{' '}
              {registro.lag} - {registro.eag} Ma
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default ExcavationInfo