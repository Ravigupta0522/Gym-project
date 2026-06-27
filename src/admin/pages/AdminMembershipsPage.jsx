import { useState, useEffect } from 'react'
import { Plus, Edit2, Trash2, X, Check, Users, Calendar, CreditCard, TrendingUp, RefreshCw } from 'lucide-react'
import { plansAPI, authAPI } from '../../services/api'
import { useAdminTheme } from '../utils/adminDark'
import toast from 'react-hot-toast'

// ─── Modal ────────────────────────────────────────────────────────
function Modal({ title, onClose, children }) {
  const D = useAdminTheme()
  return (
    <div style={{ position: 'fixed', inset: 0, background: D.overlay, backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div style={{ ...D.card, width: '100%', maxWidth: '500px', overflow: 'hidden', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ padding: '20px 24px', borderBottom: D.divider, display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, background: D.card.background, zIndex: 1 }}>
          <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: D.text }}>{title}</h3>
          <button onClick={onClose} style={{ ...D.btn, borderRadius: '8px', width: '32px', height: '32px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><X size={16} /></button>
        </div>
        <div style={{ padding: '24px' }}>{children}</div>
      </div>
    </div>
  )
}

// ─── Helpers ──────────────────────────────────────────────────────
function daysLeft(endDate) {
  if (!endDate) return 0
  const diff = new Date(endDate) - new Date()
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
}

function fmtDate(d) {
  if (!d) return '—'
  return new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}

// ─── Main Component ───────────────────────────────────────────────
export default function AdminMembershipsPage() {
  const D = useAdminTheme()
  const [activeTab, setActiveTab] = useState('subscribers')
  const [plans, setPlans] = useState([])
  const [users, setUsers] = useState([])
  const [loadingPlans, setLoadingPlans] = useState(true)
  const [loadingUsers, setLoadingUsers] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editId, setEditId] = useState(null)
  const [deleteId, setDeleteId] = useState(null)
  const [form, setForm] = useState({ name: '', price: '', duration: '1 Month', featuresText: '', popular: false, color: '#10B981' })

  const inputStyle = {
    ...D.input,
    width: '100%',
    height: '40px',
    padding: '0 12px',
    fontSize: '13.5px',
    boxSizing: 'border-box',
    marginBottom: '14px'
  }
  const labelStyle = {
    display: 'block',
    fontSize: '12px',
    fontWeight: 600,
    color: D.muted,
    marginBottom: '6px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  }

  // ── Fetch Plans ──────────────────────────────────────────────────
  const fetchPlans = async () => {
    setLoadingPlans(true)
    try {
      const res = await plansAPI.getAll()
      if (res.data.success) setPlans(res.data.data)
    } catch { toast.error('Plans load nahi ho sake') }
    finally { setLoadingPlans(false) }
  }

  // ── Fetch Users ──────────────────────────────────────────────────
  const fetchUsers = async () => {
    setLoadingUsers(true)
    try {
      const res = await authAPI.getAllUsers()
      if (res.data.success) setUsers(res.data.data)
    } catch { toast.error('Users load nahi ho sake') }
    finally { setLoadingUsers(false) }
  }

  useEffect(() => {
    fetchPlans()
    fetchUsers()
  }, [])

  // ── Active subscribers = users with a planId ─────────────────────
  const subscribers = users.filter(u => u.userMembership?.planId != null)

  // ── Plan CRUD ────────────────────────────────────────────────────
  const openAdd = () => { setForm({ name: '', price: '', duration: '1 Month', featuresText: '', popular: false, color: '#10B981' }); setEditId(null); setShowModal(true) }
  const openEdit = (p) => { setForm({ ...p, price: p.price, featuresText: (p.features || []).join('\n') }); setEditId(p._id); setShowModal(true) }

  const save = async () => {
    if (!form.name || !form.price) { toast.error('Name aur Price zaroori hai'); return }
    const features = form.featuresText.split('\n').filter(Boolean)
    const payload = { name: form.name, price: Number(form.price), duration: form.duration, features, popular: form.popular, color: form.color }
    try {
      if (editId) {
        const res = await plansAPI.update(editId, payload)
        if (res.data.success) { setPlans(prev => prev.map(pl => pl._id === editId ? res.data.data : pl)); toast.success('Plan update ho gaya') }
      } else {
        const res = await plansAPI.create(payload)
        if (res.data.success) { setPlans(prev => [res.data.data, ...prev]); toast.success('Plan create ho gaya! 🎉') }
      }
      setShowModal(false)
    } catch (err) { toast.error(err.response?.data?.message || 'Save nahi ho saka') }
  }

  const deletePlan = async () => {
    try {
      await plansAPI.delete(deleteId)
      setPlans(prev => prev.filter(pl => pl._id !== deleteId))
      toast.success('Plan delete ho gaya')
    } catch { toast.error('Delete nahi ho saka') }
    finally { setDeleteId(null) }
  }

  // ── Summary Stats ─────────────────────────────────────────────────
  const totalRevenue = subscribers.reduce((sum, u) => {
    const plan = plans.find(p => p._id === (u.userMembership?.planId?._id || u.userMembership?.planId))
    return sum + (plan?.price || 0)
  }, 0)
  const expiringThisWeek = subscribers.filter(u => {
    const dl = daysLeft(u.userMembership?.endDate)
    return dl > 0 && dl <= 7
  }).length

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: D.text, margin: 0 }}>Membership Management</h1>
          <p style={{ fontSize: '13px', color: D.muted, marginTop: '4px' }}>Subscribers aur plans manage karein</p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={() => { fetchPlans(); fetchUsers() }} style={{ display: 'flex', alignItems: 'center', gap: '6px', ...D.btn, borderRadius: '10px', padding: '10px 14px', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>
            <RefreshCw size={14} /> Refresh
          </button>
          <button onClick={openAdd} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'linear-gradient(135deg, #10B981, #059669)', color: '#fff', border: 'none', borderRadius: '10px', padding: '10px 18px', fontSize: '13.5px', fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 14px rgba(16,185,129,0.35)' }}>
            <Plus size={16} /> Create Plan
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '12px', marginBottom: '24px' }}>
        {[
          { label: 'Active Subscribers', value: subscribers.length, color: '#10B981', icon: Users },
          { label: 'Monthly Revenue', value: `₹${totalRevenue.toLocaleString()}`, color: '#0EA5E9', icon: CreditCard },
          { label: 'Total Plans', value: plans.length, color: '#8B5CF6', icon: TrendingUp },
          { label: 'Expiring This Week', value: expiringThisWeek, color: '#EF4444', icon: Calendar },
        ].map(s => (
          <div key={s.label} style={{ background: D.statusBg(s.color), borderRadius: '12px', padding: '16px', border: `1px solid ${D.isDark ? s.color + '33' : s.color + '22'}`, display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <s.icon size={18} color="#fff" />
            </div>
            <div>
              <div style={{ fontSize: '20px', fontWeight: 800, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: '11.5px', color: D.muted, fontWeight: 500 }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '4px', background: D.sectionBg, borderRadius: '12px', padding: '4px', marginBottom: '20px', width: 'fit-content' }}>
        {[['subscribers', 'Active Subscribers'], ['plans', 'Membership Plans']].map(([t, label]) => (
          <button key={t} onClick={() => setActiveTab(t)} style={{ padding: '8px 18px', borderRadius: '9px', border: 'none', fontSize: '13px', fontWeight: 600, cursor: 'pointer', background: activeTab === t ? (D.isDark ? '#1E293B' : '#fff') : 'transparent', color: activeTab === t ? D.text : D.muted, boxShadow: activeTab === t ? (D.isDark ? '0 4px 12px rgba(0,0,0,0.25)' : '0 1px 4px rgba(0,0,0,0.08)') : 'none', transition: 'all 0.2s' }}>{label}</button>
        ))}
      </div>

      {/* ── Subscribers Tab ─────────────────────────────────────────── */}
      {activeTab === 'subscribers' && (
        <div style={{ ...D.card, overflow: 'hidden' }}>
          {loadingUsers ? (
            <div style={{ textAlign: 'center', padding: '60px 0', color: D.muted }}>
              <div style={{ width: '30px', height: '30px', border: '3px solid #10B981', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 12px' }} />
              <p style={{ fontSize: '13px' }}>Loading subscribers...</p>
            </div>
          ) : subscribers.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: D.muted }}>
              <Users size={40} style={{ margin: '0 auto 12px', opacity: 0.4, display: 'block' }} />
              <p style={{ fontSize: '14px', fontWeight: 600, color: D.textSub }}>Abhi tak kisi ne plan nahi liya</p>
              <p style={{ fontSize: '12px' }}>Jab bhi koi user plan purchase karega, yahan dikhega.</p>
            </div>
          ) : (
            <div className="admin-table-container">
              <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '700px' }}>
                <thead style={{ background: D.isDark ? 'rgba(15,23,42,0.6)' : '#F8FAFC' }}>
                  <tr>
                    {['Member', 'Email', 'Plan', 'Start Date', 'End Date', 'Days Left', 'Status'].map(h => (
                      <th key={h} style={{ textAlign: 'left', padding: '12px 16px', fontSize: '11px', color: D.muted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: D.divider, whiteSpace: 'nowrap' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {subscribers.map(u => {
                    const planObj = u.userMembership?.planId
                    const planName = typeof planObj === 'object' ? planObj?.name : plans.find(p => p._id === planObj)?.name
                    const planColor = typeof planObj === 'object' ? planObj?.color : plans.find(p => p._id === planObj)?.color || '#10B981'
                    const planPrice = typeof planObj === 'object' ? planObj?.price : plans.find(p => p._id === planObj)?.price
                    const dl = daysLeft(u.userMembership?.endDate)
                    const isExpired = dl === 0
                    const isExpiring = dl > 0 && dl <= 7

                    return (
                      <tr key={u._id} style={{ borderBottom: D.divider, transition: 'background 0.2s' }}
                        onMouseEnter={e => e.currentTarget.style.background = D.isDark ? 'rgba(16,185,129,0.06)' : '#FAFBFC'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                        <td style={{ padding: '13px 16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div style={{ width: '34px', height: '34px', borderRadius: '10px', background: 'linear-gradient(135deg,#10B981,#059669)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '13px', flexShrink: 0 }}>
                              {u.name?.[0]?.toUpperCase()}
                            </div>
                            <span style={{ fontSize: '13px', fontWeight: 600, color: D.text }}>{u.name}</span>
                          </div>
                        </td>
                        <td style={{ padding: '13px 16px', fontSize: '12.5px', color: D.muted }}>{u.email}</td>
                        <td style={{ padding: '13px 16px' }}>
                          <div>
                            <span style={{ background: D.statusBg(planColor), color: planColor, padding: '3px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 700 }}>
                              {planName || 'Unknown Plan'}
                            </span>
                            {planPrice && <div style={{ fontSize: '11px', color: D.muted, marginTop: '3px', paddingLeft: '2px' }}>₹{planPrice?.toLocaleString()}</div>}
                          </div>
                        </td>
                        <td style={{ padding: '13px 16px', fontSize: '12.5px', color: D.textSub, whiteSpace: 'nowrap' }}>{fmtDate(u.userMembership?.startDate)}</td>
                        <td style={{ padding: '13px 16px', fontSize: '12.5px', color: D.textSub, whiteSpace: 'nowrap' }}>{fmtDate(u.userMembership?.endDate)}</td>
                        <td style={{ padding: '13px 16px' }}>
                          <span style={{
                            fontWeight: 700, fontSize: '13px',
                            color: isExpired ? '#EF4444' : isExpiring ? '#D97706' : '#10B981'
                          }}>
                            {isExpired ? 'Expired' : `${dl} days`}
                          </span>
                        </td>
                        <td style={{ padding: '13px 16px' }}>
                          <span style={{
                            padding: '3px 10px', borderRadius: '20px', fontSize: '11.5px', fontWeight: 600,
                            background: isExpired ? D.statusBg('#EF4444') : isExpiring ? D.statusBg('#D97706') : D.statusBg('#10B981'),
                            color: isExpired ? '#DC2626' : isExpiring ? '#D97706' : '#059669',
                          }}>
                            {isExpired ? 'Expired' : isExpiring ? 'Expiring Soon' : 'Active'}
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ── Plans Tab ───────────────────────────────────────────────── */}
      {activeTab === 'plans' && (
        <>
          {loadingPlans ? (
            <div style={{ textAlign: 'center', padding: '60px 0', color: D.muted }}>
              <div style={{ width: '30px', height: '30px', border: '3px solid #10B981', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 12px' }} />
              <p>Plans load ho rahe hain...</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '16px' }}>
              {plans.length === 0 && (
                <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '60px 0', color: D.muted }}>
                  <CreditCard size={40} style={{ margin: '0 auto 12px', opacity: 0.4, display: 'block' }} />
                  <p style={{ fontSize: '14px' }}>Koi plan nahi hai. "Create Plan" se shuru karein!</p>
                </div>
              )}
              {plans.map(pl => (
                <div key={pl._id} style={{ ...D.card, overflow: 'hidden', border: `2px solid ${pl.popular ? pl.color : (D.isDark ? 'rgba(16,185,129,0.18)' : '#F1F5F9')}`, boxShadow: pl.popular ? `0 8px 32px ${pl.color}22` : D.card.boxShadow, position: 'relative', transition: 'all 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                  {pl.popular && (
                    <div style={{ background: pl.color, color: '#fff', textAlign: 'center', fontSize: '11px', fontWeight: 700, padding: '6px', letterSpacing: '1px', textTransform: 'uppercase' }}>Most Popular</div>
                  )}
                  <div style={{ padding: '24px' }}>
                    <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: D.statusBg(pl.color), display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
                      <div style={{ width: '18px', height: '18px', borderRadius: '50%', background: pl.color }} />
                    </div>
                    <div style={{ fontSize: '16px', fontWeight: 700, color: D.text, marginBottom: '4px' }}>{pl.name}</div>
                    <div style={{ fontSize: '11.5px', color: D.muted, marginBottom: '12px' }}>{pl.duration}</div>
                    <div style={{ fontSize: '28px', fontWeight: 800, color: D.text, marginBottom: '4px' }}>₹{pl.price?.toLocaleString()}</div>
                    {/* Subscriber count for this plan */}
                    <div style={{ fontSize: '12px', color: D.muted, marginBottom: '16px' }}>
                      <span style={{ fontWeight: 700, color: '#10B981' }}>{subscribers.filter(u => {
                        const pid = u.userMembership?.planId?._id || u.userMembership?.planId
                        return pid === pl._id
                      }).length}</span> active subscribers
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
                      {(pl.features || []).map((f, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12.5px', color: D.textSub }}>
                          <div style={{ width: '18px', height: '18px', borderRadius: '50%', background: D.statusBg(pl.color), display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <Check size={10} color={pl.color} strokeWidth={3} />
                          </div>
                          {f}
                        </div>
                      ))}
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={() => openEdit(pl)} style={{ flex: 1, padding: '9px', borderRadius: '9px', border: `1px solid ${pl.color}`, background: `${pl.color}10`, color: pl.color, fontSize: '12.5px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
                        <Edit2 size={13} /> Edit
                      </button>
                      <button onClick={() => setDeleteId(pl._id)} style={{ padding: '9px 14px', borderRadius: '9px', border: D.isDark ? '1px solid rgba(239,68,68,0.2)' : '1px solid #FEE2E2', background: D.isDark ? 'rgba(239,68,68,0.15)' : '#FFF5F5', color: '#EF4444', fontSize: '12.5px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* Create / Edit Modal */}
      {showModal && (
        <Modal title={editId ? 'Edit Plan' : 'Create Plan'} onClose={() => setShowModal(false)}>
          <label style={labelStyle}>Plan Name</label>
          <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="e.g. Premium" style={inputStyle} />
          <label style={labelStyle}>Price (₹)</label>
          <input type="number" value={form.price} onChange={e => setForm(p => ({ ...p, price: e.target.value }))} placeholder="4999" style={inputStyle} />
          <label style={labelStyle}>Duration</label>
          <select value={form.duration} onChange={e => setForm(p => ({ ...p, duration: e.target.value }))} style={{ ...inputStyle, height: '40px', cursor: 'pointer' }}>
            {['1 Month', '3 Months', '6 Months', '12 Months'].map(d => <option key={d}>{d}</option>)}
          </select>
          <label style={labelStyle}>Accent Color</label>
          <input type="color" value={form.color} onChange={e => setForm(p => ({ ...p, color: e.target.value }))} style={{ ...inputStyle, height: '44px', padding: '4px 8px', cursor: 'pointer' }} />
          <label style={labelStyle}>Features (ek line mein ek feature)</label>
          <textarea value={form.featuresText} onChange={e => setForm(p => ({ ...p, featuresText: e.target.value }))} placeholder={'Gym Access\nLocker Room\nGroup Classes'} rows={5} style={{ ...D.input, width: '100%', borderRadius: '10px', padding: '10px 12px', fontSize: '13.5px', outline: 'none', boxSizing: 'border-box', fontFamily: "'Inter', sans-serif", marginBottom: '14px', resize: 'vertical' }} />
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', marginBottom: '20px', fontSize: '13px', color: D.textSub, fontWeight: 500 }}>
            <input type="checkbox" checked={form.popular} onChange={e => setForm(p => ({ ...p, popular: e.target.checked }))} style={{ width: '16px', height: '16px', accentColor: '#10B981' }} />
            Most Popular mark karein
          </label>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
            <button onClick={() => setShowModal(false)} style={{ padding: '10px 20px', borderRadius: '10px', ...D.btn, fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Cancel</button>
            <button onClick={save} style={{ padding: '10px 20px', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg, #10B981, #059669)', color: '#fff', fontSize: '13px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}><Check size={14} />{editId ? 'Save Changes' : 'Create Plan'}</button>
          </div>
        </Modal>
      )}

      {/* Delete Confirm */}
      {deleteId && (
        <Modal title="Plan Delete Karein" onClose={() => setDeleteId(null)}>
          <p style={{ fontSize: '13.5px', color: D.textSub, marginBottom: '20px', lineHeight: 1.6 }}>Kya aap sach mein is plan ko permanently delete karna chahte hain? Is plan ke active subscribers affect ho sakte hain.</p>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
            <button onClick={() => setDeleteId(null)} style={{ padding: '10px 20px', borderRadius: '10px', ...D.btn, fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Cancel</button>
            <button onClick={deletePlan} style={{ padding: '10px 20px', borderRadius: '10px', border: 'none', background: '#EF4444', color: '#fff', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Delete</button>
          </div>
        </Modal>
      )}

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
