import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const { pathname } = useLocation()

  const links = [
    { to: '/', label: 'Inicio' },
    { to: '/catalogo', label: 'Catálogo' },
    { to: '/empresa', label: 'Empresa' },
    { to: '/presupuesto', label: 'Presupuesto' },
    { to: '/rma', label: 'RMA' },
    { to: '/contacto', label: 'Contacto' },
  ]

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: 'rgba(10,15,10,0.94)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(0,200,117,0.1)',
      height: '80px',
      display: 'flex', alignItems: 'center',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>

        {/* LOGO */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Logo TCK recreado */}
          <div style={{
            width: '42px', height: '42px',
            background: 'linear-gradient(135deg, #2d7a3a, #00c875)',
            borderRadius: '10px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'Syne, sans-serif', fontWeight: '800',
            color: '#fff', fontSize: '1rem',
            letterSpacing: '-1px',
            boxShadow: '0 4px 16px rgba(0,200,117,0.3)',
          }}>TCK</div>
          <div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: '800', fontSize: '1.15rem', letterSpacing: '-0.5px', color: '#f0f8f0', lineHeight: 1 }}>
              TELKRON
            </div>
            <div style={{ fontSize: '0.6rem', color: 'var(--texte)', letterSpacing: '1.5px', textTransform: 'uppercase', marginTop: '2px' }}>
              Electrónica y Componentes
            </div>
          </div>
        </Link>

        {/* LINKS */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
          {links.map(l => (
            <Link key={l.to} to={l.to} style={{
              padding: '8px 13px',
              borderRadius: '7px',
              fontSize: '0.85rem',
              fontWeight: '500',
              color: pathname === l.to ? 'var(--accent)' : 'var(--texte)',
              background: pathname === l.to ? 'rgba(0,200,117,0.08)' : 'transparent',
              transition: 'all 0.2s',
            }}>
              {l.label}
            </Link>
          ))}
        </div>

        {/* PHONE */}
        <a href="tel:913264260" style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          background: 'rgba(0,200,117,0.1)',
          border: '1px solid rgba(0,200,117,0.2)',
          color: 'var(--accent)',
          padding: '9px 18px',
          borderRadius: '8px',
          fontFamily: 'Syne, sans-serif',
          fontWeight: '700', fontSize: '0.88rem',
          transition: 'all 0.2s',
        }}>
          📞 91 326 42 60
        </a>
      </div>
    </nav>
  )
}
