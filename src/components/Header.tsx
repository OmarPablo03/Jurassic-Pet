import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/useLanguage'

function Header() {
  const { t } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header>
      <div className="header-top">
        <h2>🦖 Jurassic Pet</h2>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>
      </div>
      <nav className={menuOpen ? 'nav-open' : 'nav-closed'}>
        <Link to="/" onClick={() => setMenuOpen(false)}>{t('home')}</Link>
        <Link to="/catalogo" onClick={() => setMenuOpen(false)}>{t('catalogo')}</Link>
        <Link to="/carrito" onClick={() => setMenuOpen(false)}>{t('carrito')}</Link>
        <Link to="/nosotros" onClick={() => setMenuOpen(false)}>{t('nosotros')}</Link>
        <Link to="/ubicacion" onClick={() => setMenuOpen(false)}>{t('ubicacion')}</Link>
        <Link to="/contacto" onClick={() => setMenuOpen(false)}>{t('contacto')}</Link>
        <Link to="/cuidados" onClick={() => setMenuOpen(false)}>{t('cuidados')}</Link>
        <Link to="/blog" onClick={() => setMenuOpen(false)}>{t('blog')}</Link>
        <Link to="/login" onClick={() => setMenuOpen(false)}>{t('login')}</Link>
      </nav>
    </header>
  )
}

export default Header