import { useLanguage } from '../context/useLanguage'

function Footer() {
  const { t } = useLanguage()
  return (
    <footer>
      <p>{t('footerText')}</p>
    </footer>
  )
}

export default Footer