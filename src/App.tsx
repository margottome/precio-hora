import { useState } from 'react'
import './App.css'

function App() {
  // Estado para los inputs
  const [expenses, setExpenses] = useState<number | string>(1500)
  const [profit, setProfit] = useState<number | string>(2000)
  const [days, setDays] = useState<number | string>(20)
  const [hoursPerDay, setHoursPerDay] = useState<number | string>(6)
  const [taxMargin, setTaxMargin] = useState<number | string>(20)
  const [projectHours, setProjectHours] = useState<number | string>(10)

  // Variables numéricas para cálculos
  const numExpenses = Number(expenses) || 0
  const numProfit = Number(profit) || 0
  const numDays = Number(days) || 0
  const numHoursPerDay = Number(hoursPerDay) || 0
  const numTaxMargin = Number(taxMargin) || 0
  const numProjectHours = Number(projectHours) || 0

  // Lógica de Negocio
  const totalNeeded = numExpenses + numProfit
  const monthlyHours = numDays * numHoursPerDay
  
  // Tarifa Hora = (Ingresos Necesarios / Horas Facturables) * (1 + Margen Impuestos/100)
  const hourlyRate = monthlyHours > 0 
    ? (totalNeeded / monthlyHours) * (1 + numTaxMargin / 100)
    : 0

  const dailyRate = hourlyRate * 8
  const projectPrice = hourlyRate * numProjectHours

  // Formateador de moneda EUR
  const formatEUR = (value: number) => 
    new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(value)

  // Texto para el "Presupuesto Rápido"
  const quickQuote = `--- PRESUPUESTO RÁPIDO ---
Servicio Profesional: Consultoría/Desarrollo
Tiempo Estimado: ${numProjectHours} horas
Tarifa por Hora: ${formatEUR(hourlyRate)}
--------------------------
TOTAL ESTIMADO: ${formatEUR(projectPrice)}
(Incluye margen de impuestos del ${numTaxMargin}%)
--------------------------
Generado con Calculadora de Precio/Hora`

  const handleCopy = () => {
    navigator.clipboard.writeText(quickQuote)
      .then(() => alert('¡Presupuesto copiado al portapapeles! 🚀'))
      .catch(err => console.error('Error al copiar:', err))
  }

  return (
    <div className="app-container">
      <header className="header">
        <h1>Calculadora de Precio/Hora</h1>
        <p>Define tu valor profesional con precisión estratégica</p>
      </header>

      <main className="calculator-wrapper">
        <section className="form-section">
          <div className="input-group">
            <label>Gastos Mensuales (€)</label>
            <div className="input-wrapper">
              <span className="input-icon">💰</span>
              <input 
                type="number" 
                value={expenses}
                onChange={(e) => setExpenses(e.target.value)}
                placeholder="Gastos fijos y variables" 
              />
            </div>
          </div>

          <div className="input-group">
            <label>Ganancia neta deseada (€)</label>
            <div className="input-wrapper">
              <span className="input-icon">📈</span>
              <input 
                type="number" 
                value={profit}
                onChange={(e) => setProfit(e.target.value)}
                placeholder="Lo que quieres ahorrar/invertir" 
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="input-group">
              <label>Días laborales / mes</label>
              <div className="input-wrapper">
                <span className="input-icon">🗓️</span>
                <input 
                  type="number" 
                  value={days}
                  onChange={(e) => setDays(e.target.value)}
                  placeholder="Ej: 20" 
                />
              </div>
            </div>
            <div className="input-group">
              <label>Horas reales / día</label>
              <div className="input-wrapper">
                <span className="input-icon">⏱️</span>
                <input 
                  type="number" 
                  value={hoursPerDay}
                  onChange={(e) => setHoursPerDay(e.target.value)}
                  placeholder="Ej: 6" 
                />
              </div>
            </div>
          </div>

          <div className="input-group">
            <label>Margen para impuestos (%)</label>
            <div className="input-wrapper">
              <span className="input-icon">🏦</span>
              <input 
                type="number" 
                value={taxMargin}
                onChange={(e) => setTaxMargin(e.target.value)}
                placeholder="IVA, IRPF, autónomos..." 
              />
            </div>
          </div>

          <div className="input-group">
            <label>Horas estimadas del proyecto</label>
            <div className="input-wrapper">
              <span className="input-icon">📂</span>
              <input 
                type="number" 
                value={projectHours}
                onChange={(e) => setProjectHours(e.target.value)}
                placeholder="Para el presupuesto rápido" 
              />
            </div>
          </div>
        </section>

        <section className="result-section">
          <h2 className="result-title">Tu Tarifa Sugerida</h2>
          <div className="result-value">
            <span className="result-currency">€</span>
            {hourlyRate.toFixed(2)}
          </div>

          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-label">Tarifa Diaria (8h)</span>
              <span className="stat-value">{formatEUR(dailyRate)}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Presupuesto Proyecto</span>
              <span className="stat-value">{formatEUR(projectPrice)}</span>
            </div>
          </div>

          <div className="input-group" style={{ marginTop: '2rem', width: '100%' }}>
            <label style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', textTransform: 'uppercase' }}>
              Presupuesto Rápido
            </label>
            <textarea 
              value={quickQuote}
              readOnly
              style={{
                width: '100%',
                background: 'rgba(0,0,0,0.3)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '16px',
                padding: '1.2rem',
                color: '#a5b4fc',
                fontFamily: 'monospace',
                fontSize: '0.9rem',
                lineHeight: '1.4',
                resize: 'none',
                marginTop: '0.5rem',
                boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.2)'
              }}
              rows={8}
            />
          </div>

          <button 
            onClick={handleCopy}
            style={{
              marginTop: '1.5rem',
              padding: '1.2rem',
              borderRadius: '16px',
              border: 'none',
              background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
              color: 'white',
              fontWeight: 700,
              fontSize: '1rem',
              cursor: 'pointer',
              width: '100%',
              boxShadow: '0 10px 20px -5px rgba(99, 102, 241, 0.4)',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'scale(1.02)'
              e.currentTarget.style.boxShadow = '0 15px 25px -5px rgba(99, 102, 241, 0.5)'
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'scale(1)'
              e.currentTarget.style.boxShadow = '0 10px 20px -5px rgba(99, 102, 241, 0.4)'
            }}
          >
            Copiar Presupuesto 📋
          </button>
        </section>
      </main>
    </div>
  )
}

export default App
