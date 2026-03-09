import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import axios from 'axios'

const filtrosRapidos = [
  { label: 'Condensadores', q: 'condensador' },
  { label: 'Conectores', q: 'conector' },
  { label: 'Cables', q: 'cable' },
  { label: 'Resistencias', q: 'resistencia' },
  { label: 'Relés', q: 'rele' },
  { label: 'Semiconductores', q: 'diodo transistor' },
  { label: 'Fusibles', q: 'fusible' },
  { label: 'Pulsadores', q: 'pulsador' },
  { label: 'Fuentes', q: 'fuente alimentacion' },
  { label: 'LED', q: 'led' },
  { label: 'Baterías', q: 'bateria' },
  { label: 'Herramientas', q: 'herramienta' },
]

export default function Catalogo() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [productos, setProductos] = useState([])
  const [loading, setLoading] = useState(false)
  const [buscado, setBuscado] = useState(false)
  const [filtroActivo, setFiltroActivo] = useState(null)

  useEffect(() => {
    const q = searchParams.get('q')
    if (q) { setQuery(q); buscar(q) }
  }, [])

  const buscar = async (q = query) => {
    if (!q.trim()) return
    setLoading(true)
    setBuscado(true)
    try {
      const res = await axios.get(`http://localhost:8080/api/productos/buscar?q=${encodeURIComponent(q)}`)
      setProductos(res.data)
    } catch {
      setProductos([])
    }
    setLoading(false)
  }

  const aplicarFiltro = (f) => {
    setFiltroActivo(f.label)
    setQuery(f.q)
    buscar(f.q)
  }

  return (
    <div className="page">

      {/* HEADER */}
      <div style={{ background: 'var(--gris-fonce)', borderBottom: '1px solid var(--bordure)', padding: '48px 0 32px' }}>
        <div className="container">
          <div className="section-label">Catálogo</div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: '800', fontSize: '2.2rem', letterSpacing: '-1px', marginBottom: '28px' }}>
            50.000+ referencias disponibles
          </h1>
          <div className="search-wrap" style={{ margin: 0, marginBottom: '24px' }}>
            <input
              className="search-input"
              type="text"
              placeholder="Busca por nombre, tipo o referencia... ej: condensador 100µF, relé 24V, cable USB"
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && buscar()}
            />
            <button className="search-btn" onClick={() => buscar()}>🔍 Buscar</button>
          </div>

          {/* FILTROS RAPIDOS */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--texte)', alignSelf: 'center', marginRight: '4px' }}>Acceso rápido:</span>
            {filtrosRapidos.map(f => (
              <button key={f.label} onClick={() => aplicarFiltro(f)} style={{
                background: filtroActivo === f.label ? 'var(--accent)' : 'rgba(0,200,117,0.07)',
                border: '1px solid rgba(0,200,117,0.2)',
                color: filtroActivo === f.label ? '#000' : 'var(--accent)',
                padding: '6px 14px',
                borderRadius: '50px',
                fontSize: '0.78rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}>{f.label}</button>
            ))}
          </div>
        </div>
      </div>

      {/* RESULTADOS */}
      <div className="container" style={{ padding: '36px 28px' }}>

        {loading && <div className="spinner" />}

        {!loading && buscado && productos.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>
            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🔍</div>
            <h3 style={{ fontFamily: 'Syne, sans-serif', marginBottom: '8px' }}>Sin resultados para "{query}"</h3>
            <p style={{ color: 'var(--texte)', marginBottom: '24px', fontSize: '0.9rem' }}>
              Prueba con otro término o contacta con nosotros — encontramos lo que otros no tienen.
            </p>
            <button className="btn-primary" onClick={() => navigate('/contacto')}>Consultar disponibilidad →</button>
          </div>
        )}

        {!loading && productos.length > 0 && (
          <>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '10px' }}>
              <p style={{ color: 'var(--texte)', fontSize: '0.88rem' }}>
                <span style={{ color: 'var(--accent)', fontFamily: 'Syne, sans-serif', fontWeight: '800', fontSize: '1.2rem' }}>{productos.length}</span>
                {' '}productos encontrados para <strong style={{ color: 'var(--blanc)' }}>"{query}"</strong>
              </p>
              <button className="btn-outline" style={{ padding: '8px 18px', fontSize: '0.82rem' }} onClick={() => navigate('/presupuesto')}>
                Solicitar presupuesto →
              </button>
            </div>

            <div className="card-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
              {productos.map(p => (
                <div key={p.id} className="producto-card" onClick={() => navigate(`/producto/${p.id}`)}>
                  <div className="producto-codigo">{p.codigo}</div>
                  <div className="producto-desc">{p.descripcion}</div>
                  <div className="producto-sub">{p.subcategoria?.replace(/\\u003E/g, ' › ')}</div>
                  <div className="producto-link">Ver ficha técnica →</div>
                </div>
              ))}
            </div>
          </>
        )}

        {!buscado && (
          <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--texte)' }}>
            <div style={{ fontSize: '3.5rem', marginBottom: '16px' }}>⚡</div>
            <h3 style={{ fontFamily: 'Syne, sans-serif', marginBottom: '8px', color: 'var(--blanc)' }}>Busca en más de 50.000 referencias</h3>
            <p style={{ fontSize: '0.9rem' }}>Usa la barra superior o los filtros rápidos para explorar el catálogo</p>
          </div>
        )}
      </div>
    </div>
  )
}
