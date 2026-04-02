import type { CTBooking } from './ctTypes';
import { getStatusConfig, getNextStatus, getNextStatusLabel, canCancel } from './ctStatusManager';

interface Props {
  booking: CTBooking;
  onClose: () => void;
  onStatusChange: (id: string, newStatus: CTBooking['status']) => void;
  onGeneratePDF: (booking: CTBooking) => void;
}

export function CTBookingDetail({ booking, onClose, onStatusChange, onGeneratePDF }: Props) {
  const sc = getStatusConfig(booking.status);
  const nextStatus = getNextStatus(booking.status);
  const nextLabel = getNextStatusLabel(booking.status);

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-end" onClick={onClose}>
      <div
        className="bg-white h-full w-full max-w-lg shadow-2xl overflow-y-auto slide-in"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 text-white" style={{ backgroundColor: '#111111' }}>
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs text-gray-400 mb-1 uppercase tracking-wide">Booking #{booking.id.toUpperCase()}</div>
              <h2 className="text-lg font-bold">{booking.service_type}</h2>
              <p className="text-gray-400 text-sm mt-1">{booking.client_name}</p>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl leading-none mt-1">×</button>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <span className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-medium ${sc.bg} ${sc.text}`}>
              <span className={`w-2 h-2 rounded-full ${sc.dot} ${booking.status === 'in_progress' ? 'status-pulse' : ''}`} />
              {sc.label}
            </span>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Trip Details */}
          <div>
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Trip Details</h3>
            <div className="space-y-3">
              <div className="flex gap-3">
                <span className="text-gray-400 w-5 mt-0.5">📅</span>
                <div>
                  <div className="text-sm font-medium text-gray-800">
                    {new Date(booking.booking_date + 'T00:00:00').toLocaleDateString('en-ZA', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                  </div>
                  <div className="text-sm text-gray-500">{booking.booking_time}</div>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-gray-400 w-5 mt-0.5">📍</span>
                <div>
                  <div className="text-xs text-gray-400 mb-0.5">Pickup</div>
                  <div className="text-sm font-medium text-gray-800">{booking.pickup_address}</div>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-gray-400 w-5 mt-0.5">🏁</span>
                <div>
                  <div className="text-xs text-gray-400 mb-0.5">Drop-off</div>
                  <div className="text-sm font-medium text-gray-800">{booking.dropoff_address}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Vehicle & Driver */}
          <div>
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Vehicle & Driver</h3>
            {booking.service_type?.includes('Self-Drive') ? (
              <div className="space-y-3">
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-xs text-gray-400 mb-1">Vehicle</div>
                  <div className="text-sm font-semibold text-gray-800">{booking.vehicle_type}</div>
                </div>
                <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3 flex items-center gap-3">
                  <span className="text-2xl">🚗</span>
                  <div>
                    <div className="text-sm font-semibold text-indigo-700">Self-Drive / No Driver Assigned</div>
                    <div className="text-xs text-indigo-500">Valid SA driver's licence required. Vehicle collected from depot.</div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-xs text-gray-400 mb-1">Vehicle</div>
                  <div className="text-sm font-semibold text-gray-800">{booking.vehicle_type}</div>
                  <div className="text-xs text-gray-400">{booking.group_size} / {booking.vehicle_capacity} seats used</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-xs text-gray-400 mb-1">Driver</div>
                  <div className="text-sm font-semibold text-gray-800">{booking.driver_name}</div>
                  <div className="text-xs text-gray-400">Assigned</div>
                </div>
              </div>
            )}
          </div>

          {/* Pricing */}
          <div>
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Pricing</h3>
            <div className="bg-gray-50 rounded-lg p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Base fare</span>
                <span className="text-gray-800">R{(booking.price_quoted * 0.87).toFixed(0)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Fuel levy</span>
                <span className="text-gray-800">R{(booking.price_quoted * 0.08).toFixed(0)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">VAT (15%)</span>
                <span className="text-gray-800">R{(booking.price_quoted * 0.05).toFixed(0)}</span>
              </div>
              <div className="border-t border-gray-200 pt-2 flex justify-between font-bold">
                <span className="text-gray-800">Total</span>
                <span className="text-capricorn-navy text-lg">R{(booking.price_final || booking.price_quoted).toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Notes */}
          {booking.notes && (
            <div>
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Notes</h3>
              <p className="text-sm text-gray-600 bg-yellow-50 border border-yellow-100 rounded-lg p-3">{booking.notes}</p>
            </div>
          )}

          {/* Actions */}
          <div className="space-y-3 pt-2">
            <button
              onClick={() => onGeneratePDF(booking)}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white border-2 border-capricorn-navy text-capricorn-navy rounded-xl font-semibold hover:bg-blue-50 transition-colors"
            >
              📄 Generate Quote PDF
            </button>

            {nextStatus && nextLabel && (
              <button
                onClick={() => onStatusChange(booking.id, nextStatus)}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-capricorn-navy text-white rounded-xl font-semibold hover:bg-capricorn-navyLight transition-colors"
              >
                {booking.status === 'confirmed' ? '🚗' : '✅'} {nextLabel}
              </button>
            )}

            {canCancel(booking.status) && (
              <button
                onClick={() => onStatusChange(booking.id, 'cancelled')}
                className="w-full px-4 py-2.5 text-red-600 border border-red-200 rounded-xl text-sm font-medium hover:bg-red-50 transition-colors"
              >
                Cancel Booking
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
