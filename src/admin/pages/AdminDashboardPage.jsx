import { useState, useEffect, useRef } from 'react'
import {
  Users, UserCheck, Dumbbell, DollarSign, TrendingUp, CreditCard,
  ArrowUpRight, ArrowDownRight, Eye, MoreVertical, Plus, UserPlus,
  ClipboardList, FileText, Receipt, Bell, CheckCircle2, AlertTriangle,
  Clock, Zap, Calendar, Sparkles, Activity, RefreshCw, BarChart2
} from 'lucide-react'
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import { useNavigate } from 'react-router-dom'
import { useAdminTheme } from '../utils/adminDark'

// ─── Sample Data ───────────────────────────────────────────────────
const revenueData = [
  { month: 'Jan', revenue: 42000, expenses: 18000 },
  { month: 'Feb', revenue: 38000, expenses: 16000 },
  { month: 'Mar', revenue: 51000, expenses: 20000 },
  { month: 'Apr', revenue: 47000, expenses: 19000 },
  { month: 'May', revenue: 63000, expenses: 22000 },
  { month: 'Jun', revenue: 58000, expenses: 21000 },
  { month: 'Jul', revenue: 72000, expenses: 25000 },
]

const membershipData = [
  { month: 'Jan', basic: 120, premium: 80, elite: 40 },
  { month: 'Feb', basic: 132, premium: 88, elite: 46 },
  { month: 'Mar', basic: 141, premium: 95, elite: 52 },
  { month: 'Apr', basic: 155, premium: 102, elite: 58 },
  { month: 'May', basic: 178, premium: 115, elite: 67 },
  { month: 'Jun', basic: 190, premium: 128, elite: 75 },
  { month: 'Jul', basic: 205, premium: 140, elite: 83 },
]

const attendanceData = [
  { day: 'Mon', morning: 45, evening: 72 },
  { day: 'Tue', morning: 52, evening: 65 },
  { day: 'Wed', morning: 61, evening: 80 },
  { day: 'Thu', morning: 48, evening: 69 },
  { day: 'Fri', morning: 70, evening: 90 },
  { day: 'Sat', morning: 88, evening: 55 },
  { day: 'Sun', morning: 40, evening: 38 },
]

const recentMembers = [
  { id: 'M001', name: 'Alex Johnson', plan: 'Elite', joined: 'Jun 28, 2025', status: 'Active', avatar: 'AJ' },
  { id: 'M002', name: 'Sarah Mitchell', plan: 'Premium', joined: 'Jun 25, 2025', status: 'Active', avatar: 'SM' },
  { id: 'M003', name: 'David Chen', plan: 'Basic', joined: 'Jun 22, 2025', status: 'Pending', avatar: 'DC' },
  { id: 'M004', name: 'Emma Wilson', plan: 'Premium', joined: 'Jun 20, 2025', status: 'Active', avatar: 'EW' },
  { id: 'M005', name: 'Ryan Parker', plan: 'Elite', joined: 'Jun 18, 2025', status: 'Inactive', avatar: 'RP' },
]

const recentPayments = [
  { id: 'P1021', member: 'Alex Johnson', amount: '₹8,999', plan: 'Elite', date: 'Jun 28', status: 'Paid' },
  { id: 'P1020', member: 'Sarah Mitchell', amount: '₹4,999', plan: 'Premium', date: 'Jun 25', status: 'Paid' },
  { id: 'P1019', member: 'David Chen', amount: '₹1,999', plan: 'Basic', date: 'Jun 22', status: 'Pending' },
  { id: 'P1018', member: 'Emma Wilson', amount: '₹4,999', plan: 'Premium', date: 'Jun 20', status: 'Paid' },
  { id: 'P1017', member: 'Ryan Parker', amount: '₹8,999', plan: 'Elite', date: 'Jun 18', status: 'Failed' },
]

const activityTimeline = [
  { type: 'member', icon: UserPlus, color: '#10B981', bg: '#ECFDF5', text: 'Priya Sharma joined as Premium member', time: '5 min ago' },
  { type: 'payment', icon: DollarSign, color: '#0EA5E9', bg: '#E0F2FE', text: 'Payment ₹8,999 received from Alex Johnson', time: '18 min ago' },
  { type: 'renewal', icon: RefreshCw, color: '#8B5CF6', bg: '#EDE9FE', text: 'Rahul Gupta renewed Elite membership', time: '42 min ago' },
  { type: 'trainer', icon: UserCheck, color: '#F59E0B', bg: '#FFF7ED', text: 'Mike Torres assigned to CrossFit 6PM batch', time: '1 hr ago' },
  { type: 'class', icon: Dumbbell, color: '#EC4899', bg: '#FDF2F8', text: 'New Zumba class created for Tuesday 8 AM', time: '2 hr ago' },
  { type: 'alert', icon: AlertTriangle, color: '#EF4444', bg: '#FEF2F2', text: '15 memberships expiring this week — action needed', time: '3 hr ago' },
]

const expiringMembers = {
  today: [{ name: 'Arjun Verma', plan: 'Elite' }, { name: 'Neha Singh', plan: 'Premium' }],
  week: [{ name: 'Vikram Das', plan: 'Basic' }, { name: 'Pooja Rao', plan: 'Premium' }, { name: 'Amit Kumar', plan: 'Elite' }],
  month: [{ name: 'Sunita Joshi', plan: 'Premium' }, { name: 'Kiran Bhat', plan: 'Basic' }],
}

const notifications = [
  { icon: UserPlus, color: '#10B981', text: '3 new registrations today', time: '5 min ago', category: 'Registration' },
  { icon: DollarSign, color: '#0EA5E9', text: 'Payment of ₹8,999 received', time: '18 min ago', category: 'Payment' },
  { icon: AlertTriangle, color: '#F59E0B', text: '2 memberships expire today', time: '1 hr ago', category: 'Expiry' },
  { icon: UserCheck, color: '#8B5CF6', text: 'Trainer Mike requested 2-day leave', time: '2 hr ago', category: 'Leave' },
  { icon: Dumbbell, color: '#EC4899', text: 'CrossFit 6PM fully booked', time: '3 hr ago', category: 'Booking' },
  { icon: Bell, color: '#14B8A6', text: 'System backup completed successfully', time: '6 hr ago', category: 'System' },
]

const aiInsights = [
  { icon: TrendingUp, color: '#10B981', text: 'Revenue increased 18% this month — highest in 2025' },
  { icon: AlertTriangle, color: '#F59E0B', text: '15 memberships expire this week — send renewals now' },
  { icon: Dumbbell, color: '#8B5CF6', text: 'CrossFit is currently the most popular class' },
  { icon: Clock, color: '#0EA5E9', text: 'Peak attendance occurs between 6 PM and 8 PM' },
]

// Heatmap data (last 12 weeks × 7 days)
const generateHeatmap = () => {
  const weeks = 15
  const data = []
  for (let w = 0; w < weeks; w++) {
    const week = []
    for (let d = 0; d < 7; d++) {
      const r = Math.random()
      week.push(r < 0.15 ? 0 : r < 0.4 ? 1 : r < 0.65 ? 2 : r < 0.85 ? 3 : 4)
    }
    data.push(week)
  }
  return data
}
const heatmapData = generateHeatmap()
const heatColors = ['#F1F5F9', '#BBF7D0', '#6EE7B7', '#34D399', '#059669']
const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

// Calendar
const calendarEvents = [
  { date: 5, label: 'CrossFit', color: '#10B981' },
  { date: 8, label: 'Yoga', color: '#8B5CF6' },
  { date: 10, label: '3 Renewals', color: '#F59E0B' },
  { date: 12, label: 'Gym Event', color: '#0EA5E9' },
  { date: 15, label: 'Zumba', color: '#EC4899' },
  { date: 18, label: '5 Renewals', color: '#F59E0B' },
  { date: 20, label: 'Mike Leave', color: '#EF4444' },
  { date: 22, label: 'CrossFit', color: '#10B981' },
  { date: 25, label: 'Trainer Meet', color: '#0EA5E9' },
  { date: 28, label: '8 Renewals', color: '#F59E0B' },
]

// ─── Stat Card ──────────────────────────────────────────────────
function StatCard({ icon: Icon, label, value, change, positive, gradient, iconBg, D }) {
  return (
    <div style={{
      ...D.card,
      padding: '22px',
      display: 'flex', flexDirection: 'column', gap: '12px',
      position: 'relative', overflow: 'hidden',
      transition: 'transform 0.2s, box-shadow 0.2s', cursor: 'default',
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = D.isDark ? '0 0 0 1px rgba(16,185,129,0.3), 0 16px 40px rgba(0,0,0,0.5)' : '0 4px 8px rgba(0,0,0,0.06), 0 16px 40px rgba(0,0,0,0.08)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = D.isDark ? '0 0 0 1px rgba(16,185,129,0.1), 0 8px 32px rgba(0,0,0,0.4)' : '0 1px 3px rgba(0,0,0,0.05), 0 8px 24px rgba(0,0,0,0.05)' }}
    >
      <div style={{ position: 'absolute', top: 0, right: 0, width: '100px', height: '100px', background: gradient, borderRadius: '0 16px 0 80px', opacity: D.isDark ? 0.15 : 0.08 }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={20} color="#fff" />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', fontWeight: 600, color: positive ? '#10B981' : '#EF4444', background: positive ? (D.isDark ? 'rgba(16,185,129,0.15)' : '#ECFDF5') : (D.isDark ? 'rgba(239,68,68,0.15)' : '#FEF2F2'), padding: '3px 8px', borderRadius: '20px' }}>
          {positive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          {change}
        </div>
      </div>
      <div>
        <div style={{ fontSize: '26px', fontWeight: 700, color: D.text, lineHeight: 1.2 }}>{value}</div>
        <div style={{ fontSize: '12.5px', color: D.muted, marginTop: '3px', fontWeight: 500 }}>{label}</div>
      </div>
    </div>
  )
}

// ─── Chart Card ─────────────────────────────────────────────────
function ChartCard({ title, children, D }) {
  return (
    <div style={{ ...D.card, padding: '22px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3 style={{ fontSize: '14px', fontWeight: 700, color: D.text, margin: 0 }}>{title}</h3>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: D.muted }}><MoreVertical size={16} /></button>
      </div>
      {children}
    </div>
  )
}

// ─── Status Badge ────────────────────────────────────────────────
const statusColors = {
  Active: { bg: '#ECFDF5', text: '#059669' },
  Pending: { bg: '#FFF7ED', text: '#D97706' },
  Inactive: { bg: '#F1F5F9', text: '#64748B' },
  Paid: { bg: '#ECFDF5', text: '#059669' },
  Failed: { bg: '#FEF2F2', text: '#DC2626' },
}

function Badge({ status }) {
  const c = statusColors[status] || { bg: '#F1F5F9', text: '#64748B' }
  return (
    <span style={{ background: c.bg, color: c.text, padding: '3px 10px', borderRadius: '20px', fontSize: '11.5px', fontWeight: 600 }}>
      {status}
    </span>
  )
}

// ─── Avatar ──────────────────────────────────────────────────────
const avatarColors = ['#10B981', '#0EA5E9', '#8B5CF6', '#F59E0B', '#EF4444']
function Avatar({ initials, idx }) {
  return (
    <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: avatarColors[idx % avatarColors.length], display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '12px', fontWeight: 700, flexShrink: 0 }}>
      {initials}
    </div>
  )
}

// ─── Stats Data by Period ────────────────────────────────────────
const statsByPeriod = {
  today: [
    { icon: Users, label: 'Total Members', value: '2,847', change: '+3', positive: true, gradient: 'linear-gradient(135deg, #10B981, #059669)', iconBg: 'linear-gradient(135deg, #10B981, #059669)' },
    { icon: UserCheck, label: 'Active Members', value: '142', change: '+5.2%', positive: true, gradient: 'linear-gradient(135deg, #0EA5E9, #0284C7)', iconBg: 'linear-gradient(135deg, #0EA5E9, #0284C7)' },
    { icon: Dumbbell, label: 'Total Trainers', value: '24', change: '+0', positive: true, gradient: 'linear-gradient(135deg, #8B5CF6, #7C3AED)', iconBg: 'linear-gradient(135deg, #8B5CF6, #7C3AED)' },
    { icon: DollarSign, label: "Today's Revenue", value: '₹28,400', change: '+11.2%', positive: true, gradient: 'linear-gradient(135deg, #F59E0B, #D97706)', iconBg: 'linear-gradient(135deg, #F59E0B, #D97706)' },
    { icon: TrendingUp, label: 'New Registrations', value: '3', change: '+50%', positive: true, gradient: 'linear-gradient(135deg, #EC4899, #DB2777)', iconBg: 'linear-gradient(135deg, #EC4899, #DB2777)' },
    { icon: CreditCard, label: 'Active Memberships', value: '1,943', change: '-1.2%', positive: false, gradient: 'linear-gradient(135deg, #14B8A6, #0D9488)', iconBg: 'linear-gradient(135deg, #14B8A6, #0D9488)' },
  ],
  week: [
    { icon: Users, label: 'Total Members', value: '2,847', change: '+18', positive: true, gradient: 'linear-gradient(135deg, #10B981, #059669)', iconBg: 'linear-gradient(135deg, #10B981, #059669)' },
    { icon: UserCheck, label: 'Active Members', value: '1,920', change: '+6.8%', positive: true, gradient: 'linear-gradient(135deg, #0EA5E9, #0284C7)', iconBg: 'linear-gradient(135deg, #0EA5E9, #0284C7)' },
    { icon: Dumbbell, label: 'Total Trainers', value: '24', change: '+1', positive: true, gradient: 'linear-gradient(135deg, #8B5CF6, #7C3AED)', iconBg: 'linear-gradient(135deg, #8B5CF6, #7C3AED)' },
    { icon: DollarSign, label: 'Weekly Revenue', value: '₹1.8L', change: '+14.5%', positive: true, gradient: 'linear-gradient(135deg, #F59E0B, #D97706)', iconBg: 'linear-gradient(135deg, #F59E0B, #D97706)' },
    { icon: TrendingUp, label: 'New Registrations', value: '42', change: '+18.3%', positive: true, gradient: 'linear-gradient(135deg, #EC4899, #DB2777)', iconBg: 'linear-gradient(135deg, #EC4899, #DB2777)' },
    { icon: CreditCard, label: 'Active Memberships', value: '1,943', change: '-2.1%', positive: false, gradient: 'linear-gradient(135deg, #14B8A6, #0D9488)', iconBg: 'linear-gradient(135deg, #14B8A6, #0D9488)' },
  ],
  month: [
    { icon: Users, label: 'Total Members', value: '2,847', change: '+12.5%', positive: true, gradient: 'linear-gradient(135deg, #10B981, #059669)', iconBg: 'linear-gradient(135deg, #10B981, #059669)' },
    { icon: UserCheck, label: 'Active Members', value: '2,301', change: '+8.2%', positive: true, gradient: 'linear-gradient(135deg, #0EA5E9, #0284C7)', iconBg: 'linear-gradient(135deg, #0EA5E9, #0284C7)' },
    { icon: Dumbbell, label: 'Total Trainers', value: '24', change: '+2', positive: true, gradient: 'linear-gradient(135deg, #8B5CF6, #7C3AED)', iconBg: 'linear-gradient(135deg, #8B5CF6, #7C3AED)' },
    { icon: DollarSign, label: 'Monthly Revenue', value: '₹7.2L', change: '+18.4%', positive: true, gradient: 'linear-gradient(135deg, #F59E0B, #D97706)', iconBg: 'linear-gradient(135deg, #F59E0B, #D97706)' },
    { icon: TrendingUp, label: 'New Registrations', value: '186', change: '+22.1%', positive: true, gradient: 'linear-gradient(135deg, #EC4899, #DB2777)', iconBg: 'linear-gradient(135deg, #EC4899, #DB2777)' },
    { icon: CreditCard, label: 'Active Memberships', value: '1,943', change: '-3.4%', positive: false, gradient: 'linear-gradient(135deg, #14B8A6, #0D9488)', iconBg: 'linear-gradient(135deg, #14B8A6, #0D9488)' },
  ],
  year: [
    { icon: Users, label: 'Total Members', value: '2,847', change: '+38.2%', positive: true, gradient: 'linear-gradient(135deg, #10B981, #059669)', iconBg: 'linear-gradient(135deg, #10B981, #059669)' },
    { icon: UserCheck, label: 'Active Members', value: '2,301', change: '+29.5%', positive: true, gradient: 'linear-gradient(135deg, #0EA5E9, #0284C7)', iconBg: 'linear-gradient(135deg, #0EA5E9, #0284C7)' },
    { icon: Dumbbell, label: 'Total Trainers', value: '24', change: '+8', positive: true, gradient: 'linear-gradient(135deg, #8B5CF6, #7C3AED)', iconBg: 'linear-gradient(135deg, #8B5CF6, #7C3AED)' },
    { icon: DollarSign, label: 'Yearly Revenue', value: '₹68.4L', change: '+42.7%', positive: true, gradient: 'linear-gradient(135deg, #F59E0B, #D97706)', iconBg: 'linear-gradient(135deg, #F59E0B, #D97706)' },
    { icon: TrendingUp, label: 'New Registrations', value: '1,240', change: '+31.6%', positive: true, gradient: 'linear-gradient(135deg, #EC4899, #DB2777)', iconBg: 'linear-gradient(135deg, #EC4899, #DB2777)' },
    { icon: CreditCard, label: 'Active Memberships', value: '1,943', change: '+15.2%', positive: true, gradient: 'linear-gradient(135deg, #14B8A6, #0D9488)', iconBg: 'linear-gradient(135deg, #14B8A6, #0D9488)' },
  ],
}

const periodOptions = [
  { value: 'today', label: 'Today' },
  { value: 'week', label: 'This Week' },
  { value: 'month', label: 'This Month' },
  { value: 'year', label: 'This Year' },
]

// ─── Main Dashboard ──────────────────────────────────────────────
export default function AdminDashboardPage() {
  const navigate = useNavigate()
  const D = useAdminTheme()
  const [aiIdx, setAiIdx] = useState(0)
  const [notifFilter, setNotifFilter] = useState('All')
  const [statsPeriod, setStatsPeriod] = useState('month')
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const stats = statsByPeriod[statsPeriod]

  const quickActions = [
    { label: 'Add Member', icon: UserPlus, color: '#10B981', bg: '#ECFDF5', action: () => navigate('/admin/members') },
    { label: 'Add Trainer', icon: UserCheck, color: '#0EA5E9', bg: '#E0F2FE', action: () => navigate('/admin/trainers') },
    { label: 'Create Plan', icon: CreditCard, color: '#8B5CF6', bg: '#EDE9FE', action: () => navigate('/admin/memberships') },
    { label: 'Add Class', icon: Dumbbell, color: '#F59E0B', bg: '#FFF7ED', action: () => navigate('/admin/classes') },
    { label: 'Generate Invoice', icon: FileText, color: '#EC4899', bg: '#FDF2F8', action: () => navigate('/admin/payments') },
    { label: 'Record Payment', icon: Receipt, color: '#14B8A6', bg: '#F0FDFA', action: () => navigate('/admin/payments') },
  ]

  const todayStats = [
    { label: "Today's Check-ins", value: '142', icon: CheckCircle2, color: '#10B981' },
    { label: "Today's Revenue", value: '₹28,400', icon: DollarSign, color: '#0EA5E9' },
    { label: 'New Members Today', value: '3', icon: UserPlus, color: '#8B5CF6' },
    { label: 'Classes Running Now', value: '2', icon: Activity, color: '#F59E0B' },
    { label: 'Expiring Memberships', value: '15', icon: AlertTriangle, color: '#EF4444' },
    { label: 'Pending Payments', value: '₹42,000', icon: Clock, color: '#EC4899' },
  ]

  const notifCategories = ['All', 'Registration', 'Payment', 'Expiry', 'Leave', 'Booking', 'System']
  const filteredNotifs = notifFilter === 'All' ? notifications : notifications.filter(n => n.category === notifFilter)

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: D.text, margin: 0 }}>Dashboard Overview</h1>
          <p style={{ fontSize: '13px', color: D.muted, marginTop: '4px' }}>Welcome back, Admin! Here's what's happening today.</p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <div style={{ background: D.isDark ? 'rgba(16,185,129,0.15)' : '#ECFDF5', border: D.isDark ? '1px solid rgba(16,185,129,0.3)' : '1px solid #BBF7D0', borderRadius: '10px', padding: '8px 14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10B981', display: 'inline-block' }} />
            <span style={{ fontSize: '12.5px', color: '#059669', fontWeight: 700 }}>Gym Open · 142 check-ins today</span>
          </div>
        </div>
      </div>

      {/* ── Quick Actions ─────────────────────────────────────────── */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <Zap size={16} color="#F59E0B" />
          <h2 style={{ fontSize: '14px', fontWeight: 700, color: D.text, margin: 0 }}>Quick Actions</h2>
        </div>
        <div className="admin-grid-6">
          {quickActions.map(a => (
            <button key={a.label} onClick={a.action} style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
              padding: '16px 10px', borderRadius: '14px',
              border: `1px solid ${D.isDark ? `${a.color}30` : `${a.color}20`}`,
              background: D.isDark ? `${a.color}18` : a.bg,
              cursor: 'pointer', transition: 'all 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 8px 20px ${a.color}25` }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
            >
              <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: a.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <a.icon size={20} color="#fff" />
              </div>
              <span style={{ fontSize: '11.5px', fontWeight: 700, color: D.textSub, textAlign: 'center', lineHeight: 1.3 }}>{a.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ── Today's Overview ──────────────────────────────────────── */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <Activity size={16} color="#0EA5E9" />
          <h2 style={{ fontSize: '14px', fontWeight: 700, color: D.text, margin: 0 }}>Today's Overview</h2>
          <span style={{ fontSize: '11px', color: D.muted, fontWeight: 500 }}>· Live</span>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10B981' }} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '12px' }}>
          {todayStats.map(s => (
            <div key={s.label} style={{ ...D.cardFlat, padding: '16px', boxShadow: D.isDark ? '0 4px 16px rgba(0,0,0,0.3)' : '0 1px 3px rgba(0,0,0,0.04)', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: `${s.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <s.icon size={18} color={s.color} />
              </div>
              <div>
                <div style={{ fontSize: '20px', fontWeight: 700, color: D.text, lineHeight: 1.2 }}>{s.value}</div>
                <div style={{ fontSize: '11px', color: D.muted, fontWeight: 500, marginTop: '2px' }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Grid */}
      <div style={{ marginBottom: '24px' }}>
        {/* Stats Header with Dropdown */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BarChart2 size={16} color="#10B981" />
            <h2 style={{ fontSize: '14px', fontWeight: 700, color: D.text, margin: 0 }}>Key Statistics</h2>
          </div>
          {/* Period Dropdown */}
          <div ref={dropdownRef} style={{ position: 'relative' }}>
            <button
              id="stats-period-dropdown"
              onClick={() => setDropdownOpen(o => !o)}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                ...D.btn, borderRadius: '10px', padding: '7px 14px',
                fontSize: '12.5px', fontWeight: 600,
                cursor: 'pointer', boxShadow: D.isDark ? 'none' : '0 1px 4px rgba(0,0,0,0.06)',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#10B981'; e.currentTarget.style.color = '#059669' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = D.borderMd; e.currentTarget.style.color = D.textSub }}
            >
              <Calendar size={13} />
              {periodOptions.find(p => p.value === statsPeriod)?.label}
              <span style={{ fontSize: '9px', opacity: 0.6, marginLeft: '2px' }}>{dropdownOpen ? '▲' : '▼'}</span>
            </button>
            {dropdownOpen && (
              <div style={{ ...D.dropdown, position: 'absolute', top: 'calc(100% + 6px)', right: 0, zIndex: 100, minWidth: '148px', overflow: 'hidden' }}>
                {periodOptions.map(opt => (
                  <button
                    key={opt.value}
                    id={`stats-period-${opt.value}`}
                    onClick={() => { setStatsPeriod(opt.value); setDropdownOpen(false) }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '8px',
                      width: '100%', padding: '10px 14px', border: 'none',
                      background: statsPeriod === opt.value ? (D.isDark ? 'rgba(16,185,129,0.15)' : '#ECFDF5') : 'transparent',
                      color: statsPeriod === opt.value ? '#059669' : D.textSub,
                      fontSize: '12.5px', fontWeight: statsPeriod === opt.value ? 700 : 500,
                      cursor: 'pointer', textAlign: 'left', transition: 'background 0.15s',
                    }}
                    onMouseEnter={e => { if (statsPeriod !== opt.value) e.currentTarget.style.background = D.isDark ? 'rgba(255,255,255,0.05)' : '#F8FAFC' }}
                    onMouseLeave={e => { if (statsPeriod !== opt.value) e.currentTarget.style.background = 'transparent' }}
                  >
                    {statsPeriod === opt.value && <span style={{ fontSize: '10px' }}>✓</span>}
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '16px' }}>
          {stats.map((s, i) => <StatCard key={i} {...s} D={D} />)}
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="admin-grid-2-1" style={{ marginBottom: '20px' }}>
        <ChartCard title="Revenue Analytics" D={D}>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={D.isDark ? '#1E293B' : '#F1F5F9'} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: D.muted }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: D.muted }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v / 1000}k`} />
              <Tooltip formatter={(v) => `₹${v.toLocaleString()}`} contentStyle={{ borderRadius: '10px', border: `1px solid ${D.borderMd}`, fontSize: '12px', background: D.isDark ? '#1E293B' : '#fff', color: D.text }} />
              <Legend wrapperStyle={{ fontSize: '12px', color: D.muted }} />
              <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#10B981" strokeWidth={2.5} fill="url(#revGrad)" dot={false} />
              <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#0EA5E9" strokeWidth={2.5} fill="url(#expGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Attendance Analytics" D={D}>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={attendanceData} barSize={10}>
              <CartesianGrid strokeDasharray="3 3" stroke={D.isDark ? '#1E293B' : '#F1F5F9'} vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: D.muted }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: D.muted }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '10px', border: `1px solid ${D.borderMd}`, fontSize: '12px', background: D.isDark ? '#1E293B' : '#fff', color: D.text }} />
              <Legend wrapperStyle={{ fontSize: '12px', color: D.muted }} />
              <Bar dataKey="morning" name="Morning" fill="#10B981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="evening" name="Evening" fill="#0EA5E9" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Membership Growth */}
      <div style={{ marginBottom: '20px' }}>
        <ChartCard title="Membership Growth" D={D}>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={membershipData}>
              <CartesianGrid strokeDasharray="3 3" stroke={D.isDark ? '#1E293B' : '#F1F5F9'} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: D.muted }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: D.muted }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '10px', border: `1px solid ${D.borderMd}`, fontSize: '12px', background: D.isDark ? '#1E293B' : '#fff', color: D.text }} />
              <Legend wrapperStyle={{ fontSize: '12px', color: D.muted }} />
              <Line type="monotone" dataKey="basic" name="Basic" stroke={D.isDark ? '#475569' : '#94A3B8'} strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="premium" name="Premium" stroke="#0EA5E9" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="elite" name="Elite" stroke="#10B981" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Tables */}
      <div className="admin-grid-1-1" style={{ marginBottom: '20px' }}>
        {/* Recent Members */}
        <div style={{ ...D.card, padding: '22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: 700, color: D.text, margin: 0 }}>Recent Members</h3>
            <button onClick={() => navigate('/admin/members')} style={{ fontSize: '12px', color: '#10B981', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>View all <Eye size={13} /></button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {recentMembers.map((m, i) => (
              <div key={m.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px', borderRadius: '10px', ...D.row }}>
                <Avatar initials={m.avatar} idx={i} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: D.text }}>{m.name}</div>
                  <div style={{ fontSize: '11px', color: D.muted }}>{m.plan} · {m.joined}</div>
                </div>
                <Badge status={m.status} />
              </div>
            ))}
          </div>
        </div>

        {/* Recent Payments */}
        <div style={{ ...D.card, padding: '22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: 700, color: D.text, margin: 0 }}>Recent Payments</h3>
            <button onClick={() => navigate('/admin/payments')} style={{ fontSize: '12px', color: '#10B981', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>View all <Eye size={13} /></button>
          </div>
          <div className="admin-table-container">
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '400px' }}>
              <thead>
                <tr>
                  {['Member', 'Plan', 'Amount', 'Status'].map(h => (
                    <th key={h} style={{ ...D.tableHeader, textAlign: 'left' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentPayments.map((p, i) => (
                  <tr key={p.id} style={{ ...D.tableRow }}>
                    <td style={{ padding: '10px 0', fontSize: '12.5px', color: D.textSub, fontWeight: 500 }}>{p.member}</td>
                    <td style={{ padding: '10px 0', fontSize: '12px', color: D.muted }}>{p.plan}</td>
                    <td style={{ padding: '10px 0', fontSize: '12.5px', color: D.text, fontWeight: 600 }}>{p.amount}</td>
                    <td style={{ padding: '10px 0' }}><Badge status={p.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ── Membership Expiry Alerts + Recent Activity ─────────────── */}
      <div className="admin-grid-1-1" style={{ marginBottom: '20px' }}>
        {/* Expiry Alerts */}
        <div style={{ ...D.card, padding: '22px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <AlertTriangle size={16} color="#F59E0B" />
            <h3 style={{ fontSize: '14px', fontWeight: 700, color: D.text, margin: 0 }}>Membership Expiry Alerts</h3>
          </div>
          {[
            { label: 'Expiring Today', members: expiringMembers.today, color: '#EF4444', bg: D.isDark ? 'rgba(239,68,68,0.15)' : '#FEF2F2' },
            { label: 'Expiring This Week', members: expiringMembers.week, color: '#F59E0B', bg: D.isDark ? 'rgba(245,158,11,0.15)' : '#FFF7ED' },
            { label: 'Expiring This Month', members: expiringMembers.month, color: '#0EA5E9', bg: D.isDark ? 'rgba(14,165,233,0.15)' : '#E0F2FE' },
          ].map(group => (
            <div key={group.label} style={{ marginBottom: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '12px', fontWeight: 700, color: group.color, background: group.bg, padding: '3px 10px', borderRadius: '20px' }}>{group.label} ({group.members.length})</span>
                <button style={{ fontSize: '11.5px', color: '#10B981', background: D.isDark ? 'rgba(16,185,129,0.15)' : '#ECFDF5', border: 'none', borderRadius: '6px', padding: '4px 10px', cursor: 'pointer', fontWeight: 600 }}>Send Reminder</button>
              </div>
              {group.members.map(m => (
                <div key={m.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 10px', ...D.row, marginBottom: '4px' }}>
                  <span style={{ fontSize: '12.5px', color: D.textSub, fontWeight: 500 }}>{m.name}</span>
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                    <span style={{ fontSize: '11.5px', color: D.muted }}>{m.plan}</span>
                    <button style={{ fontSize: '11px', color: '#fff', background: 'linear-gradient(135deg,#10B981,#059669)', border: 'none', borderRadius: '6px', padding: '3px 10px', cursor: 'pointer', fontWeight: 600 }}>Renew</button>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Recent Activity Timeline */}
        <div style={{ ...D.card, padding: '22px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <Clock size={16} color="#0EA5E9" />
            <h3 style={{ fontSize: '14px', fontWeight: 700, color: D.text, margin: 0 }}>Recent Activity</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {activityTimeline.map((a, i) => (
              <div key={i} style={{ display: 'flex', gap: '12px', paddingBottom: '14px', position: 'relative' }}>
                {i < activityTimeline.length - 1 && (
                  <div style={{ position: 'absolute', left: '15px', top: '30px', bottom: 0, width: '1px', background: D.isDark ? '#334155' : '#F1F5F9' }} />
                )}
                <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: D.isDark ? `${a.color}20` : a.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, zIndex: 1 }}>
                  <a.icon size={14} color={a.color} />
                </div>
                <div style={{ flex: 1, paddingTop: '4px' }}>
                  <div style={{ fontSize: '12.5px', color: D.textSub, fontWeight: 500, lineHeight: 1.4 }}>{a.text}</div>
                  <div style={{ fontSize: '11px', color: D.muted, marginTop: '2px' }}>{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Attendance Heatmap + Notification Center ───────────────── */}
      <div className="admin-grid-1-1" style={{ marginBottom: '20px' }}>
        {/* Attendance Heatmap */}
        <div style={{ ...D.card, padding: '22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: 700, color: D.text, margin: 0 }}>Attendance Heatmap</h3>
            <span style={{ fontSize: '11.5px', color: D.muted }}>Last 15 weeks</span>
          </div>
          <div style={{ overflowX: 'auto', width: '100%', WebkitOverflowScrolling: 'touch', paddingBottom: '6px' }}>
            <div style={{ minWidth: '280px' }}>
              <div style={{ display: 'flex', gap: '4px', marginBottom: '6px', paddingLeft: '20px' }}>
                {days.map(d => <div key={d} style={{ width: '14px', textAlign: 'center', fontSize: '10px', color: D.muted, fontWeight: 600 }}>{d}</div>)}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                {heatmapData.map((week, wi) => (
                  <div key={wi} style={{ display: 'flex', gap: '3px', alignItems: 'center' }}>
                    <div style={{ width: '16px', fontSize: '9px', color: D.faint, textAlign: 'right', flexShrink: 0 }}>W{wi + 1}</div>
                    {week.map((val, di) => (
                      <div key={di} title={`${['Very Low', 'Low', 'Medium', 'High', 'Very High'][val]} attendance`}
                        style={{ width: '14px', height: '14px', borderRadius: '3px', background: D.isDark && val === 0 ? '#1E293B' : heatColors[val], transition: 'transform 0.1s', cursor: 'default' }}
                        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.3)'}
                        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '10px', justifyContent: 'flex-end' }}>
            <span style={{ fontSize: '10.5px', color: D.muted }}>Less</span>
            {heatColors.map((c, i) => <div key={i} style={{ width: '12px', height: '12px', borderRadius: '2px', background: D.isDark && i === 0 ? '#1E293B' : c }} />)}
            <span style={{ fontSize: '10.5px', color: D.muted }}>More</span>
          </div>
        </div>

        {/* Notification Center */}
        <div style={{ ...D.card, padding: '22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: 700, color: D.text, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Bell size={15} color="#0EA5E9" /> Notifications
              <span style={{ background: '#EF4444', color: '#fff', borderRadius: '20px', padding: '1px 7px', fontSize: '11px', fontWeight: 700 }}>{notifications.length}</span>
            </h3>
          </div>
          <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginBottom: '12px' }}>
            {notifCategories.map(c => (
              <button key={c} onClick={() => setNotifFilter(c)} style={{ padding: '4px 10px', borderRadius: '20px', border: '1px solid', borderColor: notifFilter === c ? '#10B981' : D.borderMd, background: notifFilter === c ? (D.isDark ? 'rgba(16,185,129,0.15)' : '#ECFDF5') : D.sectionBg, color: notifFilter === c ? '#059669' : D.muted, fontSize: '11px', fontWeight: 600, cursor: 'pointer' }}>{c}</button>
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '240px', overflowY: 'auto', ...D.scrollbar }}>
            {filteredNotifs.map((n, i) => (
              <div key={i} style={{ display: 'flex', gap: '10px', padding: '10px', borderRadius: '10px', ...D.row, cursor: 'pointer', transition: 'background 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.background = D.rowHover}
                onMouseLeave={e => e.currentTarget.style.background = D.isDark ? 'rgba(15,23,42,0.6)' : '#F8FAFC'}
              >
                <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: `${n.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <n.icon size={14} color={n.color} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '12.5px', color: D.textSub, fontWeight: 500 }}>{n.text}</div>
                  <div style={{ fontSize: '10.5px', color: D.muted, marginTop: '2px' }}>{n.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── AI Insights Widget + Interactive Calendar ──────────────── */}
      <div className="admin-grid-1-1">
        {/* AI Insights Widget */}
        <div style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)', borderRadius: '16px', padding: '22px', boxShadow: '0 8px 32px rgba(15,23,42,0.2)', border: '1px solid #334155', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: '-30px', right: '-30px', width: '120px', height: '120px', borderRadius: '50%', background: 'linear-gradient(135deg,#10B981,#0EA5E9)', opacity: 0.12 }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '10px', background: 'linear-gradient(135deg,#8B5CF6,#0EA5E9)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Sparkles size={16} color="#fff" />
            </div>
            <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#fff', margin: 0 }}>AI Insights</h3>
            <span style={{ background: 'rgba(255,255,255,0.1)', color: '#94A3B8', fontSize: '10px', padding: '2px 8px', borderRadius: '20px', fontWeight: 600 }}>LIVE</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {aiInsights.map((ins, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', cursor: 'pointer', transition: 'background 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.10)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
              >
                <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: `${ins.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <ins.icon size={16} color={ins.color} />
                </div>
                <span style={{ fontSize: '12.5px', color: '#E2E8F0', fontWeight: 500, lineHeight: 1.4 }}>{ins.text}</span>
              </div>
            ))}
          </div>
          <button onClick={() => navigate('/admin/ai')} style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '14px', background: 'linear-gradient(135deg,#10B981,#059669)', color: '#fff', border: 'none', borderRadius: '10px', padding: '9px 16px', fontSize: '12.5px', fontWeight: 600, cursor: 'pointer', width: '100%', justifyContent: 'center' }}>
            <Sparkles size={14} /> Open AI Assistant
          </button>
        </div>

        {/* Interactive Calendar */}
        <div style={{ background: '#fff', borderRadius: '16px', padding: '22px', boxShadow: '0 1px 3px rgba(0,0,0,0.05), 0 8px 24px rgba(0,0,0,0.05)', border: '1px solid #F1F5F9' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#0F172A', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}><Calendar size={15} color="#10B981" /> July 2025</h3>
            <div style={{ display: 'flex', gap: '6px' }}>
              {['Classes', 'Trainer', 'Renewals', 'Events'].map((leg, i) => (
                <span key={leg} style={{ fontSize: '10px', color: ['#10B981', '#EF4444', '#F59E0B', '#0EA5E9'][i], background: ['#ECFDF5', '#FEF2F2', '#FFF7ED', '#E0F2FE'][i], padding: '2px 7px', borderRadius: '20px', fontWeight: 600 }}>{leg}</span>
              ))}
            </div>
          </div>
          {/* Calendar grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
              <div key={i} style={{ textAlign: 'center', fontSize: '10.5px', color: '#94A3B8', fontWeight: 700, paddingBottom: '6px' }}>{d}</div>
            ))}
            {/* First week offset (July 1 = Tuesday = index 2) */}
            {[0, 1].map(i => <div key={`off-${i}`} />)}
            {Array.from({ length: 31 }, (_, i) => i + 1).map(day => {
              const event = calendarEvents.find(e => e.date === day)
              const isToday = day === 5
              return (
                <div key={day} style={{ aspectRatio: '1', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', padding: '3px', borderRadius: '8px', background: isToday ? 'linear-gradient(135deg,#10B981,#059669)' : 'transparent', cursor: 'pointer', transition: 'background 0.15s', position: 'relative', minHeight: '36px' }}
                  onMouseEnter={e => { if (!isToday) e.currentTarget.style.background = '#F0FDF4' }}
                  onMouseLeave={e => { if (!isToday) e.currentTarget.style.background = 'transparent' }}
                >
                  <span style={{ fontSize: '11px', fontWeight: isToday ? 700 : 500, color: isToday ? '#fff' : '#334155' }}>{day}</span>
                  {event && (
                    <div style={{ width: '100%', fontSize: '8.5px', padding: '1px 3px', borderRadius: '3px', background: event.color, color: '#fff', fontWeight: 600, textAlign: 'center', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginTop: '2px' }}>
                      {event.label}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

