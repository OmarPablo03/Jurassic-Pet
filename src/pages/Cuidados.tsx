import { useLanguage } from '../context/useLanguage'
import VirtualVet from '../components/VirtualVet' 

function Cuidados() {
  const { t } = useLanguage()

  return (
    <div>
      <h1>{t('careTitle')}</h1>
      <p>{t('careIntro')}</p>
      <ul>
        <li>{t('careTip1')}</li>
        <li>{t('careTip2')}</li>
        <li>{t('careTip3')}</li>
        <li>{t('careTip4')}</li>
      </ul>
      <VirtualVet />
    </div>
  )
}

export default Cuidados