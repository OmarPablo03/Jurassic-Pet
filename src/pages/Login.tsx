import { useState } from 'react'
import { useLanguage } from '../context/useLanguage'

function Login() {
  const { t, language } = useLanguage()
  const [usuario, setUsuario] = useState('')
  const [clave, setClave] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    alert(
      language === 'es'
        ? `Bienvenido, ${usuario}`
        : `Welcome, ${usuario}`
    )
  }

  return (
    <div>
      <h1>{t('loginTitle')}</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>{t('loginUser')}</label>
          <input
            type="text"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
          />
        </div>
        <div>
          <label>{t('loginPass')}</label>
          <input
            type="password"
            value={clave}
            onChange={(e) => setClave(e.target.value)}
          />
        </div>
        <button type="submit">{t('loginButton')}</button>
      </form>
    </div>
  )
}

export default Login