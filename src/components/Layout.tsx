import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import Banner from './Banner'
import Featured from './Featured'
import Selectors from './Selectors'

function Layout() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <>
      <Header />
      <Selectors />
      {isHome && <Banner />}
      <Featured />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default Layout