import { useState } from 'react'
import { format } from 'date-fns'
import { ru } from 'date-fns/locale'

const ACCOUNTANT_EMAIL = 'hello@company.com'

const TRANSPORT_LABELS = {
  plane: '✈️ Авиа',
  train: '🚂 Ж/Д',
  bus: '🚌 Автобус',
  car: '🚗 Автомобиль',
}

const formatDate = (dateStr) => {
  if (!dateStr) return '—'
  try {
    return format(new Date(dateStr), 'd MMMM yyyy', { locale: ru })
  } catch {
    return dateStr
  }
}

export default function FormStep({ tripData, onComplete, onBack }) {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    position: '',
    department: '',
    purpose: '',
    organization: '',
    budget: '',
    needAccommodation: 'no',
    comments: '',
  })
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)

  const set = (field) => (e) => {
    setForm((p) => ({ ...p, [field]: e.target.value }))
    setErrors((p) => ({ ...p, [field]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.fullName.trim()) e.fullName = 'Введите ФИО'
    if (!form.email.trim()) e.email = 'Введите email'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Некорректный email'
    if (!form.position.trim()) e.position = 'Введите должность'
    if (!form.department.trim()) e.department = 'Введите отдел'
    if (!form.purpose.trim()) e.purpose = 'Укажите цель командировки'
    if (!form.organization.trim()) e.organization = 'Укажите организацию / место назначения'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    setSending(true)

    const transport = TRANSPORT_LABELS[tripData.transport] || tripData.transport
    const dateTo = tripData.dateTo ? formatDate(tripData.dateTo) : 'Не указана'
    const budget = form.budget ? `${Number(form.budget).toLocaleString('ru')} ₸` : 'Не указан'
    const accommodation = form.needAccommodation === 'yes' ? 'Да' : 'Нет'

    const subject = `Заявка на командировку: ${tripData.from} → ${tripData.to} (${formatDate(tripData.dateFrom)})`

    const body = [
      '=== ЗАЯВКА НА КОМАНДИРОВКУ ===',
      '',
      '--- МАРШРУТ ---',
      `Транспорт:        ${transport}`,
      `Откуда:           ${tripData.from}`,
      `Куда:             ${tripData.to}`,
      `Дата отъезда:     ${formatDate(tripData.dateFrom)}`,
      `Дата возвращения: ${dateTo}`,
      '',
      '--- СОТРУДНИК ---',
      `ФИО:              ${form.fullName}`,
      `Email:            ${form.email}`,
      `Должность:        ${form.position}`,
      `Отдел:            ${form.department}`,
      '',
      '--- КОМАНДИРОВКА ---',
      `Цель:             ${form.purpose}`,
      `Организация:      ${form.organization}`,
      `Бюджет:           ${budget}`,
      `Нужно жильё:      ${accommodation}`,
      `Комментарий:      ${form.comments || 'Нет'}`,
    ].join('\n')

    const mailto = `mailto:${ACCOUNTANT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailto

    setTimeout(() => {
      setSending(false)
      onComplete(form)
    }, 800)
  }

  const inputClass = (field) =>
    `w-full px-4 py-3 rounded-xl border-2 text-gray-800 text-base outline-none transition-all bg-gray-50 focus:bg-white`

  const inputStyle = (field) => ({
    borderColor: errors[field] ? '#ef4444' : form[field] ? '#1976d2' : '#e5e7eb',
  })

  return (
    <div className="max-w-3xl mx-auto pt-8">
      <div className="text-center mb-6">
        <h1 className="text-white font-bold text-3xl mb-1" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
          Данные для заявки
        </h1>
        <p className="text-blue-100 opacity-90">Заполните информацию о сотруднике и командировке</p>
      </div>

      {/* Trip summary card */}
      <div className="bg-white bg-opacity-20 backdrop-blur rounded-2xl p-4 mb-5 flex flex-wrap gap-4 items-center"
        style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)' }}>
        <div className="text-white text-sm flex items-center gap-2">
          <span className="opacity-70">Транспорт:</span>
          <strong>{TRANSPORT_LABELS[tripData.transport]}</strong>
        </div>
        <div className="text-white text-sm flex items-center gap-2">
          <span className="opacity-70">Маршрут:</span>
          <strong>{tripData.from} → {tripData.to}</strong>
        </div>
        <div className="text-white text-sm flex items-center gap-2">
          <span className="opacity-70">Отъезд:</span>
          <strong>{formatDate(tripData.dateFrom)}</strong>
        </div>
        {tripData.dateTo && (
          <div className="text-white text-sm flex items-center gap-2">
            <span className="opacity-70">Возврат:</span>
            <strong>{formatDate(tripData.dateTo)}</strong>
          </div>
        )}
        <button
          type="button"
          onClick={onBack}
          className="ml-auto text-white text-xs underline opacity-70 hover:opacity-100 transition-opacity"
        >
          Изменить
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
        <form onSubmit={handleSubmit} className="p-6 sm:p-8">
          {/* Section: Сотрудник */}
          <div className="mb-7">
            <h2 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-4">Информация о сотруднике</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-semibold text-gray-600 mb-1">
                  ФИО <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Иванов Иван Иванович"
                  value={form.fullName}
                  onChange={set('fullName')}
                  className={inputClass('fullName')}
                  style={inputStyle('fullName')}
                />
                {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-1">
                  Email <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  placeholder="ivanov@company.ru"
                  value={form.email}
                  onChange={set('email')}
                  className={inputClass('email')}
                  style={inputStyle('email')}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-1">
                  Должность <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Менеджер по продажам"
                  value={form.position}
                  onChange={set('position')}
                  className={inputClass('position')}
                  style={inputStyle('position')}
                />
                {errors.position && <p className="text-red-500 text-xs mt-1">{errors.position}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-semibold text-gray-600 mb-1">
                  Отдел / Подразделение <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Отдел продаж"
                  value={form.department}
                  onChange={set('department')}
                  className={inputClass('department')}
                  style={inputStyle('department')}
                />
                {errors.department && <p className="text-red-500 text-xs mt-1">{errors.department}</p>}
              </div>
            </div>
          </div>

          {/* Section: Командировка */}
          <div className="mb-7">
            <h2 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-4">Детали командировки</h2>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-1">
                  Цель командировки <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Переговоры с клиентом, участие в конференции..."
                  value={form.purpose}
                  onChange={set('purpose')}
                  className={inputClass('purpose')}
                  style={inputStyle('purpose')}
                />
                {errors.purpose && <p className="text-red-500 text-xs mt-1">{errors.purpose}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-1">
                  Организация / Место встречи <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  placeholder="ООО «Партнёр», ул. Ленина 1"
                  value={form.organization}
                  onChange={set('organization')}
                  className={inputClass('organization')}
                  style={inputStyle('organization')}
                />
                {errors.organization && <p className="text-red-500 text-xs mt-1">{errors.organization}</p>}
              </div>
            </div>
          </div>

          {/* Section: Финансы */}
          <div className="mb-7">
            <h2 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-4">Финансы и проживание</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-1">
                  Предполагаемый бюджет (₸ тенге)
                </label>
                <input
                  type="number"
                  placeholder="500000"
                  min="0"
                  value={form.budget}
                  onChange={set('budget')}
                  className={inputClass('budget')}
                  style={inputStyle('budget')}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-1">
                  Нужно бронирование жилья?
                </label>
                <div className="flex gap-3 mt-1">
                  {[
                    { value: 'yes', label: '✅ Да' },
                    { value: 'no', label: '❌ Нет' },
                  ].map((opt) => (
                    <label
                      key={opt.value}
                      className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl border-2 cursor-pointer transition-all text-sm font-semibold"
                      style={{
                        borderColor: form.needAccommodation === opt.value ? '#1976d2' : '#e5e7eb',
                        background: form.needAccommodation === opt.value ? '#e3f2fd' : '#f9fafb',
                        color: form.needAccommodation === opt.value ? '#1976d2' : '#6b7280',
                      }}
                    >
                      <input
                        type="radio"
                        name="accommodation"
                        value={opt.value}
                        checked={form.needAccommodation === opt.value}
                        onChange={set('needAccommodation')}
                        className="hidden"
                      />
                      {opt.label}
                    </label>
                  ))}
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-semibold text-gray-600 mb-1">
                  Дополнительные комментарии
                </label>
                <textarea
                  placeholder="Любые уточнения для бухгалтера..."
                  value={form.comments}
                  onChange={set('comments')}
                  rows={3}
                  className={inputClass('comments') + ' resize-none'}
                  style={{ borderColor: form.comments ? '#1976d2' : '#e5e7eb' }}
                />
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onBack}
              className="px-6 py-4 rounded-2xl border-2 font-semibold text-gray-500 transition-all hover:bg-gray-50"
              style={{ borderColor: '#e5e7eb' }}
            >
              ← Назад
            </button>
            <button
              type="submit"
              disabled={sending}
              className="flex-1 py-4 rounded-2xl text-white font-bold text-lg transition-all hover:opacity-90 active:scale-[0.99] shadow-lg disabled:opacity-60"
              style={{ background: 'linear-gradient(135deg, #1976d2, #42a5f5)' }}
            >
              {sending ? '⏳ Отправляю...' : '📧 Отправить заявку бухгалтеру'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
