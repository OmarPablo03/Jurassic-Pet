import { Link } from 'react-router-dom'
import { useLanguage } from '../context/useLanguage'

function Home() {
  const { t } = useLanguage()

  return (
    <div className="home-page">
      <img src="/dinosaurios/LogoJurassicPet.png" alt="Jurassic Pet Logo" className="home-logo" />
      <p>{t('homeIntro')}</p>
      <Link to="/catalogo" className="btn-cta">
        {t('catalogo')}
      </Link>
    </div>
  )
}

export default Home