import { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { CTBooking, CTClient, CTDriver } from './ctTypes';
import { getStatusConfig } from './ctStatusManager';
import { monthlyRevenue } from './ctSampleData';
import { CTProjections } from './CTProjections';

interface Props {
  bookings: CTBooking[];
  clients?: CTClient[];
  drivers: CTDriver[];
  onViewBooking: (id: string) => void;
}

export function CTDashboard({ bookings, drivers, onViewBooking }: Props) {
  const [activeTab, setActiveTab] = useState<'overview' | 'projections'>('overview');
  const today = new Date().toISOString().split('T')[0];
  const todayBookings = bookings.filter(b => b.booking_date === today);
  const pendingConfirmation = bookings.filter(b => b.status === 'confirmed').length;
  const activeDrivers = drivers.filter(d => d.status !== 'off_duty').length;
  const monthRevenue = bookings
    .filter(b => b.status === 'completed')
    .reduce((sum, b) => sum + (b.price_final || b.price_quoted), 0);

  const upcomingBookings = bookings
    .filter(b => (b.status === 'confirmed' || b.status === 'in_progress') && b.booking_date >= today)
    .sort((a, b) => (a.booking_date + a.booking_time).localeCompare(b.booking_date + b.booking_time))
    .slice(0, 5);

  const stats = [
    { label: "Today's Trips", value: todayBookings.length, icon: '🚗', color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Month Revenue', value: `R${(monthRevenue + 44200).toLocaleString()}`, icon: '💰', color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Active Drivers', value: `${activeDrivers} / ${drivers.length}`, icon: '👤', color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Pending Confirmation', value: pendingConfirmation, icon: '📋', color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  if (activeTab === 'projections') {
    return (
      <div>
        <div className="px-6 pt-6 pb-0">
          <div className="flex gap-1 bg-gray-100 rounded-xl p-1 w-fit mb-6">
            <button
              onClick={() => setActiveTab('overview')}
              className="px-4 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-gray-800 transition-colors"
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('projections')}
              className="px-4 py-2 rounded-lg text-sm font-medium bg-white text-capricorn-navy shadow-sm transition-colors"
            >
              Projections
            </button>
          </div>
        </div>
        <CTProjections />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">{new Date().toLocaleDateString('en-ZA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
        <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
          <button
            onClick={() => setActiveTab('overview')}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-white text-capricorn-navy shadow-sm transition-colors"
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('projections')}
            className="px-4 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-gray-800 transition-colors"
          >
            Projections
          </button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(stat => (
          <div key={stat.label} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className={`w-10 h-10 ${stat.bg} rounded-lg flex items-center justify-center text-xl mb-3`}>
              {stat.icon}
            </div>
            <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
            <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <h2 className="font-semibold text-gray-800 mb-4">Revenue (Last 6 Months)</h2>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={monthlyRevenue}>
              <defs>
                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#111111" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#111111" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `R${(v/1000).toFixed(0)}k`} />
              <Tooltip formatter={(v) => [`R${Number(v).toLocaleString()}`, 'Revenue']} />
              <Area type="monotone" dataKey="revenue" stroke="#111111" fill="url(#revenueGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Driver Status */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <h2 className="font-semibold text-gray-800 mb-4">Driver Status</h2>
          <div className="space-y-3">
            {drivers.map(driver => {
              const statusColors = {
                available: { dot: 'bg-green-500', text: 'text-green-700', label: 'Available' },
                on_trip: { dot: 'bg-amber-500', text: 'text-amber-700', label: 'On Trip' },
                off_duty: { dot: 'bg-gray-400', text: 'text-gray-500', label: 'Off Duty' },
              };
              const s = statusColors[driver.status];
              return (
                <div key={driver.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div>
                    <div className="text-sm font-medium text-gray-800">{driver.name}</div>
                    <div className="text-xs text-gray-400">{driver.vehicle_assigned.split(' ').slice(0, 3).join(' ')}</div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className={`w-2 h-2 rounded-full ${s.dot} ${driver.status === 'on_trip' ? 'status-pulse' : ''}`} />
                    <span className={`text-xs font-medium ${s.text}`}>{s.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Upcoming Bookings */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-semibold text-gray-800">Upcoming Bookings</h2>
          <span className="text-xs text-gray-400">{upcomingBookings.length} active</span>
        </div>
        <div className="divide-y divide-gray-50">
          {upcomingBookings.map(booking => {
            const sc = getStatusConfig(booking.status);
            return (
              <button
                key={booking.id}
                onClick={() => onViewBooking(booking.id)}
                className="w-full px-5 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors text-left"
              >
                <div className="flex items-center gap-4">
                  <div className="text-center min-w-[50px]">
                    <div className="text-lg font-bold text-capricorn-navy">{booking.booking_time}</div>
                    <div className="text-xs text-gray-400">
                      {booking.booking_date === today ? 'Today' : new Date(booking.booking_date + 'T00:00:00').toLocaleDateString('en-ZA', { month: 'short', day: 'numeric' })}
                    </div>
                  </div>
                  <div className="w-px h-10 bg-gray-100" />
                  <div>
                    <div className="font-medium text-gray-800 text-sm">{booking.client_name}</div>
                    <div className="text-xs text-gray-400">{booking.pickup_address.split(',')[0]} → {booking.dropoff_address.split(',')[0]}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{booking.vehicle_type} • {booking.group_size} pax</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-gray-700">R{booking.price_quoted.toLocaleString()}</span>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${sc.bg} ${sc.text}`}>
                    {sc.label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
