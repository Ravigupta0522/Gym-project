import { useState, useEffect } from 'react'
import { FileText, Download, TrendingUp, Users, DollarSign, UserCheck, BarChart2, Printer } from 'lucide-react'
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import { useAdminTheme } from '../utils/adminDark'
import { reportsAPI, paymentsAPI, contactAPI } from '../../services/api'
import toast from 'react-hot-toast'

const reportTypes = [
  { id: 'revenue', label: 'Revenue Report', icon: DollarSign, color: '#10B981', desc: 'Total income, expenses & profit analysis' },
  { id: 'attendance', label: 'Attendance Report', icon: Users, color: '#0EA5E9', desc: 'Daily, weekly, and monthly attendance data' },
  { id: 'membership', label: 'Membership Report', icon: UserCheck, color: '#8B5CF6', desc: 'Plan breakdown, renewals & expirations' },
  { id: 'trainer', label: 'Trainer Report', icon: UserCheck, color: '#F59E0B', desc: 'Performance, classes & revenue by trainer' },
  { id: 'payment', label: 'Payment Report', icon: DollarSign, color: '#EF4444', desc: 'Payments, refunds & pending collections' },
  { id: 'growth', label: 'Growth Report', icon: TrendingUp, color: '#14B8A6', desc: 'Member growth, churn & retention rates' },
]

function Card({ children, style = {} }) {
  const D = useAdminTheme()
  return (
    <div style={{ ...D.card, padding: '20px', ...style }}>
      {children}
    </div>
  )
}

function ExportButtons({ type }) {
  const D = useAdminTheme()
  const handleExport = (format) => {
    try {
      if (format === 'PDF') {
        if (type === 'contact') {
          contactAPI.exportPDF();
          toast.success('Contacts PDF download started');
        } else {
          paymentsAPI.exportPDF();
          toast.success('Payments PDF download started');
        }
      } else if (format === 'CSV' || format === 'Excel') {
        if (type === 'contact') {
          contactAPI.exportCSV();
          toast.success('Contacts CSV download started');
        } else {
          paymentsAPI.exportCSV();
          toast.success('Payments CSV download started');
        }
      }
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Export fail ho gaya');
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {[
        { label: 'PDF', color: '#EF4444' },
        { label: 'Excel', color: '#059669' },
        { label: 'CSV', color: '#0284C7' },
      ].map(b => (
        <button 
          key={b.label} 
          onClick={() => handleExport(b.label)}
          style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '7px 14px', borderRadius: '8px', border: 'none', background: D.statusBg(b.color), color: b.color, fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
        >
          <Download size={13} /> {b.label}
        </button>
      ))}
      <button 
        onClick={() => window.print()}
        style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '7px 14px', borderRadius: '8px', border: 'none', ...D.btn, fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
      >
        <Printer size={13} /> Print
      </button>
    </div>
  )
}

export default function AdminReportsPage() {
  const D = useAdminTheme()
  const [activeReport, setActiveReport] = useState('revenue')
  const [period, setPeriod] = useState('Monthly')
  const [loading, setLoading] = useState(true)

  // Dynamic state loaded from Mongoose API
  const [revenueMonthly, setRevenueMonthly] = useState([
    { month: 'Jan', revenue: 420000, expenses: 180000, profit: 240000 },
    { month: 'Feb', revenue: 380000, expenses: 160000, profit: 220000 },
    { month: 'Mar', revenue: 510000, expenses: 200000, profit: 310000 },
    { month: 'Apr', revenue: 470000, expenses: 190000, profit: 280000 },
    { month: 'May', revenue: 630000, expenses: 220000, profit: 410000 },
    { month: 'Jun', revenue: 580000, expenses: 210000, profit: 370000 },
    { month: 'Jul', revenue: 720000, expenses: 250000, profit: 470000 },
  ])
  const [revenueCards, setRevenueCards] = useState([
    { label: 'Total Revenue', value: '₹37.1L', sub: '7 months', color: '#10B981' },
    { label: 'Total Expenses', value: '₹14.3L', sub: '7 months', color: '#EF4444' },
    { label: 'Net Profit', value: '₹22.8L', sub: '61.5% margin', color: '#0EA5E9' },
    { label: 'Best Month', value: 'July', sub: '₹7.2L revenue', color: '#8B5CF6' },
  ])
  const [attendanceMonthly, setAttendanceMonthly] = useState([
    { month: 'Jan', members: 3240, trainers: 248 },
    { month: 'Feb', members: 2988, trainers: 230 },
    { month: 'Mar', members: 3615, trainers: 270 },
    { month: 'Apr', members: 3420, trainers: 255 },
    { month: 'May', members: 3960, trainers: 280 },
    { month: 'Jun', members: 3780, trainers: 265 },
    { month: 'Jul', members: 4200, trainers: 290 },
  ])
  const [attendanceCards, setAttendanceCards] = useState([
    { label: 'Total Check-ins', value: '25,203', sub: '7 months total', color: '#10B981' },
    { label: 'Daily Average', value: '142', sub: 'members/day', color: '#0EA5E9' },
    { label: 'Peak Day', value: 'Saturday', sub: 'avg 190 members', color: '#8B5CF6' },
    { label: 'Trainer Days', value: '1,838', sub: '7 months total', color: '#F59E0B' },
  ])
  const [membershipBreakdown, setMembershipBreakdown] = useState([
    { name: 'Elite', value: 83, color: '#10B981' },
    { name: 'Premium', value: 140, color: '#0EA5E9' },
    { name: 'Basic', value: 205, color: '#8B5CF6' },
  ])
  const [membershipSummary, setMembershipSummary] = useState([
    { label: 'Total Active', value: '428 members', color: '#10B981' },
    { label: 'Renewals This Month', value: '86 members', color: '#0EA5E9' },
    { label: 'Expiring This Week', value: '15 members', color: '#F59E0B' },
    { label: 'Expired (Not Renewed)', value: '23 members', color: '#EF4444' },
    { label: 'New This Month', value: '34 members', color: '#8B5CF6' },
  ])
  const [trainerPerformance, setTrainerPerformance] = useState([
    { name: 'Mike T.', classes: 48, members: 124, revenue: 182000, rating: 4.9 },
    { name: 'Priya K.', classes: 42, members: 108, revenue: 156000, rating: 4.8 },
    { name: 'Lisa R.', classes: 36, members: 92, revenue: 134000, rating: 4.7 },
    { name: 'Raj S.', classes: 30, members: 78, revenue: 112000, rating: 4.6 },
    { name: 'Ana M.', classes: 28, members: 68, revenue: 98000, rating: 4.5 },
  ])

  useEffect(() => {
    const loadReportData = async () => {
      try {
        setLoading(true)
        const response = await reportsAPI.getReports()
        if (response.data && response.data.success) {
          const { data } = response.data
          if (data.revenueMonthly) setRevenueMonthly(data.revenueMonthly)
          if (data.revenueCards) setRevenueCards(data.revenueCards)
          if (data.attendanceMonthly) setAttendanceMonthly(data.attendanceMonthly)
          if (data.attendanceCards) setAttendanceCards(data.attendanceCards)
          if (data.membershipBreakdown) setMembershipBreakdown(data.membershipBreakdown)
          if (data.membershipSummary) setMembershipSummary(data.membershipSummary)
          if (data.trainerPerformance) setTrainerPerformance(data.trainerPerformance)
        }
      } catch (err) {
        console.error('Reports fetch error:', err)
        toast.error('Reports data load nahi ho paya')
      } finally {
        setLoading(false)
      }
    }
    loadReportData()
  }, [])

  const report = reportTypes.find(r => r.id === activeReport)

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: D.text, margin: 0 }}>Reports</h1>
          <p style={{ fontSize: '13px', color: D.muted, marginTop: '4px' }}>Generate and export comprehensive business reports</p>
        </div>
        <ExportButtons type={activeReport} />
      </div>

      {/* Report Type Selector */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '12px', marginBottom: '24px' }}>
        {reportTypes.map(r => (
          <button key={r.id} onClick={() => setActiveReport(r.id)} style={{
            display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 16px', borderRadius: '14px',
            border: `2px solid ${activeReport === r.id ? r.color : D.border}`,
            background: activeReport === r.id ? D.statusBg(r.color) : D.card.background,
            cursor: 'pointer', transition: 'all 0.2s', textAlign: 'left',
          }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: D.statusBg(r.color), display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <r.icon size={18} color={r.color} />
            </div>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 700, color: D.text, marginBottom: '2px' }}>{r.label}</div>
              <div style={{ fontSize: '11px', color: D.muted, lineHeight: 1.3 }}>{r.desc}</div>
            </div>
          </button>
        ))}
      </div>

      {/* Period selector */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-4">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <h2 style={{ fontSize: '16px', fontWeight: 700, color: D.text, margin: 0 }}>{report?.label}</h2>
          {loading && <span style={{ fontSize: '12px', color: D.muted, animation: 'pulse 1.5s infinite' }}>(Updating live...)</span>}
        </div>
        <div style={{ display: 'flex', gap: '4px', background: D.sectionBg, borderRadius: '10px', padding: '3px' }}>
          {['Weekly', 'Monthly', 'Yearly'].map(p => (
            <button key={p} onClick={() => setPeriod(p)} style={{ padding: '6px 14px', borderRadius: '8px', border: 'none', fontSize: '12.5px', fontWeight: 600, cursor: 'pointer', background: period === p ? (D.isDark ? '#1E293B' : '#fff') : 'transparent', color: period === p ? D.text : D.muted, boxShadow: period === p ? (D.isDark ? '0 4px 12px rgba(0,0,0,0.25)' : '0 1px 3px rgba(0,0,0,0.08)') : 'none', transition: 'all 0.15s' }}>{p}</button>
          ))}
        </div>
      </div>

      {/* Summary Cards */}
      {activeReport === 'revenue' && (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '14px', marginBottom: '20px' }}>
            {revenueCards.map(s => (
              <Card key={s.label} style={{ borderLeft: `4px solid ${s.color}` }}>
                <div style={{ fontSize: '11px', color: D.muted, fontWeight: 600, textTransform: 'uppercase', marginBottom: '4px' }}>{s.label}</div>
                <div style={{ fontSize: '22px', fontWeight: 700, color: D.text, marginBottom: '2px' }}>{s.value}</div>
                <div style={{ fontSize: '11.5px', color: s.color, fontWeight: 600 }}>{s.sub}</div>
              </Card>
            ))}
          </div>
          <Card>
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-4">
              <h3 style={{ fontSize: '14px', fontWeight: 700, color: D.text, margin: 0 }}>Revenue vs Expenses vs Profit</h3>
              <ExportButtons type="revenue" />
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={revenueMonthly}>
                <defs>
                  <linearGradient id="revGr" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10B981" stopOpacity={0.2} /><stop offset="95%" stopColor="#10B981" stopOpacity={0} /></linearGradient>
                  <linearGradient id="profGr" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.2} /><stop offset="95%" stopColor="#0EA5E9" stopOpacity={0} /></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={D.isDark ? '#334155' : '#F1F5F9'} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: D.muted }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: D.muted }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v / 1000}k`} />
                <Tooltip formatter={v => `₹${v.toLocaleString()}`} contentStyle={{ background: D.card.background, borderRadius: '10px', border: `1px solid ${D.border}`, color: D.text, fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '12px', color: D.text }} />
                <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#10B981" strokeWidth={2.5} fill="url(#revGr)" />
                <Area type="monotone" dataKey="profit" name="Profit" stroke="#0EA5E9" strokeWidth={2.5} fill="url(#profGr)" />
                <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#EF4444" strokeWidth={2} fill="none" strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </>
      )}

      {activeReport === 'attendance' && (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '14px', marginBottom: '20px' }}>
            {attendanceCards.map(s => (
              <Card key={s.label} style={{ borderLeft: `4px solid ${s.color}` }}>
                <div style={{ fontSize: '11px', color: D.muted, fontWeight: 600, textTransform: 'uppercase', marginBottom: '4px' }}>{s.label}</div>
                <div style={{ fontSize: '22px', fontWeight: 700, color: D.text, marginBottom: '2px' }}>{s.value}</div>
                <div style={{ fontSize: '11.5px', color: s.color, fontWeight: 600 }}>{s.sub}</div>
              </Card>
            ))}
          </div>
          <Card>
            <h3 style={{ fontSize: '14px', fontWeight: 700, color: D.text, margin: '0 0 16px' }}>Monthly Attendance Trend</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={attendanceMonthly} barSize={22}>
                <CartesianGrid strokeDasharray="3 3" stroke={D.isDark ? '#334155' : '#F1F5F9'} vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: D.muted }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: D.muted }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: D.card.background, borderRadius: '10px', border: `1px solid ${D.border}`, color: D.text, fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '12px', color: D.text }} />
                <Bar dataKey="members" name="Member Check-ins" fill="#10B981" radius={[5, 5, 0, 0]} />
                <Bar dataKey="trainers" name="Trainer Days" fill="#0EA5E9" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </>
      )}

      {activeReport === 'membership' && (
        <>
          <div className="admin-grid-1-1">
            <Card>
              <h3 style={{ fontSize: '14px', fontWeight: 700, color: D.text, margin: '0 0 20px' }}>Plan Distribution</h3>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={membershipBreakdown} cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={4} dataKey="value">
                    {membershipBreakdown.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: D.card.background, borderRadius: '10px', border: `1px solid ${D.border}`, color: D.text, fontSize: '12px' }} />
                  <Legend wrapperStyle={{ fontSize: '12px', color: D.text }} />
                </PieChart>
              </ResponsiveContainer>
            </Card>
            <Card>
              <h3 style={{ fontSize: '14px', fontWeight: 700, color: D.text, margin: '0 0 16px' }}>Membership Summary</h3>
              {membershipSummary.map(item => (
                <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: D.divider, alignItems: 'center' }}>
                  <span style={{ fontSize: '12.5px', color: D.textSub }}>{item.label}</span>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: item.color }}>{item.value}</span>
                </div>
              ))}
            </Card>
          </div>
        </>
      )}

      {activeReport === 'trainer' && (
        <Card>
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-4">
            <h3 style={{ fontSize: '14px', fontWeight: 700, color: D.text, margin: 0 }}>Trainer Performance Report</h3>
            <ExportButtons type="trainer" />
          </div>
          <div className="admin-table-container">
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '650px' }}>
              <thead style={{ background: D.isDark ? 'rgba(15,23,42,0.6)' : '#F8FAFC' }}>
                <tr>
                  {['Trainer', 'Classes Conducted', 'Members Trained', 'Revenue Generated', 'Rating'].map(h => (
                    <th key={h} style={{ textAlign: 'left', padding: '10px 14px', fontSize: '10.5px', color: D.muted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: D.divider }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {trainerPerformance.map((t, i) => (
                  <tr key={t.name} style={{ borderBottom: D.divider, transition: 'background 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.background = D.isDark ? 'rgba(16,185,129,0.06)' : '#FAFBFC'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '12px 14px' }}>
                      <div style={{ display: 'flex', className: 'items-center', gap: '10px' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: t.color || '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '11px', fontWeight: 700 }}>{t.name.split(' ').map(w=>w[0]).join('')}</div>
                        <span style={{ fontSize: '13px', fontWeight: 600, color: D.text, marginLeft: '8px' }}>{t.name}</span>
                      </div>
                    </td>
                    <td style={{ padding: '12px 14px', fontSize: '13px', fontWeight: 700, color: D.text }}>{t.classes}</td>
                    <td style={{ padding: '12px 14px', fontSize: '13px', color: D.textSub }}>{t.members}</td>
                    <td style={{ padding: '12px 14px', fontSize: '13px', fontWeight: 700, color: '#10B981' }}>₹{t.revenue.toLocaleString()}</td>
                    <td style={{ padding: '12px 14px' }}>
                      <span style={{ background: D.statusBg('#F59E0B'), color: '#D97706', padding: '3px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 700 }}>⭐ {t.rating}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {(activeReport === 'payment' || activeReport === 'growth') && (
        <Card style={{ padding: '48px', textAlign: 'center' }}>
          <div style={{ fontSize: '40px', marginBottom: '12px' }}>{activeReport === 'payment' ? '💳' : '📈'}</div>
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: D.text, margin: '0 0 8px' }}>{report?.label}</h3>
          <p style={{ fontSize: '13px', color: D.muted, margin: '0 0 20px' }}>Select a date range to generate this report</p>
          <button 
            onClick={() => handleExport(activeReport === 'payment' ? 'PDF' : 'CSV')}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'linear-gradient(135deg,#10B981,#059669)', color: '#fff', border: 'none', borderRadius: '10px', padding: '10px 20px', fontSize: '13.5px', fontWeight: 600, cursor: 'pointer' }}
          >
            <Download size={16} /> Export {report?.label}
          </button>
        </Card>
      )}
    </div>
  )
}
