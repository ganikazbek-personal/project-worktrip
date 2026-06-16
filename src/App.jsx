import { useState } from 'react'
import SearchStep from './components/SearchStep'
import FormStep from './components/FormStep'
import SuccessStep from './components/SuccessStep'

export default function App() {
  const [step, setStep] = useState(1)
  const [tripData, setTripData] = useState(null)

  const handleSearchComplete = (data) => {
    setTripData(data)
    setStep(2)
  }

  const handleFormComplete = (employeeData) => {
    setTripData((prev) => ({ ...prev, ...employeeData }))
    setStep(3)
  }

  const handleReset = () => {
    setTripData(null)
    setStep(1)
  }

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #1565c0 0%, #1976d2 40%, #42a5f5 100%)' }}>
      <header className="py-4 px-6">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center shadow">
            <span style={{ color: '#1976d2', fontWeight: 700, fontSize: 18 }}>✈</span>
          </div>
          <span className="text-white font-bold text-xl tracking-wide">КомандировкаPro</span>
          <div className="ml-auto flex items-center gap-2">
            {['Маршрут', 'Данные', 'Готово'].map((label, i) => {
              const s = i + 1
              return (
                <div key={s} className="flex items-center gap-1">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all"
                    style={{
                      background: step === s ? '#fff' : step > s ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.15)',
                      color: step === s ? '#1976d2' : '#fff',
                    }}
                  >
                    {step > s ? '✓' : s}
                  </div>
                  <span className="text-white text-xs opacity-80 hidden sm:block">{label}</span>
                  {s < 3 && <div className="w-6 h-px bg-white opacity-30 hidden sm:block" />}
                </div>
              )
            })}
          </div>
        </div>
      </header>

      <main className="pb-12 px-4">
        {step === 1 && <SearchStep onComplete={handleSearchComplete} />}
        {step === 2 && <FormStep tripData={tripData} onComplete={handleFormComplete} onBack={() => setStep(1)} />}
        {step === 3 && <SuccessStep tripData={tripData} onReset={handleReset} />}
      </main>
    </div>
  )
}
