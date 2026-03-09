import { useState } from 'react'

function useField(rules = {}) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')
  const [touched, setTouched] = useState(false)

  const validate = (val = value) => {
    if (rules.required && !val.trim()) { setError('Este campo es obligatorio'); return false }
    if (rules.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) { setError('Introduce un email válido'); return false }
    if (rules.phone && val && !/^[\d\s\+\-\(\)]{9,}$/.test(val)) { setError('Teléfono no válido'); return false }
    if (rules.minLength && val.length < rules.minLength) { setError(`Mínimo ${rules.minLength} caracteres`); return false }
    setError(''); return true
  }

  const onChange = (e) => {
    setValue(e.target.value)
    if (touched) validate(e.target.value)
  }

  const onBlur = () => { setTouched(true); validate() }

  const getClass = () => {
    if (!touched) return 'form-control'
    if (error) return 'form-control error'
    if (value.trim()) return 'form-control success'
    return 'form-control'
  }

  return { value, error, onChange, onBlur, validate, getClass }
}

function Field({ label, field, type = 'text', placeholder, as }) {
  return (
    <div className="form-group">
      <label className="form-label">{label}</label>
      {as === 'textarea'
        ? <textarea className={field.getClass()} placeholder={placeholder} value={field.value} onChange={field.onChange} onBlur={field.onBlur} />
        : <input className={field.getClass()} type={type} placeholder={placeholder} value={field.value} onChange={field.onChange} onBlur={field.onBlur} />
      }
      <div className="field-error">{field.error}</div>
    </div>
  )
}

export default function Contacto() {
  const nombre = useField({ required: true })
  const empresa = useField({})
  const email = useField({ required: true, email: true })
  const telefono = useField({ phone: true })
  const asunto = useField({ required: true })
  const mensaje = useField({ required: true, minLength: 20 })
  const [enviado, setEnviado] = useState(false)

  const handleSubmit = () => {
    const campos = [nombre, email, asunto, mensaje]
    if (telefono.value) campos.push(telefono)
    const valido = campos.map(c => c.validate()).every(Boolean)
    if (valido) setEnviado(true)
  }

  if (enviado) return (
    <div className="page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center', maxWidth: '480px', padding: '40px' }}>
        <div style={{ width: '80px', height: '80px', background: 'rgba(0,200,117,0.1)', border: '2px solid var(--accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', margin: '0 auto 24px' }}>✅</div>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: '800', fontSize: '1.8rem', marginBottom: '12px' }}>Mensaje enviado</h2>
        <p style={{ color: 'var(--texte)', lineHeight: '1.7', marginBottom: '28px' }}>
          Gracias por contactar con TELKRON. Te responderemos en menos de 24 horas en el email indicado.
        </p>
        <a href="/" className="btn-primary">Volver al inicio</a>
      </div>
    </div>
  )

  return (
    <div className="page">
      <div style={{ background: 'var(--gris-fonce)', borderBottom: '1px solid var(--bordure)', padding: '60px 0' }}>
        <div className="container">
          <div className="section-label">Contacto</div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: '800', fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-1.5px' }}>
            Estamos aquí para <span style={{ color: 'var(--accent)' }}>ayudarte</span>
          </h1>
        </div>
      </div>

      <div className="container" style={{ padding: '60px 28px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '56px', alignItems: 'start' }}>

          {/* FORM */}
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <Field label="Nombre *" field={nombre} placeholder="Tu nombre completo" />
              <Field label="Empresa" field={empresa} placeholder="Nombre de tu empresa" />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <Field label="Email *" field={email} type="email" placeholder="correo@empresa.com" />
              <Field label="Teléfono" field={telefono} type="tel" placeholder="600 000 000" />
            </div>
            <Field label="Asunto *" field={asunto} placeholder="¿En qué podemos ayudarte?" />
            <Field label="Mensaje * (mín. 20 caracteres)" field={mensaje} placeholder="Describe tu consulta con detalle..." as="textarea" />

            <button className="btn-primary" onClick={handleSubmit} style={{ width: '100%', textAlign: 'center', marginTop: '8px', padding: '16px' }}>
              Enviar mensaje →
            </button>
          </div>

          {/* INFO */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { icon: '📍', title: 'Dirección', content: 'Avda. Donostiarra, 13\n28027 Madrid' },
              { icon: '📞', title: 'Teléfono', content: '91 326 42 60', link: 'tel:913264260' },
              { icon: '🕐', title: 'Horario de atención', content: 'Lunes a Viernes\n09:00 – 20:00h' },
            ].map((c, i) => (
              <div key={i} style={{ background: 'var(--gris-fonce)', border: '1px solid var(--bordure)', borderRadius: '12px', padding: '22px', display: 'flex', gap: '14px' }}>
                <div style={{ fontSize: '1.6rem' }}>{c.icon}</div>
                <div>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: '700', marginBottom: '5px', fontSize: '0.88rem' }}>{c.title}</div>
                  {c.link
                    ? <a href={c.link} style={{ color: 'var(--accent)', fontFamily: 'Syne, sans-serif', fontWeight: '800', fontSize: '1.1rem' }}>{c.content}</a>
                    : <div style={{ color: 'var(--texte)', fontSize: '0.86rem', whiteSpace: 'pre-line', lineHeight: '1.7' }}>{c.content}</div>
                  }
                </div>
              </div>
            ))}

            <a href="https://maps.google.com/?q=Avda.+Donostiarra+13+Madrid" target="_blank" rel="noreferrer"
              style={{ background: 'var(--gris-fonce)', border: '1px solid var(--bordure)', borderRadius: '12px', padding: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: 'var(--accent)', fontSize: '0.85rem', fontWeight: '600', transition: 'border-color 0.2s' }}>
              🗺️ Ver en Google Maps →
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
