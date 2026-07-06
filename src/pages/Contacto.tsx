import { useState } from 'react'
import { useLanguage } from '../context/useLanguage'

function Contacto() {
  const { language } = useLanguage()
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [enviado, setEnviado] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    if (!nombre || !email || !mensaje) {
      alert(language === 'es' ? 'Por favor completa todos los campos' : 'Please fill all fields')
      return
    }

    setEnviado(true)
    setNombre('')
    setEmail('')
    setMensaje('')
  }

  return (
    <div>
      <h1>{language === 'es' ? 'Contáctanos' : 'Contact Us'}</h1>

      {enviado && (
        <p className="mensaje-exito">
          {language === 'es' ? '¡Mensaje enviado con éxito!' : 'Message sent successfully!'}
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <div>
          <label>{language === 'es' ? 'Nombre' : 'Name'}</label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>

        <div>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label>{language === 'es' ? 'Mensaje' : 'Message'}</label>
          <textarea
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
            rows={5}
          />
        </div>

        <button type="submit">{language === 'es' ? 'Enviar' : 'Send'}</button>
      </form>
    </div>
  )
}

export default Contacto