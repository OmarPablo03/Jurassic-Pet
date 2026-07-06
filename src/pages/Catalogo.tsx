import { useState } from 'react'
import { Link } from 'react-router-dom'
import { dinosaurios } from '../data/dinosaurios'
import { useLanguage } from '../context/useLanguage'

type Filtro = 'todos' | 'carnivoro' | 'herbivoro' | 'volador' | 'acuatico' | 'anfibio'

function Catalogo() {
  const { language } = useLanguage()
  const [filtro, setFiltro] = useState<Filtro>('todos')

  const dinosauriosFiltrados =
    filtro === 'todos'
      ? dinosaurios
      : dinosaurios.filter((dino) => dino.categoria === filtro)

  return (
    <div>
      <h1>{language === 'es' ? 'Catálogo de Dinosaurios' : 'Dinosaur Catalog'}</h1>

      <div className="filtros">
        <label>{language === 'es' ? 'Filtrar por categoría:' : 'Filter by category:'}</label>
        <select value={filtro} onChange={(e) => setFiltro(e.target.value as Filtro)}>
          <option value="todos">{language === 'es' ? 'Todos' : 'All'}</option>
          <option value="carnivoro">{language === 'es' ? 'Carnívoros' : 'Carnivores'}</option>
          <option value="herbivoro">{language === 'es' ? 'Herbívoros' : 'Herbivores'}</option>
          <option value="volador">{language === 'es' ? 'Voladores' : 'Flying'}</option>
          <option value="acuatico">{language === 'es' ? 'Acuáticos' : 'Aquatic'}</option>
          <option value="anfibio">{language === 'es' ? 'Anfibios' : 'Amphibious'}</option>
        </select>
      </div>

      <div className="catalogo-grid">
        {dinosauriosFiltrados.map((dino) => (
          <div key={dino.id} className="dino-card">
            <img src={dino.imagen} alt={language === 'es' ? dino.nombre : dino.nombreEn} />
            <h3>{language === 'es' ? dino.nombre : dino.nombreEn}</h3>
            <p>{language === 'es' ? dino.dieta : dino.dietaEn}</p>
            <p>${dino.precio}</p>
            <Link to={`/dinosaurio/${dino.id}`}>
              {language === 'es' ? 'Ver más' : 'View more'}
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Catalogo