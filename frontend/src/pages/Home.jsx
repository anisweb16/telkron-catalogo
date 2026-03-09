import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

const categorias = [
  {
    icon: '⚡',
    name: 'Condensadores',
    keywords: 'condensador',
    ejemplos: 'Electrolíticos · Cerámicos · Poliéster',
    desc: 'Almacenamiento de energía eléctrica. Usados en fuentes de alimentación, filtros y circuitos de temporización.',
  },
  {
    icon: '🔌',
    name: 'Conectores y Cables',
    keywords: 'conector cable',
    ejemplos: 'RJ45 · Sub-D · DIN · Fibra óptica',
    desc: 'Conexiones para señal, datos y alimentación. Para rack, panel, PCB o uso industrial.',
  },
  {
    icon: '💡',
    name: 'Semiconductores',
    keywords: 'semiconductor diodo transistor',
    ejemplos: 'Diodos · Transistores · Tiristores · MOSFETs',
    desc: 'Componentes activos para rectificación, amplificación y conmutación de señales eléctricas.',
  },
  {
    icon: '🔋',
    name: 'Baterías y Pilas',
    keywords: 'bateria pila',
    ejemplos: 'Yuasa · Alcalinas · Litio · NiMH',
    desc: 'Fuentes de energía portátil para equipos industriales, de emergencia y electrónica de consumo.',
  },
  {
    icon: '〰️',
    name: 'Resistencias',
    keywords: 'resistencia',
    ejemplos: 'Carbono · Metal · Bobinadas · SMD',
    desc: 'Control de corriente y tensión en circuitos. Disponibles en todos los valores y tolerancias.',
  },
  {
    icon: '🔁',
    name: 'Relés',
    keywords: 'rele',
    ejemplos: 'Finder · Omron · Industriales · PCB',
    desc: 'Interruptores electromagnéticos para controlar circuitos de alta potencia desde señales débiles.',
  },
  {
    icon: '🔧',
    name: 'Herramientas',
    keywords: 'herramienta',
    ejemplos: 'JBC · Wera · Wiha · Amprobe',
    desc: 'Soldadores, destornilladores de precisión y multímetros de primeras marcas profesionales.',
  },
  {
    icon: '📏',
    name: 'Instrumentación',
    keywords: 'instrumento medida fluke',
    ejemplos: 'Fluke · Osciloscopios · Multímetros',
    desc: 'Equipos de medida y análisis para laboratorio, mantenimiento y control de calidad.',
  },
  {
    icon: '🛡️',
    name: 'Fuentes de Alimentación',
    keywords: 'fuente alimentacion meanwell',
    ejemplos: 'Meanwell · Carril DIN · Conmutadas',
    desc: 'Fuentes industriales y de carril DIN para automatización, control y sistemas embebidos.',
  },
  {
    icon: '💡',
    name: 'Iluminación LED',
    keywords: 'led tira',
    ejemplos: 'Tiras LED · Drivers · Controladores',
    desc: 'Soluciones de iluminación LED para instalación, señalización y decoración profesional.',
  },
  {
    icon: '🔘',
    name: 'Pulsadores e Interruptores',
    keywords: 'pulsador interruptor conmutador',
    ejemplos: 'Pulsadores · Finales de carrera · Encoders',
    desc: 'Mando y control manual para paneles de automatización, maquinaria e instalaciones.',
  },
  {
    icon: '📦',
    name: 'Cajas y Carcasas',
    keywords: 'caja carcasa montaje',
    ejemplos: 'Montaje en carril · IP65 · ABS · Aluminio',
    desc: 'Envolventes para proteger circuitos y equipos en entornos industriales o de laboratorio.',
  },
]

const marcas = ['FLUKE', 'JBC', 'MEANWELL', 'FINDER', 'CRC', 'WIHA', 'WERA', 'YUASA', 'AMPROBE', 'WEIDMULLER', 'MBO', 'OMRON']

export default function Home() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  const handleSearch = () => {
    if (query.trim()) navigate(`/catalogo?q=${encodeURIComponent(query)}`)
  }

  return (
    <div className="page" style={{ paddingTop: '80px' }}>

      {/* HERO */}
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-badge">Desde 1983 · Madrid · ISO 9001 · AENOR</div>
          <h1 className="hero-title">
            Distribución de<br />
            <span className="accent">Componentes</span><br />
            Electrónicos
          </h1>
          <p className="hero-desc">
            Más de 50.000 referencias en stock. Especialistas en componentes estándar, 
            obsoletos y de difícil localización. Respuesta garantizada en 24 horas.
          </p>

          <div className="search-wrap">
            <input
              type="text"
              className="search-input"
              placeholder="¿Qué necesitas? Ej: condensador 100µF, cable RJ45, fusible 5A..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
            />
            <button className="search-btn" onClick={handleSearch}>🔍 Buscar en catálogo</button>
          </div>

          <div className="stats-bar">
            {[
              { num: '50.000+', label: 'Referencias' },
              { num: '+40 años', label: 'De experiencia' },
              { num: '24h', label: 'Respuesta garantizada' },
              { num: '4.1 ⭐', label: 'Google Reviews' },
            ].map((s, i) => (
              <div key={i} className="stat-item">
                <div className="num">{s.num}</div>
                <div className="label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Grid decoration */}
        <div style={{
          position: 'absolute', right: 0, top: 0, bottom: 0, width: '42%',
          backgroundImage: 'linear-gradient(rgba(0,200,117,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,200,117,0.04) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          maskImage: 'linear-gradient(to left, rgba(0,0,0,0.6), transparent)',
          pointerEvents: 'none',
        }} />
      </section>

      <div className="divider" />

      {/* CATEGORÍAS */}
      <section className="section">
        <div className="container">
          <div className="section-label">Nuestro catálogo</div>
          <h2 className="section-title">¿Qué tipo de componente<br />estás buscando?</h2>
          <p className="section-desc">
            Haz clic en cualquier categoría para explorar los productos disponibles. 
            Sin necesidad de conocer el código exacto.
          </p>

          <div className="card-grid">
            {categorias.map((cat, i) => (
              <div key={i} className="card" onClick={() => navigate(`/catalogo?q=${encodeURIComponent(cat.keywords)}`)}>
                <div className="card-icon">{cat.icon}</div>
                <div className="card-title">{cat.name}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--accent)', marginBottom: '8px', fontWeight: '600' }}>
                  {cat.ejemplos}
                </div>
                <div className="card-desc">{cat.desc}</div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '44px' }}>
            <button className="btn-primary" onClick={() => navigate('/catalogo')}>
              Ver catálogo completo →
            </button>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* SERVICIOS */}
      <section className="section" style={{ background: 'var(--gris-fonce)' }}>
        <div className="container">
          <div className="section-label">Por qué elegirnos</div>
          <h2 className="section-title">Servicio profesional<br />para empresas y técnicos</h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', marginTop: '48px' }}>
            {[
              { icon: '🔍', title: 'Componentes difíciles de encontrar', desc: 'Especialistas en obsoletos y difícil localización. Plazos largos, referencias descatalogadas, lo que otros no tienen.' },
              { icon: '⚡', title: 'Respuesta en 24 horas', desc: 'Gestión ágil de pre-venta y post-venta. Recibe precio y disponibilidad el mismo día o al siguiente.' },
              { icon: '✅', title: 'Calidad certificada AENOR', desc: 'ISO 9001:2008 certificado nº ER-1228/1999. Garantía de fabricante en todos los artículos.' },
              { icon: '🌍', title: 'Envío nacional e internacional', desc: 'Distribuimos desde Madrid a toda España y al extranjero. Referencia de confianza desde 1983.' },
            ].map((s, i) => (
              <div key={i} style={{
                background: 'var(--noir)',
                border: '1px solid var(--bordure)',
                borderRadius: '14px',
                padding: '32px',
              }}>
                <div style={{ fontSize: '2rem', marginBottom: '16px' }}>{s.icon}</div>
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1rem', fontWeight: '700', marginBottom: '10px' }}>{s.title}</h3>
                <p style={{ color: 'var(--texte)', fontSize: '0.86rem', lineHeight: '1.7' }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* MARCAS */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="section-label">Distribuidores oficiales</div>
          <h2 className="section-title">Primeras marcas del sector</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center', marginTop: '40px' }}>
            {marcas.map((m, i) => (
              <div key={i} style={{
                background: 'var(--gris-fonce)',
                border: '1px solid var(--bordure)',
                borderRadius: '8px',
                padding: '12px 24px',
                fontFamily: 'Syne, sans-serif',
                fontWeight: '700',
                fontSize: '0.82rem',
                letterSpacing: '1.5px',
                color: 'var(--texte)',
              }}>{m}</div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* CTA */}
      <section style={{ padding: '80px 0', background: 'var(--gris-fonce)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="section-label">¿Listo para empezar?</div>
          <h2 className="section-title">Solicita presupuesto<br />sin compromiso</h2>
          <p className="section-desc" style={{ margin: '0 auto 40px', textAlign: 'center' }}>
            Indícanos qué necesitas y te respondemos en menos de 24 horas con precio y disponibilidad.
          </p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn-primary" onClick={() => navigate('/presupuesto')}>Solicitar presupuesto</button>
            <button className="btn-outline" onClick={() => navigate('/contacto')}>Contactar ahora</button>
          </div>
        </div>
      </section>

    </div>
  )
}
