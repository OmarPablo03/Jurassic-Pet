import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CarritoProvider } from './context/CarritoContext'
import { ThemeProvider } from './context/ThemeContext'
import { FontSizeProvider } from './context/FontSizeContext'
import { LanguageProvider } from './context/LanguageContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import Catalogo from './pages/Catalogo'
import DetalleDinosaurio from './pages/DetalleDinosaurio'
import Carrito from './pages/Carrito'
import Nosotros from './pages/Nosotros'
import Ubicacion from './pages/Ubicacion'
import Contacto from './pages/Contacto'
import Cuidados from './pages/Cuidados'
import Blog from './pages/Blog'
import Login from './pages/Login'

function App() {
  return (
    <CarritoProvider>
      <ThemeProvider>
        <FontSizeProvider>
          <LanguageProvider>
            <BrowserRouter>
              <Routes>
                <Route element={<Layout />}>
                  <Route path="/" element={<Home />} />
                  <Route path="/catalogo" element={<Catalogo />} />
                  <Route path="/dinosaurio/:id" element={<DetalleDinosaurio />} />
                  <Route path="/carrito" element={<Carrito />} />
                  <Route path="/nosotros" element={<Nosotros />} />
                  <Route path="/ubicacion" element={<Ubicacion />} />
                  <Route path="/contacto" element={<Contacto />} />
                  <Route path="/cuidados" element={<Cuidados />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/login" element={<Login />} />
                </Route>
              </Routes>
            </BrowserRouter>
          </LanguageProvider>
        </FontSizeProvider>
      </ThemeProvider>
    </CarritoProvider>
  )
}

export default App