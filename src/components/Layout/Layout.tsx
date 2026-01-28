import { Outlet } from 'react-router-dom'
import { Footer } from './Footer'
import { Header } from './Header'
import './Layout.css'

export function Layout() {
  return (
    <div className="layoutPage">
      <Header />
      <main className="layoutMain" id="main">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

