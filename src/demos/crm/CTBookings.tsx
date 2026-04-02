import { useState } from 'react';
import type { CTBooking, BookingStatus } from './ctTypes';
import { getStatusConfig } from './ctStatusManager';

interface Props {
  bookings: CTBooking[];
  onViewBooking: (id: string) => void;
}

const ALL_STATUSES: (BookingStatus | 'all')[] = ['all', 'confirmed', 'in_progress', 'completed', 'cancelled'];

export function CTBookings({ bookings, onViewBooking }: Props) {
  const [filter, setFilter] = useState<BookingStatus | 'all'>('all');
  const [search, setSearch] = useState('');

  const filtered = bookings.filter(b => {
    const matchStatus = filter === 'all' || b.status === filter;
    const matchSearch = !search ||
      b.client_name.toLowerCase().includes(search.toLowerCase()) ||
      b.service_type.toLowerCase().includes(search.toLowerCase()) ||
      b.pickup_address.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Bookings</h1>
        <button className="bg-capricorn-navy text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-capricorn-navyLight transition-colors flex items-center gap-2">
          <span>+</span> New Booking
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-4">
        {ALL_STATUSES.map(s => {
          const isActive = filter === s;
          const count = s === 'all' ? bookings.length : bookings.filter(b => b.status === s).length;
          return (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-capricorn-navy text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-capricorn-navy hover:text-capricorn-navy'
              }`}
            >
              {s === 'all' ? 'All' : getStatusConfig(s).label} ({count})
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by client, service, or location..."
          className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-capricorn-navy bg-white"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Date & Time</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Client</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Service</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Vehicle</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Driver</th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Price</th>
              <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.map(booking => {
              const sc = getStatusConfig(booking.status);
              const isToday = booking.booking_date === today;
              return (
                <tr
                  key={booking.id}
                  onClick={() => onViewBooking(booking.id)}
                  className="hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <td className="px-4 py-3">
                    <div className="font-semibold text-gray-800 text-sm">{booking.booking_time}</div>
                    <div className={`text-xs ${isToday ? 'text-amber-600 font-medium' : 'text-gray-400'}`}>
                      {isToday ? 'Today' : new Date(booking.booking_date + 'T00:00:00').toLocaleDateString('en-ZA', { day: 'numeric', month: 'short' })}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-gray-800 text-sm">{booking.client_name}</div>
                    <div className="text-xs text-gray-400">{booking.group_size} pax</div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">{booking.service_type}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{booking.vehicle_type.split('(')[0].trim()}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{booking.driver_name}</td>
                  <td className="px-4 py-3 text-right">
                    <span className="font-semibold text-gray-800 text-sm">R{(booking.price_final || booking.price_quoted).toLocaleString()}</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium ${sc.bg} ${sc.text}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${sc.dot} ${booking.status === 'in_progress' ? 'status-pulse' : ''}`} />
                      {sc.label}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-400">No bookings found</div>
        )}
      </div>
    </div>
  );
}
