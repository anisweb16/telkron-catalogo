import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--gris-fonce)',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      padding: '60px 0 32px',
    }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '40px', marginBottom: '48px' }}>
          
          {/* Brand */}
          <div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: '800', fontSize: '1.4rem', color: 'var(--accent)', marginBottom: '12px' }}>
              TELKRON
            </div>
            <p style={{ color: 'var(--texte)', fontSize: '0.85rem', lineHeight: '1.7', maxWidth: '260px' }}>
              Distribuidores de componentes electrónicos desde 1983. Más de 50.000 referencias disponibles.
            </p>
          </div>

          {/* Links */}
          <div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: '700', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--blanc)', marginBottom: '16px' }}>
              Navegación
            </div>
            {[['/', 'Inicio'], ['/catalogo', 'Catálogo'], ['/empresa', 'Empresa'], ['/presupuesto', 'Presupuesto'], ['/rma', 'RMA'], ['/contacto', 'Contacto']].map(([to, label]) => (
              <Link key={to} to={to} style={{ display: 'block', color: 'var(--texte)', fontSize: '0.88rem', marginBottom: '8px', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                onMouseLeave={e => e.target.style.color = 'var(--texte)'}
              >{label}</Link>
            ))}
          </div>

          {/* Contacto */}
          <div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: '700', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--blanc)', marginBottom: '16px' }}>
              Contacto
            </div>
            <p style={{ color: 'var(--texte)', fontSize: '0.85rem', lineHeight: '2' }}>
              Avda. Donostiarra, 13<br />
              28027 Madrid<br />
              <a href="tel:913264260" style={{ color: 'var(--accent)' }}>91 326 42 60</a><br />
              Lun–Vie: 09:00 – 20:00h
            </p>
          </div>

          {/* Certificaciones */}
          <div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: '700', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--blanc)', marginBottom: '16px' }}>
              Calidad
            </div>
            <div style={{ background: 'rgba(0,229,255,0.08)', border: '1px solid rgba(0,229,255,0.2)', borderRadius: '8px', padding: '14px' }}>
              <div style={{ color: 'var(--accent)', fontFamily: 'Syne, sans-serif', fontWeight: '700', fontSize: '0.85rem' }}>ISO 9001:2008</div>
              <div style={{ color: 'var(--texte)', fontSize: '0.78rem', marginTop: '4px' }}>Certificado AENOR<br />N° ER-1228/1999</div>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <span style={{ color: 'var(--texte)', fontSize: '0.8rem' }}>© 2026 TELKRON, S.A. — CIF A28847614</span>
          <span style={{ color: 'var(--texte)', fontSize: '0.8rem' }}>Aviso Legal</span>
        </div>
      </div>
    </footer>
  )
}
