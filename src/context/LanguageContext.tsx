import { useState } from 'react'
import type { ReactNode } from 'react'
import { LanguageContext } from './useLanguage'
import type { Language } from './useLanguage'

const translations: Record<Language, Record<string, string>> = {
  es: {
    home: 'Home',
    catalogo: 'Catálogo',
    carrito: 'Carrito',
    nosotros: 'Nosotros',
    ubicacion: 'Ubicación',
    contacto: 'Contacto',
    cuidados: 'Cuidados',
    blog: 'Blog',
    login: 'Login',
    welcome: 'Bienvenido a Jurassic Pet',
    subtitle: 'Tu tienda de mascotas prehistóricas',
    featuredTitle: '🔥 Dinosaurio destacado de la semana',
    featuredText: 'Conoce a nuestro Velociraptor en oferta especial',
    footerText: '© 2026 Jurassic Pet - Todos los derechos reservados',
    homeIntro: 'En Jurassic Pet encontrarás la mejor selección de dinosaurios prehistóricos, listos para ser parte de tu familia. Explora nuestro catálogo y adopta al compañero de tus sueños.',
    aboutTitle: 'Sobre Nosotros',
    aboutText: 'Jurassic Pet nació de la pasión por la paleontología y el amor por los animales. Somos una tienda especializada en la adopción de mascotas dinosaurio, criadas con los más altos estándares de cuidado. Nuestro equipo de expertos en paleobiología te acompaña en cada paso para asegurar que encuentres el compañero prehistórico perfecto para tu hogar.',
    careTitle: 'Guía de Cuidados',
    careIntro: 'Cada dinosaurio requiere cuidados específicos según su dieta y tamaño. Aquí tienes algunas recomendaciones generales:',
    careTip1: 'Alimentación: los carnívoros necesitan carne fresca diaria; los herbívoros requieren gran cantidad de vegetación variada.',
    careTip2: 'Espacio: los dinosaurios grandes necesitan terrenos amplios y seguros para moverse libremente.',
    careTip3: 'Agua: especies acuáticas y anfibias requieren acceso constante a cuerpos de agua limpia.',
    careTip4: 'Revisión veterinaria: se recomienda un chequeo especializado cada 6 meses.',
    loginTitle: 'Iniciar Sesión',
    loginUser: 'Usuario',
    loginPass: 'Contraseña',
    loginButton: 'Ingresar',
    vetSelectLabel: 'Selecciona un dinosaurio para recibir un consejo:',
    vetChoose: '-- Elige un dinosaurio --',
    vetAdviceBtn: 'Pedir consejo',
    adviceCarnivoro: 'Recuerda proporcionar carne fresca a diario y suficiente espacio para que ejercite sus instintos de caza.',
    adviceHerbivoro: 'Asegúrate de tener suficiente vegetación variada disponible y vigila que no le falte agua fresca.',
    adviceVolador: 'Necesita espacio abierto para volar libremente y una dieta rica en proteínas.',
    adviceAcuatico: 'Debe tener acceso constante a un cuerpo de agua limpia y amplio para nadar.',
    adviceAnfibio: 'Requiere tanto zonas de agua como de tierra firme disponibles en su hábitat.',
    teamTitle: 'Nuestro Equipo',
    paleoName: 'Paleontólogos',
    paleoDesc: 'Nuestro equipo de paleontólogos explora el mundo en busca de nuevas especies de dinosaurios para incorporar a Jurassic Pet.',
    devName: 'Equipo de Desarrolladores',
    devDesc: 'Se encargan de mantener el sitio web funcionando y de agregar cada nueva especie descubierta al catálogo.',
  },
  en: {
    home: 'Home',
    catalogo: 'Catalog',
    carrito: 'Cart',
    nosotros: 'About Us',
    ubicacion: 'Location',
    contacto: 'Contact',
    cuidados: 'Care Guide',
    blog: 'Blog',
    login: 'Login',
    welcome: 'Welcome to Jurassic Pet',
    subtitle: 'Your prehistoric pet shop',
    featuredTitle: '🔥 Dinosaur of the week',
    featuredText: 'Meet our Velociraptor on special offer',
    footerText: '© 2026 Jurassic Pet - All rights reserved',
    homeIntro: 'At Jurassic Pet you will find the best selection of prehistoric dinosaurs, ready to become part of your family. Explore our catalog and adopt the companion of your dreams.',
    aboutTitle: 'About Us',
    aboutText: 'Jurassic Pet was born from a passion for paleontology and love for animals. We are a store specialized in dinosaur pet adoption, raised with the highest care standards. Our team of paleobiology experts guides you every step of the way to make sure you find the perfect prehistoric companion for your home.',
    careTitle: 'Care Guide',
    careIntro: 'Each dinosaur requires specific care depending on its diet and size. Here are some general recommendations:',
    careTip1: 'Feeding: carnivores need fresh meat daily; herbivores require large amounts of varied vegetation.',
    careTip2: 'Space: large dinosaurs need spacious, safe grounds to move freely.',
    careTip3: 'Water: aquatic and amphibious species require constant access to clean water bodies.',
    careTip4: 'Veterinary checkup: a specialized checkup is recommended every 6 months.',
    loginTitle: 'Login',
    loginUser: 'Username',
    loginPass: 'Password',
    loginButton: 'Sign In',
    vetSelectLabel: 'Select a dinosaur to get advice:',
    vetChoose: '-- Choose a dinosaur --',
    vetAdviceBtn: 'Get advice',
    adviceCarnivoro: 'Remember to provide fresh meat daily and enough space to exercise its hunting instincts.',
    adviceHerbivoro: 'Make sure to have enough varied vegetation available and keep fresh water accessible.',
    adviceVolador: 'It needs open space to fly freely and a protein-rich diet.',
    adviceAcuatico: 'It must have constant access to a clean, spacious body of water for swimming.',
    adviceAnfibio: 'It requires both water and dry land areas available in its habitat.',
    teamTitle: 'Our Team',
    paleoName: 'Paleontologists',
    paleoDesc: 'Our team of paleontologists explores the world in search of new dinosaur species to bring to Jurassic Pet.',
    devName: 'Development Team',
    devDesc: 'They keep the website running and add every newly discovered species to the catalog.',
  },
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('es')

  function t(key: string): string {
    return translations[language][key] ?? key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}