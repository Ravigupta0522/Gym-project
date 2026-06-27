import { useState, useEffect, useCallback } from 'react'
import {
  Search, Eye, X, TrendingUp, DollarSign,
  CreditCard, AlertCircle, RefreshCw, Plus, Check, Loader, FileText
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { paymentsAPI, authAPI, plansAPI } from '../../services/api'
import toast from 'react-hot-toast'
import { useAdminTheme } from '../utils/adminDark'

const statusMap = {
  Paid: { bg: '#ECFDF5', text: '#059669' },
  Pending: { bg: '#FFF7ED', text: '#D97706' },
  Failed: { bg: '#FEE2E2', text: '#DC2626' },
  Refunded: { bg: '#EDE9FE', text: '#7C3AED' },
}
const methodColor = { UPI: '#10B981', Card: '#0EA5E9', 'Net Banking': '#8B5CF6', Cash: '#F59E0B' }

function Badge({ val, map }) {
  const c = (map && map[val]) || { bg: '#F1F5F9', text: '#64748B' }
  return <span style={{ background: c.bg, color: c.text, padding: '3px 10px', borderRadius: '20px', fontSize: '11.5px', fontWeight: 600 }}>{val}</span>
}

function fmtDate(d) {
  if (!d) return '—'
  return new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}

function StatCard({ icon: Icon, label, value, sub, color, D }) {
  return (
    <div style={{ ...D.card, padding: '20px', display: 'flex', gap: '14px', alignItems: 'center' }}>
      <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: `${color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <Icon size={22} color={color} />
      </div>
      <div>
        <div style={{ fontSize: '22px', fontWeight: 700, color: D.text }}>{value}</div>
        <div style={{ fontSize: '12px', color: D.muted }}>{label}</div>
        {sub && <div style={{ fontSize: '11px', color: '#10B981', fontWeight: 600, marginTop: '2px' }}>{sub}</div>}
      </div>
    </div>
  )
}

function RecordPaymentModal({ onClose, onSuccess, D }) {
  const [users, setUsers] = useState([])
  const [plans, setPlans] = useState([])
  const [form, setForm] = useState({ userId: '', planName: '', amount: '', paymentMethod: 'UPI' })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    authAPI.getAllUsers().then(r => { if (r.data.success) setUsers(r.data.data) }).catch(() => { })
    plansAPI.getAll().then(r => { if (r.data.success) setPlans(r.data.data) }).catch(() => { })
  }, [])

  const handlePlanSelect = (planId) => {
    const plan = plans.find(p => p._id === planId)
    if (plan) setForm(f => ({ ...f, planName: plan.name, amount: plan.price }))
  }

  const handleSubmit = async () => {
    if (!form.userId || !form.planName || !form.amount) { toast.error('Sabhi fields fill karein'); return }
    setSaving(true)
    try {
      const res = await paymentsAPI.adminCreate({ userId: form.userId, planName: form.planName, amount: Number(form.amount), paymentMethod: form.paymentMethod })
      if (res.data.success) { toast.success('Payment record successfully add ho gaya! ✅'); onSuccess(); onClose() }
      else toast.error(res.data.message || 'Save nahi ho saka')
    } catch (err) { toast.error(err.response?.data?.message || 'Error aaya') }
    finally { setSaving(false) }
  }

  const inp = { ...D.input, width: '100%', height: '40px', padding: '0 12px', fontSize: '13.5px', boxSizing: 'border-box', fontFamily: "'Inter',sans-serif" }
  const lbl = { display: 'block', fontSize: '12px', fontWeight: 600, color: D.muted, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: '14px' }

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div style={{ ...D.cardFlat, borderRadius: '20px', width: '100%', maxWidth: '480px', boxShadow: D.isDark ? '0 25px 60px rgba(0,0,0,0.6)' : '0 25px 60px rgba(0,0,0,0.2)', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ padding: '20px 24px', borderBottom: D.divider, display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, background: D.isDark ? '#1E293B' : '#fff', zIndex: 1 }}>
          <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: D.text }}>Record Manual Payment</h3>
          <button onClick={onClose} style={{ background: D.isDark ? 'rgba(255,255,255,0.08)' : '#F1F5F9', border: 'none', borderRadius: '8px', width: '32px', height: '32px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: D.muted }}><X size={16} /></button>
        </div>
        <div style={{ padding: '24px' }}>
          <label style={lbl}>Member Select Karein</label>
          <select value={form.userId} onChange={e => setForm(f => ({ ...f, userId: e.target.value }))} style={{ ...inp, cursor: 'pointer' }}>
            <option value="">-- Member Chunein --</option>
            {users.filter(u => u.role !== 'admin').map(u => (
              <option key={u._id} value={u._id}>{u.name} ({u.email})</option>
            ))}
          </select>

          <label style={lbl}>Plan</label>
          <select value="" onChange={e => handlePlanSelect(e.target.value)} style={{ ...inp, cursor: 'pointer' }}>
            <option value="">-- Plan Chunein --</option>
            {plans.map(p => <option key={p._id} value={p._id}>{p.name} — ₹{p.price?.toLocaleString()}</option>)}
          </select>

          <label style={{ ...lbl, marginTop: '8px' }}>Plan Name</label>
          <input value={form.planName} onChange={e => setForm(f => ({ ...f, planName: e.target.value }))} placeholder="e.g. Premium" style={inp} />

          <label style={lbl}>Amount (₹)</label>
          <input type="number" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} placeholder="4999" style={inp} />

          <label style={lbl}>Payment Method</label>
          <select value={form.paymentMethod} onChange={e => setForm(f => ({ ...f, paymentMethod: e.target.value }))} style={{ ...inp, cursor: 'pointer' }}>
            {['UPI', 'Card', 'Net Banking', 'Cash'].map(m => <option key={m}>{m}</option>)}
          </select>

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '24px' }}>
            <button onClick={onClose} style={{ padding: '10px 20px', borderRadius: '10px', border: `1px solid ${D.borderMd}`, background: D.sectionBg, color: D.muted, fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Cancel</button>
            <button onClick={handleSubmit} disabled={saving} style={{ padding: '10px 20px', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg,#10B981,#059669)', color: '#fff', fontSize: '13px', fontWeight: 600, cursor: saving ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '6px', opacity: saving ? 0.7 : 1 }}>
              {saving ? <><Loader size={14} style={{ animation: 'spin 1s linear infinite' }} /> Saving...</> : <><Check size={14} /> Record Payment</>}
            </button>
          </div>
        </div>
      </div>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

export default function AdminPaymentsPage() {
  const D = useAdminTheme()
  const [payments, setPayments] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')
  const [viewPayment, setViewPayment] = useState(null)
  const [showRecord, setShowRecord] = useState(false)
  const [pdfLoading, setPdfLoading] = useState(false)

  const fetchPayments = useCallback(async () => {
    setLoading(true)
    try {
      const res = await paymentsAPI.getAll()
      if (res.data.success) setPayments(res.data.data)
      else toast.error('Payments load nahi ho sake')
    } catch (err) { toast.error(err.response?.data?.message || 'Server error') }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { fetchPayments() }, [fetchPayments])

  const handlePDFDownload = async () => {
    if (payments.length === 0) { toast.error('Koi payment data nahi hai!'); return }
    setPdfLoading(true)
    try {
      const token = localStorage.getItem('gymToken')
      if (!token) { toast.error('Login session expired.'); return }
      const response = await fetch(`http://localhost:4000/api/payments/export/pdf?token=${encodeURIComponent(token)}`, { method: 'GET' })
      if (!response.ok) { const err = await response.json().catch(() => ({})); throw new Error(err.message || `Server error: ${response.status}`) }
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a'); a.href = url
      a.download = `fitelite_payments_${new Date().toISOString().slice(0, 10)}.pdf`
      document.body.appendChild(a); a.click(); document.body.removeChild(a)
      window.URL.revokeObjectURL(url)
      toast.success(`✅ PDF downloaded — ${payments.length} payments included!`)
    } catch (err) { toast.error(err.message || 'PDF download failed.') }
    finally { setPdfLoading(false) }
  }

  const paidPayments = payments.filter(p => p.status === 'Paid')
  const totalRevenue = paidPayments.reduce((s, p) => s + (p.amount || 0), 0)
  const pending = payments.filter(p => p.status === 'Pending').length
  const failed = payments.filter(p => p.status === 'Failed').length

  const monthlyRevenue = (() => {
    const map = {}; const now = new Date()
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
      map[d.toLocaleString('en-US', { month: 'short' })] = 0
    }
    payments.filter(p => p.status === 'Paid').forEach(p => {
      const key = new Date(p.paymentDate || p.createdAt).toLocaleString('en-US', { month: 'short' })
      if (key in map) map[key] += p.amount || 0
    })
    return Object.entries(map).map(([month, amount]) => ({ month, amount }))
  })()

  const filtered = payments.filter(p => {
    const q = search.toLowerCase()
    const matchQ = (p.user?.name || '').toLowerCase().includes(q) || (p.transactionId || '').toLowerCase().includes(q) || (p.planName || '').toLowerCase().includes(q)
    return matchQ && (filterStatus === 'All' || p.status === filterStatus)
  })

  const tickColor = D.isDark ? '#64748B' : '#94A3B8'
  const gridColor = D.isDark ? 'rgba(255,255,255,0.06)' : '#F1F5F9'
  const tooltipStyle = { borderRadius: '10px', border: `1px solid ${D.borderMd}`, background: D.isDark ? '#1E293B' : '#fff', color: D.text, fontSize: '12px' }

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: D.text, margin: 0 }}>Payments</h1>
          <p style={{ fontSize: '13px', color: D.muted, marginTop: '4px' }}>Real-time revenue tracking — {payments.length} transactions</p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          <button onClick={fetchPayments} style={{ display: 'flex', alignItems: 'center', gap: '7px', padding: '9px 16px', borderRadius: '10px', border: `1px solid ${D.borderMd}`, background: D.sectionBg, color: D.textSub, fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>
            <RefreshCw size={14} /> Refresh
          </button>
          <button onClick={handlePDFDownload} disabled={pdfLoading || payments.length === 0} style={{ display: 'flex', alignItems: 'center', gap: '7px', padding: '9px 16px', borderRadius: '10px', border: 'none', background: pdfLoading ? D.sectionBg : 'linear-gradient(135deg, #EF4444, #DC2626)', color: pdfLoading ? D.muted : '#fff', fontSize: '13px', fontWeight: 700, cursor: pdfLoading ? 'not-allowed' : 'pointer', boxShadow: pdfLoading ? 'none' : '0 4px 14px rgba(239,68,68,0.3)', opacity: payments.length === 0 ? 0.5 : 1 }}>
            {pdfLoading ? <><div style={{ width: 13, height: 13, border: `2px solid ${D.muted}`, borderTopColor: '#EF4444', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} /> Generating...</> : <><FileText size={14} /> Download PDF ({payments.length})</>}
          </button>
          <button onClick={() => setShowRecord(true)} style={{ display: 'flex', alignItems: 'center', gap: '7px', padding: '9px 16px', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg,#10B981,#059669)', color: '#fff', fontSize: '13px', fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 14px rgba(16,185,129,0.35)' }}>
            <Plus size={14} /> Record Payment
          </button>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '14px', marginBottom: '24px' }}>
        <StatCard icon={DollarSign} label="Total Revenue" value={`₹${totalRevenue.toLocaleString()}`} sub={`${paidPayments.length} successful`} color="#10B981" D={D} />
        <StatCard icon={CreditCard} label="Total Transactions" value={payments.length} sub="All time" color="#0EA5E9" D={D} />
        <StatCard icon={AlertCircle} label="Pending" value={pending} sub="Awaiting payment" color="#F59E0B" D={D} />
        <StatCard icon={TrendingUp} label="Failed" value={failed} sub="Needs attention" color="#EF4444" D={D} />
      </div>

      {/* Revenue Chart */}
      <div style={{ ...D.cardFlat, padding: '22px', marginBottom: '20px' }}>
        <h3 style={{ fontSize: '14px', fontWeight: 700, color: D.text, margin: '0 0 16px' }}>Monthly Revenue (Last 6 Months)</h3>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={monthlyRevenue} barSize={28}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
            <Tooltip formatter={v => [`₹${v.toLocaleString()}`, 'Revenue']} contentStyle={tooltipStyle} />
            <Bar dataKey="amount" fill="#10B981" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Filters */}
      <div style={{ ...D.cardFlat, padding: '14px 18px', marginBottom: '14px', display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
          <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: D.muted }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Member ya Transaction ID search karein..." style={{ ...D.input, width: '100%', height: '36px', paddingLeft: '36px', paddingRight: '12px', fontSize: '13px', boxSizing: 'border-box', fontFamily: "'Inter',sans-serif" }} />
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {['All', 'Paid', 'Pending', 'Failed', 'Refunded'].map(s => (
            <button key={s} onClick={() => setFilterStatus(s)} style={{ padding: '7px 14px', borderRadius: '8px', border: '1px solid', borderColor: filterStatus === s ? '#10B981' : D.borderMd, background: filterStatus === s ? (D.isDark ? 'rgba(16,185,129,0.15)' : '#ECFDF5') : D.sectionBg, color: filterStatus === s ? '#059669' : D.muted, fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>{s}</button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{ ...D.cardFlat, overflow: 'hidden' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: D.muted }}>
            <div style={{ width: '30px', height: '30px', border: '3px solid #10B981', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 12px' }} />
            <p style={{ fontSize: '13px' }}>Payments load ho rahe hain...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: D.muted }}>
            <DollarSign size={40} style={{ margin: '0 auto 12px', opacity: 0.3, display: 'block' }} />
            <p style={{ fontSize: '14px', fontWeight: 600, color: D.textSub }}>Koi payment nahi mili</p>
            <p style={{ fontSize: '12px' }}>Jab bhi payment hogi, yahan dikhegi.</p>
          </div>
        ) : (
          <div className="admin-table-container">
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '700px' }}>
              <thead style={{ background: D.sectionBg }}>
                <tr>
                  {['Transaction ID', 'Member', 'Plan', 'Amount', 'Method', 'Date', 'Status', ''].map(h => (
                    <th key={h} style={{ textAlign: 'left', padding: '12px 16px', fontSize: '11px', color: D.faint, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: D.divider, whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(p => (
                  <tr key={p._id} style={{ borderBottom: D.divider }}
                    onMouseEnter={e => e.currentTarget.style.background = D.isDark ? 'rgba(16,185,129,0.05)' : '#FAFBFC'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '12px 16px', fontSize: '11.5px', color: '#0EA5E9', fontWeight: 700, fontFamily: 'monospace' }}>{p.transactionId}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '30px', height: '30px', borderRadius: '8px', background: 'linear-gradient(135deg,#10B981,#059669)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '12px', flexShrink: 0 }}>
                          {(p.user?.name || '?')[0]?.toUpperCase()}
                        </div>
                        <div>
                          <div style={{ fontSize: '13px', fontWeight: 600, color: D.text }}>{p.user?.name || 'Unknown'}</div>
                          <div style={{ fontSize: '11px', color: D.muted }}>{p.user?.email}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '12px 16px', fontSize: '12.5px', color: D.muted, fontWeight: 500 }}>{p.planName}</td>
                    <td style={{ padding: '12px 16px', fontSize: '14px', color: D.text, fontWeight: 800 }}>₹{p.amount?.toLocaleString()}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{ fontSize: '12px', fontWeight: 700, color: methodColor[p.paymentMethod] || D.muted }}>{p.paymentMethod}</span>
                    </td>
                    <td style={{ padding: '12px 16px', fontSize: '12.5px', color: D.muted, whiteSpace: 'nowrap' }}>{fmtDate(p.paymentDate || p.createdAt)}</td>
                    <td style={{ padding: '12px 16px' }}><Badge val={p.status} map={statusMap} /></td>
                    <td style={{ padding: '12px 16px' }}>
                      <button onClick={() => setViewPayment(p)} style={{ width: '28px', height: '28px', borderRadius: '7px', border: `1px solid ${D.borderMd}`, background: D.sectionBg, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: D.muted }}>
                        <Eye size={13} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Invoice Detail Modal */}
      {viewPayment && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div style={{ ...D.cardFlat, borderRadius: '20px', width: '100%', maxWidth: '420px', boxShadow: D.isDark ? '0 25px 60px rgba(0,0,0,0.6)' : '0 25px 60px rgba(0,0,0,0.2)', overflow: 'hidden' }}>
            <div style={{ padding: '20px 24px', borderBottom: D.divider, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: D.text }}>Payment Invoice</h3>
              <button onClick={() => setViewPayment(null)} style={{ background: D.isDark ? 'rgba(255,255,255,0.08)' : '#F1F5F9', border: 'none', borderRadius: '8px', width: '32px', height: '32px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: D.muted }}><X size={16} /></button>
            </div>
            <div style={{ padding: '24px' }}>
              <div style={{ textAlign: 'center', marginBottom: '20px', padding: '20px', ...D.row, borderRadius: '14px' }}>
                <div style={{ fontSize: '36px', fontWeight: 900, color: D.text }}>₹{viewPayment.amount?.toLocaleString()}</div>
                <div style={{ marginTop: '8px' }}><Badge val={viewPayment.status} map={statusMap} /></div>
              </div>
              {[['Transaction ID', viewPayment.transactionId], ['Member', viewPayment.user?.name || 'N/A'], ['Email', viewPayment.user?.email || 'N/A'], ['Plan', viewPayment.planName], ['Payment Method', viewPayment.paymentMethod], ['Payment Date', fmtDate(viewPayment.paymentDate || viewPayment.createdAt)]].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: D.divider, gap: '12px' }}>
                  <span style={{ fontSize: '12.5px', color: D.muted, flexShrink: 0 }}>{k}</span>
                  <span style={{ fontSize: '13px', color: D.text, fontWeight: 600, textAlign: 'right', wordBreak: 'break-all' }}>{v}</span>
                </div>
              ))}
              <button onClick={() => { navigator.clipboard?.writeText(`FitElite Payment Receipt\n\nTransaction: ${viewPayment.transactionId}\nMember: ${viewPayment.user?.name}\nPlan: ${viewPayment.planName}\nAmount: ₹${viewPayment.amount}\nDate: ${fmtDate(viewPayment.paymentDate || viewPayment.createdAt)}\nStatus: ${viewPayment.status}`); toast.success('Receipt copied!') }}
                style={{ width: '100%', marginTop: '16px', padding: '10px', borderRadius: '10px', border: `1px solid ${D.borderMd}`, background: D.sectionBg, color: D.muted, fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>
                📋 Copy Receipt
              </button>
            </div>
          </div>
        </div>
      )}

      {showRecord && <RecordPaymentModal onClose={() => setShowRecord(false)} onSuccess={fetchPayments} D={D} />}
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
