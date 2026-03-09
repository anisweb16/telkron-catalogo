export default function Empresa() {
  return (
    <div className="page">

      {/* HEADER */}
      <div style={{ background: 'var(--gris-fonce)', borderBottom: '1px solid rgba(255,255,255,0.06)', padding: '60px 0' }}>
        <div className="container">
          <div className="section-label">Quiénes somos</div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: '800', fontSize: 'clamp(2rem, 5vw, 3.5rem)', letterSpacing: '-2px', maxWidth: '700px' }}>
            Más de 40 años distribuyendo<br />
            <span style={{ color: 'var(--accent)' }}>componentes electrónicos</span>
          </h1>
        </div>
      </div>

      <div className="container" style={{ padding: '60px 24px' }}>

        {/* HISTORIA */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'start', marginBottom: '60px' }}>
          <div>
            <div className="section-label">Historia</div>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: '800', fontSize: '1.8rem', letterSpacing: '-1px', marginBottom: '20px' }}>
              Desde 1983 en Madrid
            </h2>
            <p style={{ color: 'var(--texte)', lineHeight: '1.8', marginBottom: '16px', fontSize: '0.95rem' }}>
              Constituida en 1983 e inscrita en el Registro Mercantil de Madrid (Tomo 29, Sección 3ª, Folio 73, 
              Hoja nº 60704), TELKRON S.A. lleva más de cuatro décadas siendo una referencia en la distribución 
              de componentes electrónicos en España y a nivel internacional.
            </p>
            <p style={{ color: 'var(--texte)', lineHeight: '1.8', fontSize: '0.95rem' }}>
              Su objeto social es la comercialización de toda clase de componentes electrónicos, informáticos 
              y equipos electrónicos de medida. Con una estructura comercial compuesta por una división 
              especializada en electrónica y otra en informática, almacenes y oficinas en Madrid.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { num: '1983', label: 'Año de fundación' },
              { num: '50.000+', label: 'Referencias en catálogo' },
              { num: 'ISO 9001', label: 'Certificado AENOR Nº ER-1228/1999' },
              { num: 'A28847614', label: 'CIF' },
            ].map((s, i) => (
              <div key={i} style={{
                background: 'var(--gris-fonce)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '10px',
                padding: '20px 24px',
                display: 'flex', alignItems: 'center', gap: '20px',
              }}>
                <div style={{ color: 'var(--accent)', fontFamily: 'Syne, sans-serif', fontWeight: '800', fontSize: '1.3rem', minWidth: '120px' }}>{s.num}</div>
                <div style={{ color: 'var(--texte)', fontSize: '0.88rem' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="divider" style={{ marginBottom: '60px' }} />

        {/* SERVICIO */}
        <div style={{ marginBottom: '60px' }}>
          <div className="section-label">Nuestro servicio</div>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: '800', fontSize: '1.8rem', letterSpacing: '-1px', marginBottom: '32px' }}>
            Gestión personalizada y ágil
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {[
              {
                title: 'Asesoramiento técnico',
                desc: 'El Departamento Comercial ofrece respuesta ágil a consultas y solicitudes, con las mejores soluciones y la información técnica necesaria.',
              },
              {
                title: 'Componentes obsoletos',
                desc: 'Especializados en la búsqueda de componentes obsoletos y de difícil localización, con plazos largos de suministro.',
              },
              {
                title: 'Solución en 24 horas',
                desc: 'Nos comprometemos a dar solución a cualquier problema de suministro en menos de 24 horas. Consúltenos sin compromiso.',
              },
              {
                title: 'Garantía del fabricante',
                desc: 'La garantía de todos los artículos queda igualada a la de los fabricantes, para una reposición o reparación inmediata.',
              },
            ].map((s, i) => (
              <div key={i} style={{
                background: 'var(--gris-fonce)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '12px',
                padding: '28px',
              }}>
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1rem', fontWeight: '700', color: 'var(--accent)', marginBottom: '12px' }}>
                  {s.title}
                </h3>
                <p style={{ color: 'var(--texte)', fontSize: '0.87rem', lineHeight: '1.7' }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="divider" style={{ marginBottom: '60px' }} />

        {/* CALIDAD */}
        <div style={{
          background: 'rgba(0,229,255,0.05)',
          border: '1px solid rgba(0,229,255,0.15)',
          borderRadius: '16px',
          padding: '40px',
        }}>
          <div className="section-label">Política de calidad</div>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: '800', fontSize: '1.5rem', letterSpacing: '-0.5px', marginBottom: '16px' }}>
            Sistema de Gestión de Calidad ISO 9001:2008
          </h2>
          <p style={{ color: 'var(--texte)', lineHeight: '1.8', fontSize: '0.95rem', maxWidth: '700px' }}>
            Para que una empresa como Telkron sea capaz de prestar el servicio que solicitan los mercados 
            nacionales e internacionales, es necesario que la idea de calidad esté presente en todas las 
            actividades y decisiones de la organización. Por ello, trabajamos bajo un Sistema de Gestión de 
            la Calidad conforme a las exigencias de la Norma UNE-EN ISO 9001:2008, documentado y verificado 
            regularmente bajo número de registro <strong style={{ color: 'var(--accent)' }}>ER-1228/1999</strong> por 
            la Asociación Española de Normalización y Certificación (AENOR).
          </p>
        </div>

      </div>
    </div>
  )
}
