import { format } from 'date-fns'
import { ru } from 'date-fns/locale'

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

const Row = ({ label, value }) => (
  <div className="flex justify-between py-2 border-b border-gray-100 last:border-0 text-sm">
    <span className="text-gray-500">{label}</span>
    <span className="text-gray-800 font-medium text-right max-w-xs">{value}</span>
  </div>
)

export default function SuccessStep({ tripData, onReset }) {
  return (
    <div className="max-w-2xl mx-auto pt-8">
      <div className="text-center mb-8">
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center text-5xl mx-auto mb-4 shadow-lg"
          style={{ background: 'rgba(255,255,255,0.2)', border: '3px solid rgba(255,255,255,0.5)' }}
        >
          ✅
        </div>
        <h1 className="text-white font-bold text-4xl mb-2" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
          Заявка отправлена!
        </h1>
        <p className="text-blue-100 text-lg opacity-90">
          Письмо отправлено бухгалтеру по командировкам
        </p>
      </div>

      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="p-6 sm:p-8">
          <h2 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-4">Сводка заявки</h2>

          <div className="mb-5">
            <div className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-2">Маршрут</div>
            <Row label="Транспорт" value={TRANSPORT_LABELS[tripData.transport] || tripData.transport} />
            <Row label="Откуда" value={tripData.from} />
            <Row label="Куда" value={tripData.to} />
            <Row label="Дата отъезда" value={formatDate(tripData.dateFrom)} />
            {tripData.dateTo && <Row label="Дата возвращения" value={formatDate(tripData.dateTo)} />}
          </div>

          <div className="mb-5">
            <div className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-2">Сотрудник</div>
            <Row label="ФИО" value={tripData.fullName} />
            <Row label="Email" value={tripData.email} />
            <Row label="Должность" value={tripData.position} />
            <Row label="Отдел" value={tripData.department} />
          </div>

          <div className="mb-6">
            <div className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-2">Командировка</div>
            <Row label="Цель" value={tripData.purpose} />
            <Row label="Организация" value={tripData.organization} />
            {tripData.budget && <Row label="Бюджет" value={`${Number(tripData.budget).toLocaleString('ru')} ₸`} />}
            <Row label="Жильё" value={tripData.needAccommodation === 'yes' ? 'Нужно' : 'Не нужно'} />
            {tripData.comments && <Row label="Комментарий" value={tripData.comments} />}
          </div>

          <div
            className="rounded-2xl p-4 mb-6 text-sm"
            style={{ background: '#e8f5e9', border: '1px solid #c8e6c9' }}
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl">📬</span>
              <div>
                <div className="font-semibold text-green-800 mb-1">Что дальше?</div>
                <div className="text-green-700">
                  Письмо с заявкой открылось в вашем почтовом клиенте. Отправьте его бухгалтеру — он свяжется с вами по адресу <strong>{tripData.email}</strong>.
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onReset}
            className="w-full py-4 rounded-2xl text-white font-bold text-lg transition-all hover:opacity-90 active:scale-[0.99] shadow-lg"
            style={{ background: 'linear-gradient(135deg, #1976d2, #42a5f5)' }}
          >
            + Оформить ещё одну командировку
          </button>
        </div>
      </div>
    </div>
  )
}
