// src/layout/index.tsx
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Layout() {
  return (
    <div>
      <Navbar />
      {/* On a retiré <main>, c'est chaque page qui le gérera */}
      <Outlet />
      <Footer />
    </div>
  )
}