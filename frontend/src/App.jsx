import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './componentes/Navbar'
import Footer from './componentes/Footer'
import Home from './pages/Home'
import Catalogo from './pages/Catalogo'
import Detalle from './pages/Detalle'
import Empresa from './pages/Empresa'
import Presupuesto from './pages/Presupuesto'
import RMA from './pages/Rma'
import Contacto from './pages/Contacto'

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/producto/:id" element={<Detalle />} />
        <Route path="/empresa" element={<Empresa />} />
        <Route path="/presupuesto" element={<Presupuesto />} />
        <Route path="/rma" element={<RMA />} />
        <Route path="/contacto" element={<Contacto />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}