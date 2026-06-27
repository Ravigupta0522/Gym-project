import { useState } from 'react'
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import { useAdminTheme } from '../utils/adminDark'

const revenueData = [
  { month: 'Jan', revenue: 42000, target: 45000 },
  { month: 'Feb', revenue: 38000, target: 42000 },
  { month: 'Mar', revenue: 51000, target: 48000 },
  { month: 'Apr', revenue: 47000, target: 50000 },
  { month: 'May', revenue: 63000, target: 55000 },
  { month: 'Jun', revenue: 58000, target: 60000 },
  { month: 'Jul', revenue: 72000, target: 65000 },
]
const userGrowth = [
  { month: 'Jan', new: 48, returning: 120 },
  { month: 'Feb', new: 52, returning: 132 },
  { month: 'Mar', new: 61, returning: 145 },
  { month: 'Apr', new: 55, returning: 158 },
  { month: 'May', new: 74, returning: 172 },
  { month: 'Jun', new: 82, returning: 188 },
  { month: 'Jul', new: 91, returning: 205 },
]
const planDist = [
  { name: 'Basic', value: 35, color: '#0EA5E9' },
  { name: 'Premium', value: 42, color: '#10B981' },
  { name: 'Elite', value: 23, color: '#8B5CF6' },
]
const retentionData = [
  { month: 'Jan', rate: 82 }, { month: 'Feb', rate: 79 }, { month: 'Mar', rate: 85 },
  { month: 'Apr', rate: 81 }, { month: 'May', rate: 88 }, { month: 'Jun', rate: 86 }, { month: 'Jul', rate: 91 },
]
const kpiCards = [
  { label: 'Avg Revenue/Member', value: '₹4,820', change: '+12%', color: '#10B981' },
  { label: 'Member Retention Rate', value: '87.4%', change: '+3.2%', color: '#0EA5E9' },
  { label: 'Churn Rate', value: '5.6%', change: '-1.4%', color: '#8B5CF6' },
  { label: 'New Members (Jul)', value: '91', change: '+10.9%', color: '#F59E0B' },
]
const trainerContrib = [
  { name: 'Marcus R.', revenue: 182000, classes: 48, rating: 4.9 },
  { name: 'Aisha P.', revenue: 156000, classes: 42, rating: 4.7 },
  { name: 'James T.', revenue: 134000, classes: 36, rating: 4.8 },
  { name: 'Sophia K.', revenue: 112000, classes: 30, rating: 4.6 },
  { name: 'Raj M.', revenue: 98000, classes: 28, rating: 4.5 },
]
const classPopularity = [
  { name: 'CrossFit', attendance: 97 }, { name: 'Yoga', attendance: 90 },
  { name: 'Zumba', attendance: 87 }, { name: 'Spinning', attendance: 82 }, { name: 'Boxing', attendance: 75 },
]
const peakHours = [
  { hour: '5AM', count: 12 }, { hour: '6AM', count: 48 }, { hour: '7AM', count: 82 },
  { hour: '8AM', count: 65 }, { hour: '9AM', count: 45 }, { hour: '10AM', count: 38 },
  { hour: '11AM', count: 28 }, { hour: '12PM', count: 22 }, { hour: '1PM', count: 18 },
  { hour: '2PM', count: 14 }, { hour: '3PM', count: 25 }, { hour: '4PM', count: 42 },
  { hour: '5PM', count: 68 }, { hour: '6PM', count: 95 }, { hour: '7PM', count: 88 },
  { hour: '8PM', count: 72 }, { hour: '9PM', count: 35 }, { hour: '10PM', count: 12 },
]

export default function AdminAnalyticsPage() {
  const D = useAdminTheme()
  const [period, setPeriod] = useState('Monthly')

  const gridColor = D.isDark ? 'rgba(255,255,255,0.06)' : '#F1F5F9'
  const tickColor = D.isDark ? '#64748B' : '#94A3B8'
  const tooltipStyle = {
    borderRadius: '10px',
    border: `1px solid ${D.borderMd}`,
    background: D.isDark ? '#1E293B' : '#fff',
    color: D.text,
    fontSize: '12px',
  }

  function ChartCard({ title, subtitle, children }) {
    return (
      <div style={{ ...D.cardFlat, padding: '22px' }}>
        <div style={{ marginBottom: '16px' }}>
          <h3 style={{ margin: 0, fontSize: '14px', fontWeight: 700, color: D.text }}>{title}</h3>
          {subtitle && <p style={{ margin: '3px 0 0', fontSize: '12px', color: D.muted }}>{subtitle}</p>}
        </div>
        {children}
      </div>
    )
  }

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: D.text, margin: 0 }}>Analytics</h1>
          <p style={{ fontSize: '13px', color: D.muted, marginTop: '4px' }}>Comprehensive insights into gym performance</p>
        </div>
        <div style={{ display: 'flex', gap: '4px', background: D.isDark ? '#0F172A' : '#F1F5F9', borderRadius: '10px', padding: '3px' }}>
          {['Daily', 'Weekly', 'Monthly', 'Yearly'].map(p => (
            <button key={p} onClick={() => setPeriod(p)} style={{ padding: '6px 14px', borderRadius: '8px', border: 'none', fontSize: '12.5px', fontWeight: 600, cursor: 'pointer', background: period === p ? (D.isDark ? '#1E293B' : '#fff') : 'transparent', color: period === p ? D.text : D.muted, boxShadow: period === p ? '0 1px 3px rgba(0,0,0,0.12)' : 'none', transition: 'all 0.15s' }}>{p}</button>
          ))}
        </div>
      </div>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '14px', marginBottom: '22px' }}>
        {kpiCards.map(k => (
          <div key={k.label} style={{ ...D.card, padding: '18px' }}>
            <div style={{ fontSize: '11.5px', color: D.muted, fontWeight: 500, marginBottom: '6px' }}>{k.label}</div>
            <div style={{ fontSize: '24px', fontWeight: 800, color: D.text, marginBottom: '6px' }}>{k.value}</div>
            <div style={{
              fontSize: '12px', fontWeight: 600,
              color: k.change.startsWith('-') ? '#EF4444' : '#10B981',
              background: k.change.startsWith('-') ? (D.isDark ? 'rgba(239,68,68,0.15)' : '#FEF2F2') : (D.isDark ? 'rgba(16,185,129,0.15)' : '#ECFDF5'),
              display: 'inline-block', padding: '2px 8px', borderRadius: '20px'
            }}>
              {k.change} vs last month
            </div>
          </div>
        ))}
      </div>

      {/* Revenue vs Target */}
      <div style={{ marginBottom: '18px' }}>
        <ChartCard title="Revenue vs Target" subtitle="Monthly comparison of actual revenue against targets">
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="aRevGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={D.isDark ? 0.35 : 0.2} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="aTargGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0EA5E9" stopOpacity={D.isDark ? 0.2 : 0.1} />
                  <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v / 1000}k`} />
              <Tooltip formatter={v => `₹${v.toLocaleString()}`} contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: '12px', color: D.muted }} />
              <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#10B981" strokeWidth={2.5} fill="url(#aRevGrad)" dot={false} />
              <Area type="monotone" dataKey="target" name="Target" stroke="#0EA5E9" strokeWidth={2} strokeDasharray="5 3" fill="url(#aTargGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* User Growth + Plan Distribution */}
      <div className="admin-grid-2-1" style={{ marginBottom: '18px' }}>
        <ChartCard title="User Growth" subtitle="New vs returning members per month">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={userGrowth} barSize={12}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: '12px', color: D.muted }} />
              <Bar dataKey="new" name="New Members" fill="#10B981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="returning" name="Returning" fill="#0EA5E9" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Plan Distribution" subtitle="Members by plan type">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={planDist} cx="50%" cy="50%" innerRadius={55} outerRadius={80} dataKey="value" paddingAngle={3}>
                {planDist.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={(v) => `${v}%`} contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '14px' }}>
            {planDist.map(p => (
              <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11.5px', color: D.muted }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: p.color, flexShrink: 0 }} />
                {p.name} ({p.value}%)
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Retention Rate */}
      <div style={{ marginBottom: '18px' }}>
        <ChartCard title="Member Retention Rate" subtitle="Monthly retention percentage trend">
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={retentionData}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} />
              <YAxis domain={[70, 100]} tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
              <Tooltip formatter={v => `${v}%`} contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="rate" name="Retention Rate" stroke="#8B5CF6" strokeWidth={2.5} dot={{ fill: '#8B5CF6', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Trainer Revenue */}
      <div style={{ marginBottom: '18px' }}>
        <ChartCard title="Trainer Revenue Contribution" subtitle="Revenue generated per trainer this month">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={trainerContrib} layout="vertical" barSize={14}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v / 1000}k`} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: D.isDark ? '#94A3B8' : '#475569' }} axisLine={false} tickLine={false} width={70} />
              <Tooltip formatter={v => `₹${v.toLocaleString()}`} contentStyle={tooltipStyle} />
              <Bar dataKey="revenue" name="Revenue" fill="#10B981" radius={[0, 5, 5, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Class Popularity + Peak Hours */}
      <div className="admin-grid-1-1" style={{ marginBottom: '18px' }}>
        <ChartCard title="Class Popularity" subtitle="Attendance rate by class type">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={classPopularity} barSize={18}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: tickColor }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
              <Tooltip formatter={v => `${v}%`} contentStyle={tooltipStyle} />
              <Bar dataKey="attendance" name="Fill Rate %" fill="#8B5CF6" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Peak Gym Hours" subtitle="Hourly member traffic — today">
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={peakHours}>
              <defs>
                <linearGradient id="peakGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F59E0B" stopOpacity={D.isDark ? 0.4 : 0.25} />
                  <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="hour" tick={{ fontSize: 9, fill: tickColor }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="count" name="Members" stroke="#F59E0B" strokeWidth={2.5} fill="url(#peakGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: '8px', marginTop: '8px', flexWrap: 'wrap' }}>
            {[{ label: 'Peak Hour', value: '6–8 PM', color: '#F59E0B' }, { label: 'Avg/Hour', value: '43', color: '#10B981' }, { label: 'Busiest Day', value: 'Saturday', color: '#8B5CF6' }].map(s => (
              <div key={s.label} style={{ flex: 1, minWidth: '80px', ...D.row, borderRadius: '8px', padding: '8px 10px', textAlign: 'center' }}>
                <div style={{ fontSize: '10.5px', color: D.muted, marginBottom: '2px' }}>{s.label}</div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: s.color }}>{s.value}</div>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>
    </div>
  )
}
