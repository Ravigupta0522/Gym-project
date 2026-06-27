import { useState, useEffect, useRef, useCallback } from 'react'
import {
  ClipboardList, QrCode, Users, CheckCircle2, Clock,
  Search, UserCheck, X, Check, Loader, RefreshCw, LogOut
} from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  LineChart, Line
} from 'recharts'
import { attendanceAPI, membersAPI } from '../../services/api'
import toast from 'react-hot-toast'
import QRCode from 'qrcode'
import { useAdminTheme } from '../utils/adminDark'

const weeklyData = [
  { day: 'Mon', members: 142, trainers: 8 }, { day: 'Tue', members: 128, trainers: 9 },
  { day: 'Wed', members: 165, trainers: 10 }, { day: 'Thu', members: 138, trainers: 8 },
  { day: 'Fri', members: 172, trainers: 11 }, { day: 'Sat', members: 190, trainers: 12 },
  { day: 'Sun', members: 98, trainers: 6 },
]
const hourlyData = [
  { hour: '5AM', count: 12 }, { hour: '6AM', count: 48 }, { hour: '7AM', count: 82 },
  { hour: '8AM', count: 65 }, { hour: '9AM', count: 45 }, { hour: '10AM', count: 38 },
  { hour: '11AM', count: 28 }, { hour: '12PM', count: 22 }, { hour: '1PM', count: 18 },
  { hour: '2PM', count: 14 }, { hour: '3PM', count: 25 }, { hour: '4PM', count: 42 },
  { hour: '5PM', count: 68 }, { hour: '6PM', count: 95 }, { hour: '7PM', count: 88 },
  { hour: '8PM', count: 72 }, { hour: '9PM', count: 35 }, { hour: '10PM', count: 12 },
]

function now() {
  const d = new Date()
  return {
    date: d.toISOString().slice(0, 10),
    day: d.toLocaleDateString('en-US', { weekday: 'long' }),
    time: d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }),
    full: d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
  }
}

export default function AdminAttendancePage() {
  const D = useAdminTheme()
  const [activeTab, setActiveTab]     = useState('Today')
  const [search, setSearch]           = useState('')
  const [attendance, setAttendance]   = useState([])
  const [loading, setLoading]         = useState(true)
  const [members, setMembers]         = useState([])
  const [showQR, setShowQR]           = useState(false)
  const [showManual, setShowManual]   = useState(false)
  const [showScanner, setShowScanner] = useState(false)
  const [manualSearch, setManualSearch] = useState('')
  const [manualResults, setManualResults] = useState([])
  const [manualSaving, setManualSaving] = useState(false)
  const [qrDataUrl, setQrDataUrl]     = useState('')
  const [qrRefreshCount, setQrRefreshCount] = useState(0)
  const [scanInput, setScanInput]     = useState('')
  const [scanResult, setScanResult]   = useState(null)
  const [scanning, setScanning]       = useState(false)
  const scanInputRef = useRef(null)
  const tabs = ['Today', 'Weekly', 'Hourly']
  const currentNow = now()

  const fetchToday = useCallback(async () => {
    setLoading(true)
    try {
      const res = await attendanceAPI.getToday()
      if (res.data.success) setAttendance(res.data.data)
      else toast.error(res.data.message || 'Load nahi ho saka')
    } catch (err) { toast.error('Server se connect nahi ho paya') }
    finally { setLoading(false) }
  }, [])

  const fetchMembers = useCallback(async () => {
    try {
      const res = await membersAPI.getAll()
      if (res.data.success) setMembers(res.data.data)
    } catch {}
  }, [])

  useEffect(() => { fetchToday(); fetchMembers() }, [fetchToday, fetchMembers])

  useEffect(() => {
    if (!showQR) return
    const payload = JSON.stringify({ gymCheckIn: true, ts: Date.now(), expires: Date.now() + 30000 })
    QRCode.toDataURL(payload, { width: 200, margin: 2, color: { dark: '#0F172A', light: '#FFFFFF' } })
      .then(url => setQrDataUrl(url)).catch(() => setQrDataUrl(''))
  }, [showQR, qrRefreshCount])

  useEffect(() => {
    if (!showQR) return
    const t = setInterval(() => setQrRefreshCount(c => c + 1), 30000)
    return () => clearInterval(t)
  }, [showQR])

  useEffect(() => {
    if (showScanner && scanInputRef.current) setTimeout(() => scanInputRef.current?.focus(), 100)
  }, [showScanner])

  useEffect(() => {
    if (!manualSearch.trim()) { setManualResults([]); return }
    const q = manualSearch.toLowerCase()
    setManualResults(members.filter(m => (m.name || '').toLowerCase().includes(q) || (m.email || '').toLowerCase().includes(q)).slice(0, 5))
  }, [manualSearch, members])

  const handleManualCheckin = async (member) => {
    setManualSaving(true)
    try {
      const res = await attendanceAPI.manualCheckin({ userId: member._id, memberName: member.name })
      if (res.data.success) { toast.success(res.data.message); setAttendance(prev => [res.data.data, ...prev]); setShowManual(false); setManualSearch(''); setManualResults([]) }
      else toast.error(res.data.message)
    } catch (err) { toast.error(err.response?.data?.message || 'Check-in nahi ho saka') }
    finally { setManualSaving(false) }
  }

  const handleScanSubmit = async (e) => {
    e.preventDefault()
    if (!scanInput.trim()) return
    setScanning(true); setScanResult(null)
    try {
      const res = await attendanceAPI.scanQR(scanInput.trim())
      if (res.data.success) { setScanResult({ success: true, msg: res.data.message, record: res.data.data }); setAttendance(prev => [res.data.data, ...prev]); toast.success(res.data.message); setScanInput('') }
      else { setScanResult({ success: false, msg: res.data.message }); toast.error(res.data.message) }
    } catch (err) { const msg = err.response?.data?.message || 'Scan nahi ho saka'; setScanResult({ success: false, msg }); toast.error(msg) }
    finally { setScanning(false) }
  }

  const handleCheckout = async (record) => {
    try {
      const res = await attendanceAPI.checkout(record._id)
      if (res.data.success) { toast.success(`${record.name} check-out ho gaye`); setAttendance(prev => prev.map(a => a._id === record._id ? res.data.data : a)) }
      else toast.error(res.data.message)
    } catch (err) { toast.error(err.response?.data?.message || 'Check-out failed') }
  }

  const filtered = attendance.filter(a => (a.name || '').toLowerCase().includes(search.toLowerCase()))
  const presentCount    = attendance.filter(a => a.status === 'Present').length
  const checkedOutCount = attendance.filter(a => a.status === 'Checked Out').length
  const qrCount         = attendance.filter(a => a.method === 'qr').length

  const gridColor = D.isDark ? 'rgba(255,255,255,0.06)' : '#F1F5F9'
  const tickColor = D.isDark ? '#64748B' : '#94A3B8'
  const tooltipStyle = { borderRadius: '10px', border: `1px solid ${D.borderMd}`, background: D.isDark ? '#1E293B' : '#fff', color: D.text, fontSize: '12px' }

  // Reusable card
  const cardStyle = { ...D.card, padding: '20px' }

  // Modal component
  const Modal = ({ title, onClose, children, maxWidth = '480px' }) => (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div style={{ ...D.cardFlat, borderRadius: '20px', width: '100%', maxWidth, boxShadow: D.isDark ? '0 25px 60px rgba(0,0,0,0.6)' : '0 25px 60px rgba(0,0,0,0.2)', maxHeight: '90vh', overflow: 'auto' }}>
        <div style={{ padding: '20px 24px', borderBottom: D.divider, display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, background: D.isDark ? '#1E293B' : '#fff', zIndex: 1 }}>
          <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: D.text }}>{title}</h3>
          <button onClick={onClose} style={{ background: D.isDark ? 'rgba(255,255,255,0.08)' : '#F1F5F9', border: 'none', borderRadius: '8px', width: '32px', height: '32px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: D.muted }}><X size={16} /></button>
        </div>
        <div style={{ padding: '24px' }}>{children}</div>
      </div>
    </div>
  )

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: D.text, margin: 0 }}>Attendance Management</h1>
          <p style={{ fontSize: '13px', color: D.muted, marginTop: '4px' }}>{currentNow.full} — Real-time tracking</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setShowQR(true)} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: D.isDark ? 'rgba(139,92,246,0.2)' : '#EDE9FE', color: '#7C3AED', border: 'none', borderRadius: '10px', padding: '10px 16px', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}><QrCode size={16} /> QR Code Display</button>
          <button onClick={() => setShowScanner(true)} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: D.isDark ? 'rgba(14,165,233,0.2)' : '#E0F2FE', color: '#0284C7', border: 'none', borderRadius: '10px', padding: '10px 16px', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}><QrCode size={16} /> Scan QR</button>
          <button onClick={() => setShowManual(true)} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'linear-gradient(135deg,#10B981,#059669)', color: '#fff', border: 'none', borderRadius: '10px', padding: '10px 16px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 14px rgba(16,185,129,0.35)' }}><CheckCircle2 size={16} /> Manual Check-In</button>
          <button onClick={fetchToday} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: D.sectionBg, color: D.textSub, border: `1px solid ${D.borderMd}`, borderRadius: '10px', padding: '10px 16px', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}><RefreshCw size={15} /> Refresh</button>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '14px', marginBottom: '24px' }}>
        {[
          { icon: Users,        label: 'Total Today',      value: attendance.length, sub: currentNow.day,  iconBg: 'linear-gradient(135deg,#10B981,#059669)' },
          { icon: CheckCircle2, label: 'Currently Present', value: presentCount,      sub: 'Live',          iconBg: 'linear-gradient(135deg,#0EA5E9,#0284C7)' },
          { icon: Clock,        label: 'Checked Out',       value: checkedOutCount,                        iconBg: 'linear-gradient(135deg,#8B5CF6,#7C3AED)' },
          { icon: QrCode,       label: 'Via QR Scan',       value: qrCount,           sub: 'Auto check-in', iconBg: 'linear-gradient(135deg,#F59E0B,#D97706)' },
        ].map(s => (
          <div key={s.label} style={cardStyle}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: s.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <s.icon size={22} color="#fff" />
              </div>
              <div>
                <div style={{ fontSize: '24px', fontWeight: 700, color: D.text, lineHeight: 1.2 }}>{s.value}</div>
                <div style={{ fontSize: '12px', color: D.muted, fontWeight: 500 }}>{s.label}</div>
                {s.sub && <div style={{ fontSize: '11px', color: '#10B981', fontWeight: 600, marginTop: '2px' }}>{s.sub}</div>}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="overflow-x-auto w-full mb-5">
        <div style={{ display: 'flex', gap: '4px', background: D.isDark ? '#0F172A' : '#F1F5F9', borderRadius: '12px', padding: '4px', width: 'max-content' }}>
          {tabs.map(t => (
            <button key={t} onClick={() => setActiveTab(t)} style={{ padding: '8px 18px', borderRadius: '9px', border: 'none', fontSize: '13px', fontWeight: 600, cursor: 'pointer', background: activeTab === t ? (D.isDark ? '#1E293B' : '#fff') : 'transparent', color: activeTab === t ? D.text : D.muted, boxShadow: activeTab === t ? '0 1px 4px rgba(0,0,0,0.12)' : 'none', transition: 'all 0.2s' }}>{t}</button>
          ))}
        </div>
      </div>

      {/* Today Tab */}
      {activeTab === 'Today' && (
        <div style={cardStyle}>
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-4">
            <div>
              <h3 style={{ fontSize: '14px', fontWeight: 700, color: D.text, margin: 0 }}>Today's Attendance Log</h3>
              <p style={{ fontSize: '12px', color: D.muted, margin: '3px 0 0' }}>{currentNow.date} · {currentNow.day}</p>
            </div>
            <div style={{ position: 'relative', width: '100%', maxWidth: '240px' }}>
              <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: D.muted }} />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search member..." style={{ ...D.input, width: '100%', paddingLeft: '32px', height: '34px', fontSize: '12.5px', boxSizing: 'border-box' }} />
            </div>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '40px 0', color: D.muted }}>
              <div style={{ width: '28px', height: '28px', border: '3px solid #10B981', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 10px' }} />
              <p style={{ fontSize: '13px' }}>Loading attendance...</p>
            </div>
          ) : (
            <div className="admin-table-container">
              <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '700px' }}>
                <thead style={{ background: D.sectionBg }}>
                  <tr>
                    {['Member', 'Date', 'Day', 'Check-In', 'Check-Out', 'Method', 'Status', 'Action'].map(h => (
                      <th key={h} style={{ textAlign: 'left', padding: '10px 12px', fontSize: '10.5px', color: D.faint, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: D.divider }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 && (
                    <tr><td colSpan={8} style={{ textAlign: 'center', padding: '40px', color: D.muted, fontSize: '13px' }}>
                      Aaj koi attendance nahi mili. Check-in karein!
                    </td></tr>
                  )}
                  {filtered.map(a => (
                    <tr key={a._id} style={{ borderBottom: D.divider }}
                      onMouseEnter={e => e.currentTarget.style.background = D.isDark ? 'rgba(16,185,129,0.05)' : '#FAFBFC'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <td style={{ padding: '11px 12px' }}>
                        <div style={{ fontSize: '13px', fontWeight: 600, color: D.text }}>{a.name}</div>
                        <div style={{ fontSize: '11px', color: D.muted }}>{a.plan || 'N/A'}</div>
                      </td>
                      <td style={{ padding: '11px 12px', fontSize: '12px', color: D.muted, fontWeight: 500 }}>{a.date}</td>
                      <td style={{ padding: '11px 12px' }}><span style={{ background: D.isDark ? 'rgba(37,99,235,0.2)' : '#EFF6FF', color: '#2563EB', padding: '2px 9px', borderRadius: '20px', fontSize: '11px', fontWeight: 600 }}>{a.day}</span></td>
                      <td style={{ padding: '11px 12px', fontSize: '12.5px', color: '#10B981', fontWeight: 700 }}>{a.checkInTime}</td>
                      <td style={{ padding: '11px 12px', fontSize: '12.5px', color: D.muted }}>{a.checkOutTime || '—'}</td>
                      <td style={{ padding: '11px 12px' }}>
                        <span style={{ background: a.method === 'qr' ? (D.isDark ? 'rgba(139,92,246,0.2)' : '#EDE9FE') : (D.isDark ? 'rgba(16,185,129,0.15)' : '#F0FDF4'), color: a.method === 'qr' ? '#7C3AED' : '#059669', padding: '2px 9px', borderRadius: '20px', fontSize: '11px', fontWeight: 600 }}>
                          {a.method === 'qr' ? '📱 QR' : '✋ Manual'}
                        </span>
                      </td>
                      <td style={{ padding: '11px 12px' }}>
                        <span style={{ background: a.status === 'Present' ? (D.isDark ? 'rgba(16,185,129,0.15)' : '#ECFDF5') : D.sectionBg, color: a.status === 'Present' ? '#059669' : D.muted, padding: '3px 10px', borderRadius: '20px', fontSize: '11.5px', fontWeight: 600 }}>{a.status}</span>
                      </td>
                      <td style={{ padding: '11px 12px' }}>
                        {a.status === 'Present' && (
                          <button onClick={() => handleCheckout(a)} style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '5px 10px', borderRadius: '8px', border: 'none', background: D.isDark ? 'rgba(245,158,11,0.2)' : '#FEF3C7', color: '#D97706', fontSize: '11.5px', fontWeight: 600, cursor: 'pointer' }}>
                            <LogOut size={12} /> Check-Out
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Weekly Tab */}
      {activeTab === 'Weekly' && (
        <div style={cardStyle}>
          <h3 style={{ fontSize: '14px', fontWeight: 700, color: D.text, marginBottom: '20px', marginTop: 0 }}>Weekly Attendance Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyData} barSize={18}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: '12px', color: D.muted }} />
              <Bar dataKey="members" name="Members" fill="#10B981" radius={[5, 5, 0, 0]} />
              <Bar dataKey="trainers" name="Trainers" fill="#0EA5E9" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Hourly Tab */}
      {activeTab === 'Hourly' && (
        <div style={cardStyle}>
          <h3 style={{ fontSize: '14px', fontWeight: 700, color: D.text, marginBottom: '20px', marginTop: 0 }}>Peak Gym Hours — Today</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={hourlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="hour" tick={{ fontSize: 10, fill: tickColor }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="count" name="Members" stroke="#10B981" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* QR Display Modal */}
      {showQR && (
        <Modal title="🏋️ Gym Check-In QR Code" onClose={() => setShowQR(false)} maxWidth="420px">
          <div style={{ textAlign: 'center' }}>
            <div style={{ background: 'linear-gradient(135deg,#0F172A,#1E293B)', borderRadius: '16px', padding: '14px', marginBottom: '20px' }}>
              <div style={{ fontSize: '28px', fontWeight: 700, color: '#10B981', letterSpacing: '2px' }}>{currentNow.time}</div>
              <div style={{ fontSize: '13px', color: '#94A3B8', marginTop: '4px' }}>{currentNow.day}, {currentNow.date}</div>
            </div>
            <div style={{ background: '#fff', borderRadius: '20px', padding: '16px', display: 'inline-block', boxShadow: '0 4px 24px rgba(0,0,0,0.1)', marginBottom: '16px', border: '3px solid #10B981' }}>
              {qrDataUrl ? <img src={qrDataUrl} alt="Check-In QR" style={{ width: '180px', height: '180px', display: 'block' }} /> : <div style={{ width: '180px', height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><QrCode size={80} color="#10B981" /></div>}
            </div>
            <p style={{ fontSize: '13.5px', color: D.textSub, margin: '0 0 8px', fontWeight: 600 }}>Members — apna QR scan karein check-in ke liye</p>
            <p style={{ fontSize: '12px', color: D.muted, margin: '0 0 16px' }}>QR code har 30 seconds mein refresh hota hai</p>
            <button onClick={() => setQrRefreshCount(c => c + 1)} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '8px 18px', borderRadius: '10px', border: `1px solid ${D.borderMd}`, background: D.sectionBg, color: D.muted, fontSize: '12.5px', fontWeight: 600, cursor: 'pointer' }}>
              <RefreshCw size={13} /> Refresh QR Now
            </button>
            <div style={{ background: D.isDark ? 'rgba(16,185,129,0.1)' : '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: '10px', padding: '12px', marginTop: '16px' }}>
              <div style={{ fontSize: '12.5px', color: '#059669', fontWeight: 600 }}>🟢 {attendance.filter(a => a.method === 'qr').length} QR check-ins aaj</div>
            </div>
          </div>
        </Modal>
      )}

      {/* QR Scanner Modal */}
      {showScanner && (
        <Modal title="📱 QR Scanner — Member Check-In" onClose={() => { setShowScanner(false); setScanResult(null); setScanInput('') }} maxWidth="460px">
          <div>
            <div style={{ background: 'linear-gradient(135deg,#0F172A,#1E293B)', borderRadius: '12px', padding: '12px 16px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div><div style={{ fontSize: '18px', fontWeight: 700, color: '#10B981' }}>{currentNow.time}</div><div style={{ fontSize: '11.5px', color: '#64748B' }}>{currentNow.day}</div></div>
              <div style={{ textAlign: 'right' }}><div style={{ fontSize: '13px', fontWeight: 600, color: '#fff' }}>{currentNow.date}</div><div style={{ fontSize: '11.5px', color: '#64748B' }}>Check-in Date</div></div>
            </div>
            <p style={{ fontSize: '13px', color: D.textSub, marginBottom: '12px' }}>Member ka <strong>User ID</strong> paste karein ya QR scanner se scan karein:</p>
            <form onSubmit={handleScanSubmit}>
              <div style={{ position: 'relative', marginBottom: '12px' }}>
                <QrCode size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: D.muted }} />
                <input ref={scanInputRef} value={scanInput} onChange={e => { setScanInput(e.target.value); setScanResult(null) }} placeholder="User ID scan/paste karein..." style={{ ...D.input, width: '100%', height: '44px', border: '2px solid #7C3AED', paddingLeft: '38px', paddingRight: '12px', fontSize: '13.5px', boxSizing: 'border-box' }} autoFocus />
              </div>
              <button type="submit" disabled={!scanInput.trim() || scanning} style={{ width: '100%', padding: '12px', borderRadius: '10px', border: 'none', background: scanning ? D.sectionBg : 'linear-gradient(135deg,#7C3AED,#6D28D9)', color: scanning ? D.muted : '#fff', fontSize: '14px', fontWeight: 600, cursor: scanning ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                {scanning ? <><Loader size={15} style={{ animation: 'spin 1s linear infinite' }} /> Checking...</> : <><QrCode size={15} /> Check-In karo</>}
              </button>
            </form>
            {scanResult && (
              <div style={{ marginTop: '16px', padding: '14px 16px', borderRadius: '12px', background: scanResult.success ? (D.isDark ? 'rgba(16,185,129,0.1)' : '#F0FDF4') : (D.isDark ? 'rgba(239,68,68,0.1)' : '#FEF2F2'), border: `1px solid ${scanResult.success ? '#BBF7D0' : '#FECACA'}` }}>
                <div style={{ fontSize: '13.5px', fontWeight: 700, color: scanResult.success ? '#059669' : '#DC2626', marginBottom: '6px' }}>{scanResult.success ? '✅' : '❌'} {scanResult.msg}</div>
                {scanResult.success && scanResult.record && (
                  <div style={{ fontSize: '12px', color: D.textSub }}>
                    <div>📅 Date: <strong>{scanResult.record.date}</strong></div>
                    <div>📆 Day: <strong>{scanResult.record.day}</strong></div>
                    <div>⏰ Time: <strong>{scanResult.record.checkInTime}</strong></div>
                    <div>👤 Name: <strong>{scanResult.record.name}</strong></div>
                  </div>
                )}
              </div>
            )}
            <div style={{ marginTop: '20px' }}>
              <div style={{ fontSize: '12px', fontWeight: 700, color: D.muted, marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Aaj ke Recent Check-ins</div>
              {attendance.slice(0, 5).map(a => (
                <div key={a._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: D.isDark ? 'rgba(15,23,42,0.5)' : '#F8FAFC', borderRadius: '8px', marginBottom: '6px' }}>
                  <div><div style={{ fontSize: '13px', fontWeight: 600, color: D.text }}>{a.name}</div><div style={{ fontSize: '11px', color: D.muted }}>{a.day} · {a.date}</div></div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#10B981' }}>{a.checkInTime}</div>
                    <span style={{ fontSize: '10px', background: a.method === 'qr' ? (D.isDark ? 'rgba(139,92,246,0.2)' : '#EDE9FE') : (D.isDark ? 'rgba(16,185,129,0.15)' : '#F0FDF4'), color: a.method === 'qr' ? '#7C3AED' : '#059669', padding: '1px 7px', borderRadius: '20px', fontWeight: 600 }}>
                      {a.method === 'qr' ? 'QR' : 'Manual'}
                    </span>
                  </div>
                </div>
              ))}
              {attendance.length === 0 && <p style={{ fontSize: '12px', color: D.muted, textAlign: 'center', padding: '12px 0' }}>Aaj koi check-in nahi abhi tak</p>}
            </div>
          </div>
        </Modal>
      )}

      {/* Manual Check-In Modal */}
      {showManual && (
        <Modal title="✋ Manual Check-In" onClose={() => { setShowManual(false); setManualSearch(''); setManualResults([]) }}>
          <div>
            <div style={{ ...D.row, borderRadius: '10px', padding: '10px 14px', marginBottom: '16px', display: 'flex', gap: '20px' }}>
              <div><div style={{ fontSize: '11px', color: D.muted, fontWeight: 600 }}>DATE</div><div style={{ fontSize: '13px', fontWeight: 700, color: D.text }}>{currentNow.date}</div></div>
              <div><div style={{ fontSize: '11px', color: D.muted, fontWeight: 600 }}>DAY</div><div style={{ fontSize: '13px', fontWeight: 700, color: D.text }}>{currentNow.day}</div></div>
              <div><div style={{ fontSize: '11px', color: D.muted, fontWeight: 600 }}>TIME</div><div style={{ fontSize: '13px', fontWeight: 700, color: '#10B981' }}>{currentNow.time}</div></div>
            </div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: D.muted, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Member Name Search</label>
            <input value={manualSearch} onChange={e => setManualSearch(e.target.value)} placeholder="Member ka naam type karein..." style={{ ...D.input, width: '100%', height: '42px', padding: '0 14px', fontSize: '13.5px', boxSizing: 'border-box' }} autoFocus />
            {manualResults.length > 0 && (
              <div style={{ border: `1px solid ${D.borderMd}`, borderRadius: '10px', overflow: 'hidden', marginTop: '8px' }}>
                {manualResults.map(m => (
                  <button key={m._id} onClick={() => handleManualCheckin(m)} disabled={manualSaving}
                    style={{ width: '100%', textAlign: 'left', padding: '12px 14px', border: 'none', borderBottom: D.divider, background: D.isDark ? '#1E293B' : '#fff', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                    onMouseEnter={e => e.currentTarget.style.background = D.isDark ? 'rgba(16,185,129,0.08)' : '#F8FAFC'}
                    onMouseLeave={e => e.currentTarget.style.background = D.isDark ? '#1E293B' : '#fff'}
                  >
                    <div>
                      <div style={{ fontSize: '13.5px', fontWeight: 600, color: D.text }}>{m.name}</div>
                      <div style={{ fontSize: '11.5px', color: D.muted }}>{m.email}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#10B981', fontSize: '12px', fontWeight: 600 }}>
                      {manualSaving ? <Loader size={13} style={{ animation: 'spin 1s linear infinite' }} /> : <Check size={13} />} Check-In
                    </div>
                  </button>
                ))}
              </div>
            )}
            {manualSearch && manualResults.length === 0 && (<p style={{ fontSize: '12.5px', color: D.muted, textAlign: 'center', padding: '16px 0' }}>Koi member nahi mila "{manualSearch}"</p>)}
          </div>
        </Modal>
      )}

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
