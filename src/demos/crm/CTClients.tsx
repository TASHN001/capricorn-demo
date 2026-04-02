import { useState } from 'react';
import type { CTClient, CTBooking } from './ctTypes';

interface Props {
  clients: CTClient[];
  bookings: CTBooking[];
}

export function CTClients({ clients, bookings }: Props) {
  const [selected, setSelected] = useState<CTClient | null>(null);

  if (selected) {
    const clientBookings = bookings
      .filter(b => b.client_id === selected.id)
      .sort((a, b) => b.booking_date.localeCompare(a.booking_date));

    return (
      <div className="p-6">
        <button onClick={() => setSelected(null)} className="flex items-center gap-2 text-capricorn-navy text-sm font-medium mb-6 hover:underline">
          ← Back to Clients
        </button>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-capricorn-navy rounded-xl flex items-center justify-center text-white text-2xl font-bold">
                {selected.name[0]}
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">{selected.name}</h2>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  selected.type === 'agency' ? 'bg-purple-100 text-purple-700' :
                  selected.type === 'corporate' ? 'bg-blue-100 text-blue-700' :
                  'bg-gray-100 text-gray-600'
                }`}>
                  {selected.type.charAt(0).toUpperCase() + selected.type.slice(1)}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div className="bg-gray-50 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-capricorn-navy">{selected.booking_count}</div>
              <div className="text-xs text-gray-400 mt-1">Total Bookings</div>
            </div>
            <div className="bg-green-50 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-green-700">R{selected.total_spend.toLocaleString()}</div>
              <div className="text-xs text-gray-400 mt-1">Total Spend</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-3 text-center">
              <div className="text-lg font-bold text-gray-700">{selected.phone}</div>
              <div className="text-xs text-gray-400 mt-1">Phone</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-3 text-center">
              <div className="text-sm font-medium text-gray-700 truncate">{selected.email}</div>
              <div className="text-xs text-gray-400 mt-1">Email</div>
            </div>
          </div>

          {selected.notes && (
            <div className="mt-4 bg-yellow-50 border border-yellow-100 rounded-lg p-3">
              <p className="text-sm text-gray-600">{selected.notes}</p>
            </div>
          )}
        </div>

        <h3 className="font-semibold text-gray-800 mb-3">Booking History</h3>
        <div className="space-y-3">
          {clientBookings.map(b => (
            <div key={b.id} className="bg-white rounded-xl border border-gray-100 p-4 flex items-center justify-between">
              <div>
                <div className="font-medium text-gray-800 text-sm">{b.service_type}</div>
                <div className="text-xs text-gray-400 mt-0.5">
                  {new Date(b.booking_date + 'T00:00:00').toLocaleDateString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric' })} · {b.vehicle_type.split('(')[0].trim()} · {b.group_size} pax
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-capricorn-navy">R{(b.price_final || b.price_quoted).toLocaleString()}</div>
                <div className={`text-xs mt-0.5 ${b.status === 'completed' ? 'text-green-600' : b.status === 'confirmed' ? 'text-blue-600' : 'text-gray-400'}`}>
                  {b.status.charAt(0).toUpperCase() + b.status.slice(1).replace('_', ' ')}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Clients</h1>
        <button className="bg-capricorn-navy text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-capricorn-navyLight transition-colors">
          + Add Client
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {clients.map(client => (
          <button
            key={client.id}
            onClick={() => setSelected(client)}
            className="bg-white rounded-xl border border-gray-100 p-5 text-left hover:border-capricorn-navy hover:shadow-md transition-all"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-capricorn-navy rounded-xl flex items-center justify-center text-white font-bold">
                {client.name[0]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-gray-900 text-sm truncate">{client.name}</div>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  client.type === 'agency' ? 'bg-purple-100 text-purple-700' :
                  client.type === 'corporate' ? 'bg-blue-100 text-blue-700' :
                  'bg-gray-100 text-gray-600'
                }`}>
                  {client.type.charAt(0).toUpperCase() + client.type.slice(1)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-xs text-gray-400">Total Spend</div>
                <div className="font-bold text-capricorn-navy">R{client.total_spend.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-xs text-gray-400">Bookings</div>
                <div className="font-bold text-gray-800">{client.booking_count}</div>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-gray-50">
              <div className="text-xs text-gray-400 truncate">{client.phone}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
