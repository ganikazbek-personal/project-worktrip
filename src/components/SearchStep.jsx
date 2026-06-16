import { useState } from 'react'

const TRANSPORT_TYPES = [
  { id: 'plane', label: 'Авиа', icon: '✈️' },
  { id: 'train', label: 'Ж/Д', icon: '🚂' },
  { id: 'bus', label: 'Автобус', icon: '🚌' },
  { id: 'car', label: 'Автомобиль', icon: '🚗' },
]

const CITIES = [
  'Москва', 'Санкт-Петербург', 'Новосибирск', 'Екатеринбург', 'Казань',
  'Нижний Новгород', 'Челябинск', 'Самара', 'Уфа', 'Ростов-на-Дону',
  'Краснодар', 'Воронеж', 'Пермь', 'Волгоград', 'Красноярск',
  'Саратов', 'Тюмень', 'Тольятти', 'Ижевск', 'Барнаул',
  'Ульяновск', 'Владивосток', 'Хабаровск', 'Иркутск', 'Ярославль',
  'Махачкала', 'Томск', 'Оренбург', 'Кемерово', 'Новокузнецк',
  'Рязань', 'Астрахань', 'Набережные Челны', 'Пенза', 'Липецк',
  'Тула', 'Киров', 'Чебоксары', 'Калининград', 'Курск',
]

export default function SearchStep({ onComplete }) {
  const [transport, setTransport] = useState('plane')
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [fromSuggestions, setFromSuggestions] = useState([])
  const [toSuggestions, setToSuggestions] = useState([])
  const [errors, setErrors] = useState({})

  const getSuggestions = (value) =>
    value.length >= 1
      ? CITIES.filter((c) => c.toLowerCase().startsWith(value.toLowerCase())).slice(0, 6)
      : []

  const handleFromChange = (e) => {
    setFrom(e.target.value)
    setFromSuggestions(getSuggestions(e.target.value))
    setErrors((p) => ({ ...p, from: '' }))
  }

  const handleToChange = (e) => {
    setTo(e.target.value)
    setToSuggestions(getSuggestions(e.target.value))
    setErrors((p) => ({ ...p, to: '' }))
  }

  const handleSwap = () => {
    setFrom(to)
    setTo(from)
  }

  const validate = () => {
    const e = {}
    if (!from.trim()) e.from = 'Укажите город отправления'
    if (!to.trim()) e.to = 'Укажите город назначения'
    if (from.trim() && to.trim() && from.trim() === to.trim()) e.to = 'Города должны отличаться'
    if (!dateFrom) e.dateFrom = 'Укажите дату отъезда'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    onComplete({ transport, from, to, dateFrom, dateTo })
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <div className="max-w-3xl mx-auto pt-8">
      <div className="text-center mb-8">
        <h1 className="text-white font-bold text-4xl mb-2" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
          Оформление командировки
        </h1>
        <p className="text-blue-100 text-lg opacity-90">
          Выберите маршрут и дату поездки
        </p>
      </div>

      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Transport tabs */}
        <div className="flex border-b border-gray-100">
          {TRANSPORT_TYPES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTransport(t.id)}
              className="flex-1 flex flex-col items-center gap-1 py-4 text-sm font-medium transition-all relative"
              style={{
                color: transport === t.id ? '#1976d2' : '#6b7280',
                background: transport === t.id ? '#f0f7ff' : 'transparent',
                borderBottom: transport === t.id ? '3px solid #1976d2' : '3px solid transparent',
              }}
            >
              <span className="text-2xl">{t.icon}</span>
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-8">
          {/* From / Swap / To */}
          <div className="flex flex-col sm:flex-row gap-3 mb-5 items-start">
            <div className="flex-1 relative">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1 ml-1">
                Откуда
              </label>
              <input
                type="text"
                value={from}
                onChange={handleFromChange}
                onBlur={() => setTimeout(() => setFromSuggestions([]), 200)}
                placeholder="Город отправления"
                autoComplete="off"
                className="w-full px-4 py-3 rounded-xl border-2 text-gray-800 text-base outline-none transition-all"
                style={{
                  borderColor: errors.from ? '#ef4444' : from ? '#1976d2' : '#e5e7eb',
                  background: '#f9fafb',
                }}
              />
              {errors.from && <p className="text-red-500 text-xs mt-1 ml-1">{errors.from}</p>}
              {fromSuggestions.length > 0 && (
                <div className="absolute z-10 left-0 right-0 top-full mt-1 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                  {fromSuggestions.map((city) => (
                    <button
                      key={city}
                      type="button"
                      className="w-full text-left px-4 py-2.5 hover:bg-blue-50 text-gray-700 text-sm transition-colors"
                      onMouseDown={() => { setFrom(city); setFromSuggestions([]) }}
                    >
                      📍 {city}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex sm:mt-7 justify-center">
              <button
                type="button"
                onClick={handleSwap}
                className="w-10 h-10 rounded-full flex items-center justify-center text-lg transition-all hover:scale-110"
                style={{ background: '#e3f2fd', color: '#1976d2' }}
                title="Поменять местами"
              >
                ⇄
              </button>
            </div>

            <div className="flex-1 relative">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1 ml-1">
                Куда
              </label>
              <input
                type="text"
                value={to}
                onChange={handleToChange}
                onBlur={() => setTimeout(() => setToSuggestions([]), 200)}
                placeholder="Город назначения"
                autoComplete="off"
                className="w-full px-4 py-3 rounded-xl border-2 text-gray-800 text-base outline-none transition-all"
                style={{
                  borderColor: errors.to ? '#ef4444' : to ? '#1976d2' : '#e5e7eb',
                  background: '#f9fafb',
                }}
              />
              {errors.to && <p className="text-red-500 text-xs mt-1 ml-1">{errors.to}</p>}
              {toSuggestions.length > 0 && (
                <div className="absolute z-10 left-0 right-0 top-full mt-1 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                  {toSuggestions.map((city) => (
                    <button
                      key={city}
                      type="button"
                      className="w-full text-left px-4 py-2.5 hover:bg-blue-50 text-gray-700 text-sm transition-colors"
                      onMouseDown={() => { setTo(city); setToSuggestions([]) }}
                    >
                      📍 {city}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Dates */}
          <div className="flex flex-col sm:flex-row gap-3 mb-7">
            <div className="flex-1">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1 ml-1">
                Дата отъезда
              </label>
              <input
                type="date"
                value={dateFrom}
                min={today}
                onChange={(e) => { setDateFrom(e.target.value); setErrors((p) => ({ ...p, dateFrom: '' })) }}
                className="w-full px-4 py-3 rounded-xl border-2 text-gray-800 text-base outline-none transition-all"
                style={{
                  borderColor: errors.dateFrom ? '#ef4444' : dateFrom ? '#1976d2' : '#e5e7eb',
                  background: '#f9fafb',
                }}
              />
              {errors.dateFrom && <p className="text-red-500 text-xs mt-1 ml-1">{errors.dateFrom}</p>}
            </div>
            <div className="flex-1">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1 ml-1">
                Дата возвращения <span className="text-gray-400 font-normal">(необязательно)</span>
              </label>
              <input
                type="date"
                value={dateTo}
                min={dateFrom || today}
                onChange={(e) => setDateTo(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 text-gray-800 text-base outline-none transition-all"
                style={{
                  borderColor: dateTo ? '#1976d2' : '#e5e7eb',
                  background: '#f9fafb',
                }}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-2xl text-white font-bold text-lg transition-all hover:opacity-90 active:scale-[0.99] shadow-lg"
            style={{ background: 'linear-gradient(135deg, #1976d2, #42a5f5)' }}
          >
            Оформить командировку →
          </button>
        </form>
      </div>
    </div>
  )
}
