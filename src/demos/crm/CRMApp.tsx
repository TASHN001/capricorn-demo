import { useState } from 'react';
import type { CTBooking, CTDriver } from './ctTypes';
import { sampleBookings, sampleClients, sampleDrivers } from './ctSampleData';
import { CTDashboard } from './CTDashboard';
import { CTBookings } from './CTBookings';
import { CTBookingDetail } from './CTBookingDetail';
import { CTClients } from './CTClients';
import { CTDrivers } from './CTDrivers';
import { downloadBookingPDF } from './BookingQuotePDF';

type Screen = 'dashboard' | 'bookings' | 'clients' | 'drivers';

const NAV_ITEMS: { screen: Screen; label: string; icon: string }[] = [
  { screen: 'dashboard', label: 'Dashboard', icon: '📊' },
  { screen: 'bookings', label: 'Bookings', icon: '📋' },
  { screen: 'clients', label: 'Clients', icon: '👥' },
  { screen: 'drivers', label: 'Drivers', icon: '🚗' },
];

export function CRMApp() {
  const [screen, setScreen] = useState<Screen>('dashboard');
  const [bookings, setBookings] = useState<CTBooking[]>(sampleBookings);
  const [drivers, setDrivers] = useState<CTDriver[]>(sampleDrivers);
  const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);

  const selectedBooking = selectedBookingId ? bookings.find(b => b.id === selectedBookingId) || null : null;

  function handleStatusChange(id: string, newStatus: CTBooking['status']) {
    setBookings(prev => prev.map(b =>
      b.id === id ? { ...b, status: newStatus, price_final: newStatus === 'completed' ? b.price_quoted : b.price_final } : b
    ));
    // Update driver status when trip starts/completes
    const booking = bookings.find(b => b.id === id);
    if (booking) {
      if (newStatus === 'in_progress') {
        setDrivers(prev => prev.map(d => d.id === booking.driver_id ? { ...d, status: 'on_trip' } : d));
      } else if (newStatus === 'completed' || newStatus === 'cancelled') {
        setDrivers(prev => prev.map(d => d.id === booking.driver_id ? { ...d, status: 'available' } : d));
      }
    }
    setSelectedBookingId(null);
  }

  function handleDriverStatusChange(id: string, status: CTDriver['status']) {
    setDrivers(prev => prev.map(d => d.id === id ? { ...d, status } : d));
  }

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 flex flex-col flex-shrink-0" style={{ backgroundColor: '#111111' }}>
        {/* Logo */}
        <div className="px-4 pt-6 pb-4" style={{ borderBottom: '1px solid #2a2a2a' }}>
          <img src="/capricorn-logo.png" alt="Capricorn Tours" className="w-full h-auto object-contain" />
          <div className="text-gray-500 text-xs text-center mt-2">Fleet Manager</div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV_ITEMS.map(item => (
            <button
              key={item.screen}
              onClick={() => setScreen(item.screen)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                screen === item.screen
                  ? 'bg-capricorn-amber text-capricorn-navy'
                  : 'text-gray-400 hover:bg-capricorn-navyLight hover:text-white'
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
              {item.screen === 'bookings' && (
                <span className={`ml-auto text-xs px-1.5 py-0.5 rounded-full font-bold ${
                  screen === 'bookings' ? 'bg-capricorn-navy text-capricorn-amber' : 'bg-capricorn-navyLight text-gray-300'
                }`}>
                  {bookings.filter(b => b.status === 'confirmed' || b.status === 'in_progress').length}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-4 py-4" style={{ borderTop: '1px solid #2a2a2a' }}>
          <div className="text-xs text-gray-600 text-center">Powered by Novify</div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-y-auto">
        {screen === 'dashboard' && (
          <CTDashboard
            bookings={bookings}
            clients={sampleClients}
            drivers={drivers}
            onViewBooking={id => { setSelectedBookingId(id); setScreen('bookings'); }}
          />
        )}
        {screen === 'bookings' && (
          <CTBookings
            bookings={bookings}
            onViewBooking={setSelectedBookingId}
          />
        )}
        {screen === 'clients' && (
          <CTClients clients={sampleClients} bookings={bookings} />
        )}
        {screen === 'drivers' && (
          <CTDrivers drivers={drivers} onStatusChange={handleDriverStatusChange} />
        )}
      </div>

      {/* Booking Detail Slide-in */}
      {selectedBooking && (
        <CTBookingDetail
          booking={selectedBooking}
          onClose={() => setSelectedBookingId(null)}
          onStatusChange={handleStatusChange}
          onGeneratePDF={downloadBookingPDF}
        />
      )}
    </div>
  );
}
