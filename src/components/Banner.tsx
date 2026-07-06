import { useLanguage } from '../context/useLanguage' 

function Banner() {
  const { t } = useLanguage()

  return (
    <div>
      <h1>{t('welcome')}</h1>
      <p>{t('subtitle')}</p>
    </div>
  )
}

export default Banner