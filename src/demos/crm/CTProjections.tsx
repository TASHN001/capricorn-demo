import { ComposedChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { combinedRevenueData, monthlyRevenue } from './ctSampleData';

export function CTProjections() {
  const lastActual = monthlyRevenue[monthlyRevenue.length - 1].revenue;
  const prevActual = monthlyRevenue[monthlyRevenue.length - 2].revenue;
  const growthRate = Math.round(((lastActual - prevActual) / prevActual) * 100);

  const nextMonth = 52000;
  const nextQuarter = 52000 + 61000 + 71000;
  const annualRunRate = nextMonth * 12;

  const agencyUpliftMonthly = 80000;

  const statCards = [
    {
      label: 'Projected Next Month',
      value: `R${nextMonth.toLocaleString()}`,
      sub: 'April 2026',
      icon: '📈',
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      label: 'Projected Next Quarter',
      value: `R${nextQuarter.toLocaleString()}`,
      sub: 'Apr – Jun 2026',
      icon: '📊',
      color: 'text-purple-600',
      bg: 'bg-purple-50',
    },
    {
      label: 'Annual Run Rate',
      value: `R${(annualRunRate / 1000).toFixed(0)}k+`,
      sub: 'At current trajectory',
      icon: '🎯',
      color: 'text-green-600',
      bg: 'bg-green-50',
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Revenue Projections</h1>
          <p className="text-gray-500 text-sm mt-1">Based on last 6 months — Oct 2025 to Sep 2026</p>
        </div>
        <div className="flex items-center gap-2 bg-green-50 border border-green-200 px-3 py-1.5 rounded-full">
          <span className="text-green-600 text-sm font-bold">+{growthRate}%</span>
          <span className="text-green-500 text-xs">month-on-month trend</span>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {statCards.map(card => (
          <div key={card.label} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className={`w-10 h-10 ${card.bg} rounded-lg flex items-center justify-center text-xl mb-3`}>
              {card.icon}
            </div>
            <div className={`text-2xl font-bold ${card.color}`}>{card.value}</div>
            <div className="text-xs text-gray-500 mt-1">{card.label}</div>
            <div className="text-xs text-gray-400">{card.sub}</div>
          </div>
        ))}
      </div>

      {/* Combined Chart */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-gray-800">Actual vs Projected Revenue</h2>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1.5">
              <span className="w-6 h-0.5 bg-capricorn-navy inline-block rounded" />
              Actual
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-6 h-0.5 bg-capricorn-amber inline-block rounded" style={{ borderTop: '2px dashed #C9A84C', display: 'inline-block', height: 0 }} />
              Projected
            </span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={260}>
          <ComposedChart data={combinedRevenueData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `R${(Number(v) / 1000).toFixed(0)}k`} />
            <Tooltip
              formatter={(v, name) => [
                `R${Number(v).toLocaleString()}`,
                name === 'actual' ? 'Actual Revenue' : 'Projected Revenue',
              ]}
            />
            <Line
              type="monotone"
              dataKey="actual"
              stroke="#111111"
              strokeWidth={2.5}
              dot={{ fill: '#111111', r: 4 }}
              connectNulls={false}
              name="actual"
            />
            <Line
              type="monotone"
              dataKey="projected"
              stroke="#C9A84C"
              strokeWidth={2.5}
              strokeDasharray="6 4"
              dot={{ fill: '#C9A84C', r: 4 }}
              connectNulls={false}
              name="projected"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Agency Contracts Callout */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
            🤝
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h3 className="font-bold text-amber-900">Agency Contract Opportunity</h3>
              <span className="text-xs bg-amber-200 text-amber-800 px-2 py-0.5 rounded-full font-medium">
                +{agencyUpliftMonthly.toLocaleString()} / month
              </span>
            </div>
            <p className="text-sm text-amber-800 mb-3">
              Securing 2 travel agency contracts would add approximately <strong>R{agencyUpliftMonthly.toLocaleString()}/month</strong> in recurring revenue — pushing annual turnover past <strong>R1.1M</strong>.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white border border-amber-200 rounded-lg p-3 text-center">
                <div className="text-lg font-bold text-amber-700">R{(annualRunRate / 1000).toFixed(0)}k</div>
                <div className="text-xs text-amber-600">Current trajectory</div>
              </div>
              <div className="bg-white border border-amber-300 rounded-lg p-3 text-center">
                <div className="text-lg font-bold text-capricorn-navy">R{((annualRunRate + agencyUpliftMonthly * 12) / 1000).toFixed(0)}k+</div>
                <div className="text-xs text-gray-500">With 2 agency contracts</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* YTD Summary */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
        <h3 className="font-semibold text-gray-800 mb-4">YTD Performance</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-xs text-gray-400 mb-1">Actual Revenue (6 months)</div>
            <div className="text-xl font-bold text-capricorn-navy">
              R{monthlyRevenue.reduce((s, m) => s + m.revenue, 0).toLocaleString()}
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-400 mb-1">Avg Monthly Revenue</div>
            <div className="text-xl font-bold text-gray-700">
              R{Math.round(monthlyRevenue.reduce((s, m) => s + m.revenue, 0) / monthlyRevenue.length).toLocaleString()}
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-400 mb-1">Best Month</div>
            <div className="text-xl font-bold text-green-600">
              R{Math.max(...monthlyRevenue.map(m => m.revenue)).toLocaleString()}
            </div>
            <div className="text-xs text-gray-400">December 2025</div>
          </div>
          <div>
            <div className="text-xs text-gray-400 mb-1">6-Month Growth</div>
            <div className="text-xl font-bold text-green-600">+55.6%</div>
            <div className="text-xs text-gray-400">Oct → Mar</div>
          </div>
        </div>
      </div>
    </div>
  );
}
