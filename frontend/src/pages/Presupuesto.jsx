import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function useField(rules = {}) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')
  const [touched, setTouched] = useState(false)

  const validate = (val = value) => {
    if (rules.required && !val.trim()) { setError('Obligatorio'); return false }
    if (rules.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) { setError('Email no válido'); return false }
    setError(''); return true
  }

  const onChange = (e) => { setValue(e.target.value); if (touched) validate(e.target.value) }
  const onBlur = () => { setTouched(true); validate() }

  const getClass = () => {
    if (!touched) return 'form-control'
    return error ? 'form-control error' : (value.trim() ? 'form-control success' : 'form-control')
  }

  return { value, error, onChange, onBlur, validate, getClass }
}

export default function Presupuesto() {
  const navigate = useNavigate()
  const nombre = useField({ required: true })
  const empresa = useField({})
  const email = useField({ required: true, email: true })
  const telefono = useField({})
  const observaciones = useField({})

  const [lineas, setLineas] = useState([{ codigo: '', descripcion: '', cantidad: '1', error: '' }])
  const [enviado, setEnviado] = useState(false)

  const addLinea = () => setLineas([...lineas, { codigo: '', descripcion: '', cantidad: '1', error: '' }])
  const removeLinea = (i) => lineas.length > 1 && setLineas(lineas.filter((_, idx) => idx !== i))
  const updateLinea = (i, field, value) => {
    const n = [...lineas]
    n[i][field] = value
    n[i].error = ''
    setLineas(n)
  }

  const handleSubmit = () => {
    const camposValidos = [nombre, email].map(c => c.validate()).every(Boolean)

    const lineasValidas = lineas.map((l, i) => {
      if (!l.descripcion.trim() && !l.codigo.trim()) {
        const n = [...lineas]
        n[i].error = 'Rellena el código o la descripción'
        setLineas(n)
        return false
      }
      return true
    }).every(Boolean)

    if (camposValidos && lineasValidas) setEnviado(true)
  }

  if (enviado) return (
    <div className="page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center', maxWidth: '500px', padding: '40px' }}>
        <div style={{ width: '80px', height: '80px', background: 'rgba(0,200,117,0.1)', border: '2px solid var(--accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', margin: '0 auto 24px' }}>📋</div>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: '800', fontSize: '1.8rem', marginBottom: '12px' }}>Solicitud recibida</h2>
        <p style={{ color: 'var(--texte)', lineHeight: '1.7', marginBottom: '28px' }}>
          Hemos recibido tu solicitud de presupuesto. Te contactaremos en el email <strong style={{ color: 'var(--blanc)' }}>{email.value}</strong> en menos de 24 horas.
        </p>
        <button className="btn-primary" onClick={() => navigate('/')}>Volver al inicio</button>
      </div>
    </div>
  )

  return (
    <div className="page">
      <div style={{ background: 'var(--gris-fonce)', borderBottom: '1px solid var(--bordure)', padding: '60px 0' }}>
        <div className="container">
          <div className="section-label">Solicitar presupuesto</div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: '800', fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-1.5px' }}>
            Solicita presupuesto <span style={{ color: 'var(--accent)' }}>sin compromiso</span>
          </h1>
          <p style={{ color: 'var(--texte)', marginTop: '12px', fontSize: '0.95rem' }}>
            Respuesta garantizada en menos de 24 horas con precio y disponibilidad.
          </p>
        </div>
      </div>

      <div className="container" style={{ padding: '60px 28px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '48px', alignItems: 'start' }}>

          {/* FORM */}
          <div>
            <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: '700', fontSize: '1.1rem', marginBottom: '24px', color: 'var(--accent)' }}>
              1 · Datos de contacto
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {[
                { label: 'Nombre *', field: nombre, placeholder: 'Tu nombre' },
                { label: 'Empresa', field: empresa, placeholder: 'Nombre empresa' },
                { label: 'Email *', field: email, placeholder: 'correo@empresa.com', type: 'email' },
                { label: 'Teléfono', field: telefono, placeholder: '600 000 000', type: 'tel' },
              ].map(({ label, field, placeholder, type = 'text' }, i) => (
                <div key={i} className="form-group">
                  <label className="form-label">{label}</label>
                  <input className={field.getClass()} type={type} placeholder={placeholder} value={field.value} onChange={field.onChange} onBlur={field.onBlur} />
                  <div className="field-error">{field.error}</div>
                </div>
              ))}
            </div>

            <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: '700', fontSize: '1.1rem', margin: '32px 0 20px', color: 'var(--accent)' }}>
              2 · Productos solicitados
            </h3>

            <p style={{ color: 'var(--texte)', fontSize: '0.82rem', marginBottom: '16px', lineHeight: '1.6' }}>
              Introduce el código de referencia o una descripción del producto. Si no tienes el código exacto, describe el componente con sus características principales (voltaje, amperaje, tipo, etc.)
            </p>

            {/* HEADER TABLA */}
            <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr 90px 36px', gap: '10px', marginBottom: '8px', padding: '0 2px' }}>
              {['Código', 'Descripción del producto', 'Cantidad', ''].map((h, i) => (
                <div key={i} style={{ fontSize: '0.7rem', color: 'var(--texte)', textTransform: 'uppercase', letterSpacing: '1px' }}>{h}</div>
              ))}
            </div>

            {lineas.map((l, i) => (
              <div key={i} style={{ marginBottom: '8px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr 90px 36px', gap: '10px' }}>
                  <input
                    className="form-control" style={{ padding: '10px 12px', fontSize: '0.82rem' }}
                    placeholder="Ej: CXBARED"
                    value={l.codigo} onChange={e => updateLinea(i, 'codigo', e.target.value)}
                  />
                  <input
                    className={`form-control${l.error ? ' error' : ''}`} style={{ padding: '10px 12px', fontSize: '0.82rem' }}
                    placeholder="Ej: Condensador electrolítico 100µF 25V"
                    value={l.descripcion} onChange={e => updateLinea(i, 'descripcion', e.target.value)}
                  />
                  <input
                    className="form-control" style={{ padding: '10px 12px', fontSize: '0.82rem' }}
                    type="number" min="1" value={l.cantidad}
                    onChange={e => updateLinea(i, 'cantidad', e.target.value)}
                  />
                  <button onClick={() => removeLinea(i)} style={{
                    background: 'rgba(255,68,68,0.08)', border: '1px solid rgba(255,68,68,0.2)',
                    color: 'var(--rouge)', borderRadius: '8px', cursor: lineas.length > 1 ? 'pointer' : 'not-allowed',
                    fontSize: '1.1rem', opacity: lineas.length > 1 ? 1 : 0.3,
                  }}>×</button>
                </div>
                {l.error && <div className="field-error" style={{ display: 'block' }}>{l.error}</div>}
              </div>
            ))}

            <button className="btn-outline" onClick={addLinea} style={{ marginTop: '8px', padding: '10px 20px', fontSize: '0.82rem', marginBottom: '28px' }}>
              + Añadir otro producto
            </button>

            <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: '700', fontSize: '1.1rem', margin: '8px 0 20px', color: 'var(--accent)' }}>
              3 · Observaciones
            </h3>

            <div className="form-group">
              <textarea className="form-control" style={{ minHeight: '100px' }}
                placeholder="Plazos de entrega, cantidades mínimas, alternativas aceptadas, urgencia..."
                value={observaciones.value} onChange={observaciones.onChange}
              />
            </div>

            <button className="btn-primary" onClick={handleSubmit} style={{ width: '100%', padding: '16px', fontSize: '1rem', marginTop: '8px' }}>
              Enviar solicitud de presupuesto →
            </button>
          </div>

          {/* SIDEBAR */}
          <div style={{ position: 'sticky', top: '100px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ background: 'var(--gris-fonce)', border: '1px solid var(--bordure)', borderRadius: '12px', padding: '24px' }}>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: '700', fontSize: '0.95rem', marginBottom: '20px' }}>Cómo funciona</h3>
              {[
                { n: '1', t: 'Rellena el formulario', d: 'Indica código o descripción y cantidad.' },
                { n: '2', t: 'Recibe presupuesto', d: 'Te respondemos en menos de 24h con precio y disponibilidad.' },
                { n: '3', t: 'Confirma el pedido', d: 'Acepta y gestionamos el envío.' },
              ].map((s, i) => (
                <div key={i} style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
                  <div style={{ width: '26px', height: '26px', background: 'var(--accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000', fontFamily: 'Syne, sans-serif', fontWeight: '800', fontSize: '0.78rem', flexShrink: 0 }}>{s.n}</div>
                  <div>
                    <div style={{ fontWeight: '600', fontSize: '0.85rem', marginBottom: '3px' }}>{s.t}</div>
                    <div style={{ color: 'var(--texte)', fontSize: '0.78rem', lineHeight: '1.5' }}>{s.d}</div>
                  </div>
                </div>
              ))}
            </div>

            <a href="tel:913264260" style={{ background: 'rgba(0,200,117,0.07)', border: '1px solid rgba(0,200,117,0.2)', borderRadius: '12px', padding: '22px', display: 'block', textAlign: 'center' }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>📞</div>
              <div style={{ color: 'var(--blanc)', fontFamily: 'Syne, sans-serif', fontWeight: '700', fontSize: '0.88rem', marginBottom: '6px' }}>¿Prefieres llamar?</div>
              <div style={{ color: 'var(--accent)', fontFamily: 'Syne, sans-serif', fontWeight: '800', fontSize: '1.2rem' }}>91 326 42 60</div>
              <div style={{ color: 'var(--texte)', fontSize: '0.75rem', marginTop: '4px' }}>Lun–Vie: 09:00 – 20:00h</div>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
