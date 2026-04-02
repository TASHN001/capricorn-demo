import type { CTDriver } from './ctTypes';

interface Props {
  drivers: CTDriver[];
  onStatusChange: (id: string, status: CTDriver['status']) => void;
}

const STATUS_OPTIONS: CTDriver['status'][] = ['available', 'on_trip', 'off_duty'];

export function CTDrivers({ drivers, onStatusChange }: Props) {
  const statusConfig = {
    available: { dot: 'bg-green-500', text: 'text-green-700', bg: 'bg-green-100', label: 'Available' },
    on_trip: { dot: 'bg-amber-500', text: 'text-amber-700', bg: 'bg-amber-100', label: 'On Trip' },
    off_duty: { dot: 'bg-gray-400', text: 'text-gray-500', bg: 'bg-gray-100', label: 'Off Duty' },
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Drivers</h1>
        <button className="bg-capricorn-navy text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-capricorn-navyLight transition-colors">
          + Add Driver
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {drivers.map(driver => {
          const s = statusConfig[driver.status];
          return (
            <div key={driver.id} className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-capricorn-navy rounded-xl flex items-center justify-center text-white font-bold text-lg">
                    {driver.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{driver.name}</div>
                    <div className="text-xs text-gray-400">{driver.phone}</div>
                  </div>
                </div>
                <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${s.bg} ${s.text}`}>
                  <span className={`w-2 h-2 rounded-full ${s.dot} ${driver.status === 'on_trip' ? 'status-pulse' : ''}`} />
                  {s.label}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-3 mb-4">
                <div className="text-xs text-gray-400 mb-1">Assigned Vehicle</div>
                <div className="text-sm font-semibold text-gray-700">🚌 {driver.vehicle_assigned}</div>
              </div>

              <div className="text-xs text-gray-400 mb-2">Update Status</div>
              <div className="flex gap-2">
                {STATUS_OPTIONS.map(opt => {
                  const o = statusConfig[opt];
                  return (
                    <button
                      key={opt}
                      onClick={() => onStatusChange(driver.id, opt)}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                        driver.status === opt
                          ? `${o.bg} ${o.text} border-transparent`
                          : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {o.label}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
