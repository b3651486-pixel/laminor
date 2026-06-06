import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { MoreHorizontal } from 'lucide-react'

const chartData = [
  { month: 'Jan', revenue: 168, clients: 42, leads: 78, conversion: 24 },
  { month: 'Feb', revenue: 186, clients: 48, leads: 86, conversion: 27 },
  { month: 'Mar', revenue: 211, clients: 56, leads: 91, conversion: 31 },
  { month: 'Apr', revenue: 238, clients: 67, leads: 104, conversion: 34 },
  { month: 'May', revenue: 271, clients: 76, leads: 118, conversion: 38 },
  { month: 'Jun', revenue: 319, clients: 92, leads: 137, conversion: 42 },
]

const performanceData = [
  { name: 'Won', value: 48, color: '#10B981' },
  { name: 'Pipeline', value: 32, color: '#38BDF8' },
  { name: 'Review', value: 14, color: '#F59E0B' },
  { name: 'Lost', value: 6, color: '#EF4444' },
]

function ChartShell({ title, subtitle, children }) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_18px_60px_rgba(15,23,42,0.05)] dark:border-white/10 dark:bg-[#111827]">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-black text-slate-950 dark:text-white">{title}</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
        </div>
        <button className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:border-emerald-500 hover:text-emerald-600 dark:border-white/10 dark:text-slate-400">
          <MoreHorizontal size={18} />
        </button>
      </div>
      <div className="h-72">{children}</div>
    </div>
  )
}

function AnalyticsCharts({ darkMode }) {
  const gridColor = darkMode ? 'rgba(255,255,255,0.08)' : '#E2E8F0'
  const textColor = darkMode ? '#94A3B8' : '#64748B'
  const tooltipStyle = {
    borderRadius: 14,
    border: darkMode ? '1px solid rgba(255,255,255,0.12)' : '1px solid #E2E8F0',
    background: darkMode ? '#111827' : '#FFFFFF',
    color: darkMode ? '#FFFFFF' : '#0F172A',
  }

  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <ChartShell title="Revenue Chart" subtitle="Monthly enterprise revenue">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: textColor, fontSize: 12 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: textColor, fontSize: 12 }} />
            <Tooltip contentStyle={tooltipStyle} />
            <Area type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={3} fill="url(#revenueGradient)" />
          </AreaChart>
        </ResponsiveContainer>
      </ChartShell>

      <ChartShell title="Clients Growth Chart" subtitle="Active accounts expansion">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: textColor, fontSize: 12 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: textColor, fontSize: 12 }} />
            <Tooltip contentStyle={tooltipStyle} />
            <Bar dataKey="clients" radius={[10, 10, 0, 0]} fill="#38BDF8" />
          </BarChart>
        </ResponsiveContainer>
      </ChartShell>

      <ChartShell title="Leads Conversion Chart" subtitle="Qualified leads to customers">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: textColor, fontSize: 12 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: textColor, fontSize: 12 }} />
            <Tooltip contentStyle={tooltipStyle} />
            <Line type="monotone" dataKey="conversion" stroke="#F59E0B" strokeWidth={3} dot={{ r: 4, fill: '#F59E0B' }} />
          </LineChart>
        </ResponsiveContainer>
      </ChartShell>

      <ChartShell title="Monthly Performance" subtitle="Pipeline quality mix">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={performanceData} dataKey="value" nameKey="name" innerRadius={68} outerRadius={104} paddingAngle={4}>
              {performanceData.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip contentStyle={tooltipStyle} />
          </PieChart>
        </ResponsiveContainer>
      </ChartShell>
    </div>
  )
}

export default AnalyticsCharts



