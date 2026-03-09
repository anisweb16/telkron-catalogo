import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function Detalle() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [producto, setProducto] = useState(null)

  useEffect(() => {
    axios.get(`http://localhost:8080/api/productos/${id}`)
      .then(res => setProducto(res.data))
      .catch(console.error)
  }, [id])

  if (!producto) return (
    <div className="page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="spinner" />
    </div>
  )

  return (
    <div className="page">
      <div style={{ background: 'var(--gris-fonce)', borderBottom: '1px solid rgba(255,255,255,0.06)', padding: '24px 0' }}>
        <div className="container">
          <button
            onClick={() => navigate(-1)}
            style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--texte)', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem' }}
          >
            ← Volver al catálogo
          </button>
        </div>
      </div>

      <div className="container" style={{ padding: '60px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '48px', alignItems: 'start' }}>

          {/* DETALLE */}
          <div>
            <div style={{ marginBottom: '20px' }}>
              <div className="section-label">{producto.categoria}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', flexWrap: 'wrap' }}>
                <div style={{
                  background: 'rgba(0,229,255,0.1)',
                  border: '1px solid rgba(0,229,255,0.2)',
                  color: 'var(--accent)',
                  padding: '6px 14px',
                  borderRadius: '6px',
                  fontFamily: 'monospace',
                  fontWeight: '700',
                  fontSize: '1rem',
                  letterSpacing: '1px',
                }}>
                  {producto.codigo}
                </div>
              </div>
              <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: '800', fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', letterSpacing: '-1px', lineHeight: '1.2' }}>
                {producto.descripcion}
              </h1>
            </div>

            <div className="divider" style={{ margin: '32px 0' }} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { label: 'Código de referencia', value: producto.codigo },
                { label: 'Categoría', value: producto.categoria },
                { label: 'Subcategoría', value: producto.subcategoria?.replace(/\\u003E/g, ' > ') },
              ].map((r, i) => (
                <div key={i} style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
                  <div style={{ color: 'var(--texte)', fontSize: '0.85rem', minWidth: '160px' }}>{r.label}</div>
                  <div style={{ color: 'var(--blanc)', fontSize: '0.9rem', fontWeight: '500' }}>{r.value}</div>
                </div>
              ))}
            </div>

            <div className="divider" style={{ margin: '32px 0' }} />

            <div style={{ background: 'rgba(0,229,255,0.05)', border: '1px solid rgba(0,229,255,0.12)', borderRadius: '10px', padding: '20px' }}>
              <p style={{ color: 'var(--texte)', fontSize: '0.88rem', lineHeight: '1.7' }}>
                ¿Necesitas información técnica, precio o disponibilidad de este producto? 
                Contacta con nuestro departamento comercial — respuesta garantizada en 24 horas.
              </p>
            </div>
          </div>

          {/* SIDEBAR */}
          <div style={{ position: 'sticky', top: '100px' }}>
            <div style={{ background: 'var(--gris-fonce)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '28px', marginBottom: '16px' }}>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: '700', fontSize: '1.1rem', marginBottom: '20px' }}>
                Solicitar este producto
              </h3>
              <button className="btn-primary" style={{ width: '100%', textAlign: 'center', marginBottom: '12px' }}
                onClick={() => navigate('/presupuesto')}>
                Solicitar presupuesto
              </button>
              <a href="tel:913264260" className="btn-outline" style={{ width: '100%', textAlign: 'center', display: 'block' }}>
                📞 91 326 42 60
              </a>
            </div>

            <div style={{ background: 'var(--gris-fonce)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '20px' }}>
              <div style={{ color: 'var(--texte)', fontSize: '0.8rem', lineHeight: '2' }}>
                <div>⏰ Respuesta en <strong style={{ color: 'var(--blanc)' }}>24 horas</strong></div>
                <div>✅ Garantía de <strong style={{ color: 'var(--blanc)' }}>fabricante</strong></div>
                <div>🚚 Envío <strong style={{ color: 'var(--blanc)' }}>nacional e internacional</strong></div>
                <div>🔍 Stock de <strong style={{ color: 'var(--blanc)' }}>50.000+ referencias</strong></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
