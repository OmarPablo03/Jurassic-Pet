import { useState } from 'react'
import { dinosaurios } from '../data/dinosaurios' 
import { useLanguage } from '../context/useLanguage'

function VirtualVet() {
  const { language, t } = useLanguage()
  const [seleccionId, setSeleccionId] = useState('')
  const [consejo, setConsejo] = useState('')

  function pedirConsejo() {
    const dino = dinosaurios.find((d) => d.id === Number(seleccionId))
    if (!dino) return

    const clave = `advice${dino.categoria.charAt(0).toUpperCase() + dino.categoria.slice(1)}`
    setConsejo(t(clave))
  }

  return (
    <div className="virtual-vet">
      <img src="/dinosaurios/VetVirtual.png" alt="Veterinario Virtual" className="vet-img" />
      <p>{t('vetSelectLabel')}</p>
      <select value={seleccionId} onChange={(e) => setSeleccionId(e.target.value)}>
        <option value="">{t('vetChoose')}</option>
        {dinosaurios.map((dino) => (
          <option key={dino.id} value={dino.id}>
            {language === 'es' ? dino.nombre : dino.nombreEn}
          </option>
        ))}
      </select>
      <button onClick={pedirConsejo} disabled={!seleccionId}>
        {t('vetAdviceBtn')}
      </button>

      {consejo && <p className="vet-advice">🩺 {consejo}</p>}
    </div>
  )
}

export default VirtualVet