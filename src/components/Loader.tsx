import { useLanguage } from '../context/useLanguage'

interface LoaderProps {
  mensaje?: string
}

function Loader({ mensaje }: LoaderProps) {
  const { language } = useLanguage()

  return (
    <div className="loader">
      <span className="loader-spinner">🦴</span>
      <p>{mensaje ?? (language === 'es' ? 'Cargando...' : 'Loading...')}</p>
    </div>
  )
}

export default Loader