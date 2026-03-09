import { useState } from 'react'

const normas = [
  'Cumplimente este formulario sin omitir ningún dato y espere el nº de devolución por parte de nuestro servicio técnico antes de mandarnos el material.',
  'Incluya todos los accesorios recibidos con el material en el momento de la compra, tales como drivers, manuales, cables, etc.',
  'Empaquete el material lo mejor posible para evitar roturas y deformaciones durante el transporte. El nº de devolución deberá ir claramente indicado en el exterior del paquete.',
  'No se admitirán aquellas piezas que presenten signos de manipulación interior, uso indebido o maltrato: rotura, deformaciones, marcas, componentes quemados, deterioro o pérdida de etiquetas originales del fabricante o de número de serie. Solo se admitirán piezas con defectos de fabricación.',
  'Tampoco se admitirán aquellas piezas que se encuentren fuera del período de garantía o que no estén en la relación de artículos del presente formulario.',
  'No nos hacemos responsables de la pérdida de información que pueda producirse por el mal funcionamiento de los productos, ni de materiales añadidos en la configuración de los equipos del cliente.',
]

export default function RMA() {
  const [aceptado, setAceptado] = useState(false)
  const [enviado, setEnviado] = useState(false)
  const [articulos, setArticulos] = useState([{ articulo: '', serie: '', fecha: '', defecto: '' }])

  const addArticulo = () => setArticulos([...articulos, { articulo: '', serie: '', fecha: '', defecto: '' }])
  const updateArticulo = (i, field, value) => {
    const n = [...articulos]
    n[i][field] = value
    setArticulos(n)
  }

  if (enviado) return (
    <div className="page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center', maxWidth: '500px', padding: '40px' }}>
        <div style={{ fontSize: '4rem', marginBottom: '24px' }}>📦</div>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: '800', fontSize: '2rem', marginBottom: '16px' }}>RMA solicitado</h2>
        <p style={{ color: 'var(--texte)', marginBottom: '32px', lineHeight: '1.7' }}>
          Hemos recibido tu solicitud. Recibirás el número de devolución por email en las próximas horas. 
          No envíes el material hasta recibir confirmación.
        </p>
      </div>
    </div>
  )

  return (
    <div className="page">

      {/* HEADER */}
      <div style={{ background: 'var(--gris-fonce)', borderBottom: '1px solid rgba(255,255,255,0.06)', padding: '60px 0' }}>
        <div className="container">
          <div className="section-label">Garantía y devoluciones</div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: '800', fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-1.5px' }}>
            Solicitud de devolución<br />
            <span style={{ color: 'var(--accent)' }}>de material (RMA)</span>
          </h1>
        </div>
      </div>

      <div className="container" style={{ padding: '60px 24px' }}>

        {/* NORMAS */}
        <div style={{ marginBottom: '48px' }}>
          <div style={{
            background: 'rgba(255,51,102,0.05)',
            border: '1px solid rgba(255,51,102,0.2)',
            borderRadius: '12px',
            padding: '28px',
            marginBottom: '28px',
          }}>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: '800', color: 'var(--rouge)', fontSize: '1rem', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '20px' }}>
              ⚠️ Todo el material que no cumpla las siguientes normas será devuelto sin previo aviso
            </h2>
            <ol style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {normas.map((n, i) => (
                <li key={i} style={{ color: 'var(--texte)', fontSize: '0.88rem', lineHeight: '1.7' }}>{n}</li>
              ))}
            </ol>
          </div>

          {/* ACEPTAR */}
          <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', userSelect: 'none' }}>
            <input
              type="checkbox"
              checked={aceptado}
              onChange={e => setAceptado(e.target.checked)}
              style={{ width: '18px', height: '18px', accentColor: 'var(--accent)', cursor: 'pointer' }}
            />
            <span style={{ color: 'var(--blanc)', fontSize: '0.9rem' }}>
              He leído los términos y acepto las condiciones de devolución
            </span>
          </label>
        </div>

        {/* FORMULARIO */}
        <div style={{ opacity: aceptado ? 1 : 0.4, pointerEvents: aceptado ? 'all' : 'none', transition: 'opacity 0.3s' }}>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: '700', fontSize: '1.3rem', marginBottom: '28px' }}>
            Datos del cliente
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '40px' }}>
            {[
              { label: 'Nombre del cliente *', placeholder: 'Nombre completo', type: 'text' },
              { label: 'Fecha', placeholder: 'DD/MM/AAAA', type: 'date' },
              { label: 'Persona de contacto', placeholder: 'Nombre', type: 'text' },
              { label: 'Email *', placeholder: 'correo@empresa.com', type: 'email' },
              { label: 'Dirección', placeholder: 'Calle, número, ciudad', type: 'text' },
              { label: 'Código Postal', placeholder: '28000', type: 'text' },
            ].map((f, i) => (
              <div key={i} className="form-group">
                <label className="form-label">{f.label}</label>
                <input className="form-control" type={f.type} placeholder={f.placeholder} />
              </div>
            ))}
          </div>

          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: '700', fontSize: '1.3rem', marginBottom: '20px' }}>
            Artículos a devolver
          </h2>

          {/* TABLA */}
          <div style={{ overflowX: 'auto', marginBottom: '20px' }}>
            <div style={{ minWidth: '700px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 2fr', gap: '10px', marginBottom: '10px', padding: '0 4px' }}>
                {['Artículo', 'Nº de Serie', 'Fecha de Compra', 'Descripción del defecto'].map((h, i) => (
                  <div key={i} style={{ fontSize: '0.75rem', color: 'var(--texte)', textTransform: 'uppercase', letterSpacing: '1px' }}>{h}</div>
                ))}
              </div>

              {articulos.map((a, i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 2fr', gap: '10px', marginBottom: '10px' }}>
                  <input className="form-control" style={{ padding: '10px 14px', fontSize: '0.85rem' }} placeholder="Código / artículo"
                    value={a.articulo} onChange={e => updateArticulo(i, 'articulo', e.target.value)} />
                  <input className="form-control" style={{ padding: '10px 14px', fontSize: '0.85rem' }} placeholder="SN-XXXXX"
                    value={a.serie} onChange={e => updateArticulo(i, 'serie', e.target.value)} />
                  <input className="form-control" style={{ padding: '10px 14px', fontSize: '0.85rem' }} type="date"
                    value={a.fecha} onChange={e => updateArticulo(i, 'fecha', e.target.value)} />
                  <input className="form-control" style={{ padding: '10px 14px', fontSize: '0.85rem' }} placeholder="Describe el defecto"
                    value={a.defecto} onChange={e => updateArticulo(i, 'defecto', e.target.value)} />
                </div>
              ))}
            </div>
          </div>

          <button className="btn-outline" onClick={addArticulo} style={{ marginBottom: '32px', fontSize: '0.85rem', padding: '10px 20px' }}>
            + Añadir artículo
          </button>

          <br />
          <button className="btn-primary" onClick={() => setEnviado(true)} style={{ marginTop: '8px' }}>
            Enviar solicitud RMA →
          </button>
        </div>
      </div>
    </div>
  )
}
