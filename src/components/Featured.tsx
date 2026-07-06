import { useLanguage } from '../context/useLanguage'

function Featured() {
  const { t } = useLanguage()
  return (
    <section>
      <h3>{t('featuredTitle')}</h3>
      <p>{t('featuredText')}</p>
    </section>
  )
}

export default Featured