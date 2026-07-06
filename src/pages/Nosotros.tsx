import { useLanguage } from '../context/useLanguage'
import TeamCard from '../components/TeamCard'

function About() {
  const { t } = useLanguage()

  return (
    <div>
      <h1>{t('aboutTitle')}</h1>
      <p>{t('aboutText')}</p>

      <h2>{t('teamTitle')}</h2>
      <div className="team-grid">
        <TeamCard
          imagen="/dinosaurios/Paleontologos.png"
          nombre={t('paleoName')}
          descripcion={t('paleoDesc')}
        />
        <TeamCard
          imagen="/dinosaurios/EquipoDesarrolladores.png"
          nombre={t('devName')}
          descripcion={t('devDesc')}
        />
      </div>
    </div>
  )
}

export default About