interface Demo {
  path: string;
  icon: string;
  title: string;
  description: string;
  badge: string;
  color: string;
  features: string[];
}

const DEMOS: Demo[] = [
  {
    path: '/bot',
    icon: '💬',
    title: 'WhatsApp Booking Bot',
    description: 'A 24/7 AI assistant that collects booking details, suggests the right vehicle, and generates quotes — automatically.',
    badge: 'Most Impactful',
    color: '#25D366',
    features: ['Handles 8-step booking flow', 'Auto-suggests vehicle by group size', 'Generates instant ZAR quotes', 'Works at midnight — no staff needed'],
  },
  {
    path: '/crm',
    icon: '📋',
    title: 'Booking & Fleet CRM',
    description: 'Replace your Excel spreadsheet with a full booking management system. Real-time driver status, PDF quote generation, and revenue dashboard.',
    badge: 'Replaces Excel',
    color: '#111111',
    features: ['Live booking status tracking', 'Driver assignment & availability', 'One-click PDF quote generation', 'Revenue & fleet analytics dashboard'],
  },
  {
    path: '/leads',
    icon: '🎯',
    title: 'Travel Agency Pipeline',
    description: 'A visual pipeline to track and close contracts with inbound travel agencies. Email templates auto-populated from agency profiles.',
    badge: 'Win More Contracts',
    color: '#C9A84C',
    features: ['6-stage Kanban pipeline', '10 Cape Town agencies pre-loaded', 'Auto-populated email templates', 'Activity log per agency'],
  },
];

export function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#111111] to-[#2a2a2a]">
      {/* Header */}
      <div className="pt-16 pb-12 px-6 text-center">
        <div className="inline-flex flex-col items-center gap-3 mb-6">
          <img src="/capricorn-logo.png" alt="Capricorn Tours" className="h-16 w-auto" />
          <div className="text-gray-400 text-sm">AI Infrastructure Demo</div>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
          Three tools built<br />
          <span className="text-[#C9A84C]">specifically for you</span>
        </h1>
        <p className="text-gray-400 text-lg max-w-xl mx-auto">
          Click any demo below to see exactly how Novify can automate your operations, replace your spreadsheets, and win you agency contracts.
        </p>
      </div>

      {/* Demo Cards */}
      <div className="max-w-6xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DEMOS.map((demo, i) => (
            <a
              key={demo.path}
              href={`#${demo.path.slice(1)}`}
              onClick={e => { e.preventDefault(); window.location.hash = demo.path.slice(1); }}
              className="group bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 hover:border-white/40 hover:scale-[1.02] transition-all duration-200 cursor-pointer block"
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-md"
                  style={{ background: demo.color }}
                >
                  {demo.icon}
                </div>
                <span
                  className="text-xs font-bold px-3 py-1 rounded-full text-white mt-1"
                  style={{ background: demo.color + '33', border: `1px solid ${demo.color}66`, color: i === 1 ? '#aaaaaa' : demo.color === '#C9A84C' ? '#C9A84C' : '#86efac' }}
                >
                  {demo.badge}
                </span>
              </div>

              <h2 className="text-white font-bold text-lg mb-2">{demo.title}</h2>
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">{demo.description}</p>

              <ul className="space-y-2 mb-6">
                {demo.features.map(f => (
                  <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                    <span className="text-green-400 mt-0.5 flex-shrink-0">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <div
                className="w-full py-3 rounded-xl text-center font-semibold text-sm transition-colors"
                style={{ background: demo.color, color: i === 2 ? '#111111' : 'white' }}
              >
                Open Demo →
              </div>
            </a>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-500 text-sm">
          Built by{' '}
          <span className="text-[#C9A84C] font-semibold">Novify</span>
          {' '}— AI Infrastructure for Modern Businesses
          <div className="mt-1 text-gray-600 text-xs">
            All data is sample data for demonstration purposes
          </div>
        </div>
      </div>
    </div>
  );
}
