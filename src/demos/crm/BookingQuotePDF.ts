import type { CTBooking } from './ctTypes';

export function generateBookingQuoteHTML(booking: CTBooking): string {
  const today = new Date().toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric' });
  const tripDate = new Date(booking.booking_date + 'T00:00:00').toLocaleDateString('en-ZA', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });
  const baseFare = Math.round(booking.price_quoted * 0.87);
  const fuelLevy = Math.round(booking.price_quoted * 0.08);
  const vat = Math.round(booking.price_quoted * 0.05);
  const total = booking.price_final || booking.price_quoted;
  const ref = `CT-${booking.id.toUpperCase()}-${new Date().getFullYear()}`;

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: Arial, sans-serif; color: #1a202c; background: white; }
    .header { background: #1A3A5C; color: white; padding: 32px 40px; display: flex; justify-content: space-between; align-items: center; }
    .company-name { font-size: 24px; font-weight: bold; }
    .company-tagline { font-size: 12px; color: #93c5fd; margin-top: 4px; }
    .quote-label { background: #F4A300; color: #1A3A5C; padding: 8px 20px; border-radius: 20px; font-weight: bold; font-size: 14px; }
    .content { padding: 32px 40px; }
    .ref { font-size: 12px; color: #718096; margin-bottom: 24px; }
    .ref span { font-weight: bold; color: #1A3A5C; }
    .section-title { font-size: 11px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px; color: #718096; margin-bottom: 12px; border-bottom: 1px solid #e2e8f0; padding-bottom: 6px; }
    .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 28px; }
    .info-item label { font-size: 11px; color: #718096; display: block; margin-bottom: 3px; }
    .info-item value, .info-item p { font-size: 14px; font-weight: 600; color: #1a202c; }
    .route { background: #f8fafc; border-left: 4px solid #1A3A5C; padding: 16px 20px; border-radius: 0 8px 8px 0; margin-bottom: 28px; }
    .route-row { display: flex; gap: 12px; margin-bottom: 10px; }
    .route-row:last-child { margin-bottom: 0; }
    .route-icon { font-size: 18px; }
    .route-label { font-size: 11px; color: #718096; }
    .route-value { font-size: 14px; font-weight: 600; color: #1a202c; }
    .pricing { background: #f8fafc; border-radius: 8px; padding: 20px; margin-bottom: 28px; }
    .price-row { display: flex; justify-content: space-between; padding: 6px 0; font-size: 14px; }
    .price-row.total { border-top: 2px solid #e2e8f0; margin-top: 8px; padding-top: 12px; font-size: 18px; font-weight: bold; color: #1A3A5C; }
    .notes-box { background: #fffbeb; border: 1px solid #fde68a; border-radius: 8px; padding: 14px; font-size: 13px; color: #92400e; margin-bottom: 28px; }
    .footer { background: #f8fafc; padding: 24px 40px; border-top: 1px solid #e2e8f0; display: flex; justify-content: space-between; align-items: center; }
    .footer-contact { font-size: 12px; color: #718096; }
    .footer-brand { font-size: 11px; color: #a0aec0; }
    .footer-brand span { color: #1A3A5C; font-weight: bold; }
    .validity { background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 6px; padding: 10px 14px; font-size: 12px; color: #1d4ed8; margin-bottom: 28px; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="company-name">🚌 Capricorn Tours</div>
      <div class="company-tagline">Safe & Reliable Passenger Transport · Cape Town, South Africa</div>
    </div>
    <div class="quote-label">TRANSPORT QUOTE</div>
  </div>

  <div class="content">
    <p class="ref">Reference: <span>${ref}</span> &nbsp;·&nbsp; Issued: ${today}</p>

    <div class="section-title">Client Information</div>
    <div class="info-grid" style="margin-bottom: 28px;">
      <div class="info-item">
        <label>Client Name</label>
        <p>${booking.client_name}</p>
      </div>
      <div class="info-item">
        <label>Service Type</label>
        <p>${booking.service_type}</p>
      </div>
      <div class="info-item">
        <label>Date & Time</label>
        <p>${tripDate} at ${booking.booking_time}</p>
      </div>
      <div class="info-item">
        <label>Group Size</label>
        <p>${booking.group_size} Passengers</p>
      </div>
    </div>

    <div class="section-title">Route Details</div>
    <div class="route">
      <div class="route-row">
        <div class="route-icon">📍</div>
        <div>
          <div class="route-label">Pickup Location</div>
          <div class="route-value">${booking.pickup_address}</div>
        </div>
      </div>
      <div class="route-row">
        <div class="route-icon">🏁</div>
        <div>
          <div class="route-label">Drop-off Location</div>
          <div class="route-value">${booking.dropoff_address}</div>
        </div>
      </div>
    </div>

    <div class="section-title">Vehicle Assigned</div>
    <div class="info-grid" style="margin-bottom: 28px;">
      <div class="info-item">
        <label>Vehicle</label>
        <p>${booking.vehicle_type}</p>
      </div>
      <div class="info-item">
        <label>Capacity</label>
        <p>${booking.vehicle_capacity} Seats</p>
      </div>
    </div>

    <div class="section-title">Pricing Breakdown</div>
    <div class="pricing">
      <div class="price-row"><span>Base fare</span><span>R${baseFare.toLocaleString()}</span></div>
      <div class="price-row"><span>Fuel levy</span><span>R${fuelLevy.toLocaleString()}</span></div>
      <div class="price-row"><span>VAT (15%)</span><span>R${vat.toLocaleString()}</span></div>
      <div class="price-row total"><span>Total</span><span>R${total.toLocaleString()}</span></div>
    </div>

    <div class="validity">
      ℹ️ This quote is valid for 7 days from date of issue. Payment due 48 hours before departure.
    </div>

    ${booking.notes ? `
    <div class="section-title">Special Instructions</div>
    <div class="notes-box">⚠️ ${booking.notes}</div>
    ` : ''}
  </div>

  <div class="footer">
    <div class="footer-contact">
      📞 081 741 6700 &nbsp;|&nbsp; ✉️ capricorn.tours1@gmail.com &nbsp;|&nbsp; Cape Town, South Africa
    </div>
    <div class="footer-brand">Powered by <span>Novify</span></div>
  </div>
</body>
</html>`;
}

export async function downloadBookingPDF(booking: CTBooking) {
  // Dynamic import to avoid SSR issues
  const html2pdf = (await import('html2pdf.js')).default;
  const html = generateBookingQuoteHTML(booking);
  const el = document.createElement('div');
  el.innerHTML = html;
  document.body.appendChild(el);

  const ref = `CT-${booking.id.toUpperCase()}-${new Date().getFullYear()}`;
  await html2pdf().set({
    margin: 0,
    filename: `Capricorn-Quote-${ref}.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
  }).from(el).save();

  document.body.removeChild(el);
}
