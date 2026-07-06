import { useTheme } from '../context/useTheme'
import { useFontSize } from '../context/useFontSize' 
import { useLanguage } from '../context/useLanguage'

type ThemeName = 'clasico' | 'oscuro' | 'selva'
type FontSize = 'pequeno' | 'medio' | 'normal' | 'grande' | 'extragrande'
type Language = 'es' | 'en'

function Selectors() {
  const { theme, setTheme } = useTheme()
  const { fontSize, setFontSize } = useFontSize()
  const { language, setLanguage } = useLanguage()

  return (
    <div>
      <label>
        Color:
        <select
          value={theme}
          onChange={(e) => setTheme(e.target.value as ThemeName)}
        >
          <option value="clasico">Clásico</option>
          <option value="oscuro">Oscuro</option>
          <option value="selva">Selva</option>
        </select>
      </label>

      {' | '}

      <label>
        Tamaño de letra:
        <select
          value={fontSize}
          onChange={(e) => setFontSize(e.target.value as FontSize)}
        >
          <option value="pequeno">Pequeño</option>
          <option value="medio">Medio</option>
          <option value="normal">Normal</option>
          <option value="grande">Grande</option>
          <option value="extragrande">Extra grande</option>
        </select>
      </label>

      {' | '}

      <label>
        Idioma:
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value as Language)}
        >
          <option value="es">Español</option>
          <option value="en">English</option>
        </select>
      </label>
    </div>
  )
}

export default Selectors