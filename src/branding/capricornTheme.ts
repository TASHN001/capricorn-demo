export const theme = {
  colors: {
    navy: '#111111',
    navyDark: '#0a0a0a',
    navyLight: '#2a2a2a',
    amber: '#C9A84C',
    amberLight: '#DFC06A',
    success: '#10b981',
    danger: '#ef4444',
    warning: '#f59e0b',
    info: '#3b82f6',
    bg: '#F0F4F8',
    card: '#FFFFFF',
    border: '#E2E8F0',
    text: '#1A202C',
    textMuted: '#718096',
  },
  status: {
    confirmed: { bg: 'bg-blue-100', text: 'text-blue-700', dot: 'bg-blue-500', label: 'Confirmed' },
    in_progress: { bg: 'bg-amber-100', text: 'text-amber-700', dot: 'bg-amber-500', label: 'In Progress' },
    completed: { bg: 'bg-green-100', text: 'text-green-700', dot: 'bg-green-500', label: 'Completed' },
    cancelled: { bg: 'bg-red-100', text: 'text-red-700', dot: 'bg-red-500', label: 'Cancelled' },
  },
  leadStages: {
    identified: { color: '#64748b', bg: '#f1f5f9', label: 'Identified' },
    contacted: { color: '#3b82f6', bg: '#eff6ff', label: 'Contacted' },
    responded: { color: '#8b5cf6', bg: '#f5f3ff', label: 'Responded' },
    meeting_booked: { color: '#f59e0b', bg: '#fffbeb', label: 'Meeting Booked' },
    proposal_sent: { color: '#f97316', bg: '#fff7ed', label: 'Proposal Sent' },
    contract_signed: { color: '#10b981', bg: '#ecfdf5', label: 'Contract Signed' },
  },
}

export const companyInfo = {
  name: 'Capricorn Tours',
  tagline: 'Safe & Reliable Passenger Transport',
  phone: '081 741 6700',
  email: 'capricorn.tours1@gmail.com',
  location: 'Cape Town, South Africa',
  logo: '🚌',
}
