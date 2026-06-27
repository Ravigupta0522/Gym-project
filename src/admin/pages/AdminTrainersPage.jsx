import { useState } from 'react'
import { Plus, Edit2, Trash2, X, Check, Star, DollarSign } from 'lucide-react'
import { useAdminTheme } from '../utils/adminDark'

const specialtyColors = {
  'Strength Training': { bg: '#FEF3C7', text: '#D97706' },
  'Yoga & Flexibility': { bg: '#EDE9FE', text: '#7C3AED' },
  'Cardio & HIIT': { bg: '#ECFDF5', text: '#059669' },
  'CrossFit': { bg: '#FEE2E2', text: '#DC2626' },
  'Swimming': { bg: '#E0F2FE', text: '#0284C7' },
  'Nutrition Coaching': { bg: '#FCE7F3', text: '#DB2777' },
  'Boxing': { bg: '#FEF9C3', text: '#CA8A04' },
}

const initial = [
  { id: 'T001', name: 'Marcus Rivera', email: 'marcus@gym.com', phone: '+91 98000 11111', specialty: 'Strength Training', experience: 8, rating: 4.9, members: 45, status: 'Active' },
  { id: 'T002', name: 'Aisha Patel', email: 'aisha@gym.com', phone: '+91 98000 22222', specialty: 'Yoga & Flexibility', experience: 5, rating: 4.7, members: 38, status: 'Active' },
  { id: 'T003', name: 'James Thornton', email: 'james@gym.com', phone: '+91 98000 33333', specialty: 'Cardio & HIIT', experience: 6, rating: 4.8, members: 52, status: 'Active' },
  { id: 'T004', name: 'Sophia Kim', email: 'sophia@gym.com', phone: '+91 98000 44444', specialty: 'CrossFit', experience: 4, rating: 4.6, members: 30, status: 'On Leave' },
  { id: 'T005', name: 'Raj Mehta', email: 'raj@gym.com', phone: '+91 98000 55555', specialty: 'Boxing', experience: 10, rating: 5.0, members: 28, status: 'Active' },
  { id: 'T006', name: 'Nina Foster', email: 'nina@gym.com', phone: '+91 98000 66666', specialty: 'Nutrition Coaching', experience: 7, rating: 4.5, members: 60, status: 'Active' },
]

const avatarBgs = ['#10B981', '#0EA5E9', '#8B5CF6', '#F59E0B', '#EF4444', '#14B8A6']
const statusMap = { Active: { bg: '#ECFDF5', text: '#059669' }, 'On Leave': { bg: '#FFF7ED', text: '#D97706' }, Inactive: { bg: '#F1F5F9', text: '#64748B' } }

const salaryData = [
  { id: 'T001', name: 'Marcus Rivera', base: 45000, classes: 48, bonus: 9600, total: 54600 },
  { id: 'T002', name: 'Aisha Patel', base: 38000, classes: 42, bonus: 8400, total: 46400 },
  { id: 'T003', name: 'James Thornton', base: 42000, classes: 36, bonus: 7200, total: 49200 },
  { id: 'T004', name: 'Sophia Kim', base: 35000, classes: 28, bonus: 5600, total: 40600 },
  { id: 'T005', name: 'Raj Mehta', base: 50000, classes: 30, bonus: 6000, total: 56000 },
  { id: 'T006', name: 'Nina Foster', base: 40000, classes: 38, bonus: 7600, total: 47600 },
]

const leaveRequests = [
  { trainer: 'Sophia Kim', id: 'T004', dates: 'Jul 10–12, 2025', reason: 'Personal', status: 'Pending' },
  { trainer: 'Raj Mehta', id: 'T005', dates: 'Jul 20–21, 2025', reason: 'Medical', status: 'Approved' },
  { trainer: 'Marcus Rivera', id: 'T001', dates: 'Aug 1–3, 2025', reason: 'Vacation', status: 'Pending' },
]

function Badge({ val, map }) {
  const c = (map && map[val]) || { bg: '#F1F5F9', text: '#64748B' }
  return <span style={{ background: c.bg, color: c.text, padding: '3px 10px', borderRadius: '20px', fontSize: '11.5px', fontWeight: 600 }}>{val}</span>
}

function Modal({ title, onClose, children, D }) {
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div style={{ ...D.cardFlat, borderRadius: '20px', width: '100%', maxWidth: '480px', boxShadow: D.isDark ? '0 25px 60px rgba(0,0,0,0.6)' : '0 25px 60px rgba(0,0,0,0.2)', overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px', borderBottom: D.divider, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: D.text }}>{title}</h3>
          <button onClick={onClose} style={{ background: D.isDark ? 'rgba(255,255,255,0.08)' : '#F1F5F9', border: 'none', borderRadius: '8px', width: '32px', height: '32px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: D.muted }}><X size={16} /></button>
        </div>
        <div style={{ padding: '24px' }}>{children}</div>
      </div>
    </div>
  )
}

export default function AdminTrainersPage() {
  const D = useAdminTheme()
  const [trainers, setTrainers] = useState(initial)
  const [showModal, setShowModal] = useState(false)
  const [editId, setEditId] = useState(null)
  const [deleteId, setDeleteId] = useState(null)
  const [salaryTrainer, setSalaryTrainer] = useState(null)
  const [activeTab, setActiveTab] = useState('Trainers')
  const [form, setForm] = useState({ name: '', email: '', phone: '', specialty: 'Strength Training', experience: '', status: 'Active' })

  const inputStyle = { ...D.input, width: '100%', height: '40px', padding: '0 12px', fontSize: '13.5px', boxSizing: 'border-box', fontFamily: "'Inter', sans-serif", marginBottom: '14px' }
  const labelStyle = { display: 'block', fontSize: '12px', fontWeight: 600, color: D.muted, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }

  const openAdd = () => { setForm({ name: '', email: '', phone: '', specialty: 'Strength Training', experience: '', status: 'Active' }); setEditId(null); setShowModal(true) }
  const openEdit = (t) => { setForm({ ...t }); setEditId(t.id); setShowModal(true) }
  const save = () => {
    if (!form.name || !form.email) return
    if (editId) setTrainers(p => p.map(t => t.id === editId ? { ...t, ...form } : t))
    else setTrainers(p => [...p, { ...form, id: 'T' + String(p.length + 1).padStart(3, '0'), rating: 4.5, members: 0 }])
    setShowModal(false)
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: D.text, margin: 0 }}>Trainers</h1>
          <p style={{ fontSize: '13px', color: D.muted, marginTop: '4px' }}>{trainers.length} trainers on staff</p>
        </div>
        <button onClick={openAdd} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'linear-gradient(135deg, #10B981, #059669)', color: '#fff', border: 'none', borderRadius: '10px', padding: '10px 18px', fontSize: '13.5px', fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 14px rgba(16,185,129,0.35)' }}>
          <Plus size={16} /> Add Trainer
        </button>
      </div>

      {/* Tabs */}
      <div style={{ overflowX: 'auto', marginBottom: '20px' }}>
        <div style={{ display: 'flex', gap: '4px', background: D.isDark ? '#0F172A' : '#F1F5F9', borderRadius: '12px', padding: '4px', width: 'max-content' }}>
          {['Trainers', 'Salary', 'Leave Requests', 'Attendance'].map(t => (
            <button key={t} onClick={() => setActiveTab(t)} style={{ padding: '8px 16px', borderRadius: '9px', border: 'none', fontSize: '13px', fontWeight: 600, cursor: 'pointer', background: activeTab === t ? (D.isDark ? '#1E293B' : '#fff') : 'transparent', color: activeTab === t ? D.text : D.muted, boxShadow: activeTab === t ? '0 1px 4px rgba(0,0,0,0.12)' : 'none', transition: 'all 0.2s' }}>{t}</button>
          ))}
        </div>
      </div>

      {/* Trainer Cards */}
      {activeTab === 'Trainers' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
          {trainers.map((t, i) => (
            <div key={t.id} style={{ ...D.card, padding: '22px', transition: 'transform 0.2s, box-shadow 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = D.isDark ? '0 0 0 1px rgba(16,185,129,0.3), 0 12px 40px rgba(0,0,0,0.5)' : '0 8px 32px rgba(0,0,0,0.10)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = D.card.boxShadow }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: avatarBgs[i % avatarBgs.length], display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '16px', fontWeight: 700 }}>
                    {t.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 700, color: D.text }}>{t.name}</div>
                    <div style={{ fontSize: '11.5px', color: D.muted }}>{t.id}</div>
                  </div>
                </div>
                <Badge val={t.status} map={statusMap} />
              </div>
              <div style={{ marginBottom: '12px' }}><Badge val={t.specialty} map={specialtyColors} /></div>
              <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
                {[['Experience', `${t.experience}y`, D.text], ['Members', t.members, D.text], ['Rating', t.rating, '#F59E0B']].map(([lbl, val, clr]) => (
                  <div key={lbl} style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '18px', fontWeight: 700, color: clr, display: 'flex', alignItems: 'center', gap: '3px', justifyContent: 'center' }}>
                      {lbl === 'Rating' && <Star size={14} fill="#F59E0B" />}{val}
                    </div>
                    <div style={{ fontSize: '11px', color: D.muted }}>{lbl}</div>
                  </div>
                ))}
              </div>
              <div style={{ fontSize: '12px', color: D.muted, marginBottom: '12px' }}>{t.email}</div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={() => openEdit(t)} style={{ flex: 1, padding: '8px', borderRadius: '8px', border: `1px solid ${D.borderMd}`, background: D.sectionBg, color: '#0EA5E9', fontSize: '12.5px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}><Edit2 size={13} /> Edit</button>
                <button onClick={() => setSalaryTrainer(t)} style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid rgba(16,185,129,0.3)', background: D.isDark ? 'rgba(16,185,129,0.1)' : '#ECFDF5', color: '#10B981', fontSize: '12.5px', fontWeight: 600, cursor: 'pointer' }}><DollarSign size={13} /></button>
                <button onClick={() => setDeleteId(t.id)} style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid rgba(239,68,68,0.3)', background: D.isDark ? 'rgba(239,68,68,0.1)' : '#FFF5F5', color: '#EF4444', fontSize: '12.5px', fontWeight: 600, cursor: 'pointer' }}><Trash2 size={13} /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Salary Tab */}
      {activeTab === 'Salary' && (
        <div style={{ ...D.cardFlat, overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', borderBottom: D.divider }}>
            <h3 style={{ margin: 0, fontSize: '14px', fontWeight: 700, color: D.text }}>Salary Management — July 2025</h3>
            <div style={{ fontSize: '12.5px', color: D.muted }}>Base + ₹200 per class</div>
          </div>
          <div className="admin-table-container">
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '650px' }}>
              <thead style={{ background: D.sectionBg }}>
                <tr>{['Trainer', 'Base Salary', 'Classes', 'Bonus', 'Total Payout', 'Action'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '10px 16px', fontSize: '10.5px', color: D.faint, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: D.divider }}>{h}</th>
                ))}</tr>
              </thead>
              <tbody>
                {salaryData.map(s => (
                  <tr key={s.id} style={{ borderBottom: D.divider }}
                    onMouseEnter={e => e.currentTarget.style.background = D.isDark ? 'rgba(16,185,129,0.05)' : '#FAFBFC'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '12px 16px', fontSize: '13px', fontWeight: 600, color: D.text }}>{s.name}</td>
                    <td style={{ padding: '12px 16px', fontSize: '12.5px', color: D.muted }}>₹{s.base.toLocaleString()}</td>
                    <td style={{ padding: '12px 16px', fontSize: '13px', fontWeight: 700, color: D.text }}>{s.classes}</td>
                    <td style={{ padding: '12px 16px', fontSize: '12.5px', color: '#10B981', fontWeight: 600 }}>+₹{s.bonus.toLocaleString()}</td>
                    <td style={{ padding: '12px 16px', fontSize: '14px', fontWeight: 700, color: D.text }}>₹{s.total.toLocaleString()}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <button style={{ padding: '5px 12px', borderRadius: '8px', border: 'none', background: 'linear-gradient(135deg,#10B981,#059669)', color: '#fff', fontSize: '11.5px', fontWeight: 600, cursor: 'pointer' }}>Pay</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Leave Requests */}
      {activeTab === 'Leave Requests' && (
        <div style={{ ...D.cardFlat, overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: D.divider }}>
            <h3 style={{ margin: 0, fontSize: '14px', fontWeight: 700, color: D.text }}>Trainer Leave Requests</h3>
          </div>
          {leaveRequests.map((lr, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px 20px', borderBottom: D.divider, flexWrap: 'wrap' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: ['#10B981', '#EF4444', '#8B5CF6'][i % 3], display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '13px', fontWeight: 700, flexShrink: 0 }}>{lr.trainer.split(' ').map(w => w[0]).join('')}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '13.5px', fontWeight: 600, color: D.text }}>{lr.trainer}</div>
                <div style={{ fontSize: '12px', color: D.muted, marginTop: '2px' }}>{lr.dates} · {lr.reason}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ background: lr.status === 'Approved' ? (D.isDark ? 'rgba(16,185,129,0.15)' : '#ECFDF5') : (D.isDark ? 'rgba(245,158,11,0.15)' : '#FFF7ED'), color: lr.status === 'Approved' ? '#059669' : '#D97706', padding: '3px 12px', borderRadius: '20px', fontSize: '11.5px', fontWeight: 600 }}>{lr.status}</span>
                {lr.status === 'Pending' && (
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button style={{ padding: '6px 12px', borderRadius: '8px', border: 'none', background: 'linear-gradient(135deg,#10B981,#059669)', color: '#fff', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>Approve</button>
                    <button style={{ padding: '6px 12px', borderRadius: '8px', border: '1px solid rgba(239,68,68,0.3)', background: D.isDark ? 'rgba(239,68,68,0.1)' : '#FFF5F5', color: '#EF4444', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>Reject</button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Attendance Tab */}
      {activeTab === 'Attendance' && (
        <div style={{ ...D.cardFlat, padding: '20px', overflow: 'hidden' }}>
          <h3 style={{ fontSize: '14px', fontWeight: 700, color: D.text, margin: '0 0 16px' }}>Trainer Attendance — July 2025</h3>
          {trainers.map((t, i) => (
            <div key={t.id} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '12px', borderRadius: '10px', ...D.row, marginBottom: '8px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flex: 1 }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: avatarBgs[i % avatarBgs.length], display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '12px', fontWeight: 700, flexShrink: 0 }}>{t.name.split(' ').map(w => w[0]).join('').slice(0, 2)}</div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: D.text }}>{t.name}</div>
                  <div style={{ fontSize: '11.5px', color: D.muted }}>{t.specialty}</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                <div style={{ textAlign: 'center' }}><div style={{ fontSize: '16px', fontWeight: 700, color: '#10B981' }}>{22 - i}</div><div style={{ fontSize: '10px', color: D.muted }}>Present</div></div>
                <div style={{ textAlign: 'center' }}><div style={{ fontSize: '16px', fontWeight: 700, color: '#EF4444' }}>{i < 4 ? 1 : 2}</div><div style={{ fontSize: '10px', color: D.muted }}>Off</div></div>
                <span style={{ background: t.status === 'Active' ? (D.isDark ? 'rgba(16,185,129,0.15)' : '#ECFDF5') : (D.isDark ? 'rgba(245,158,11,0.15)' : '#FFF7ED'), color: t.status === 'Active' ? '#059669' : '#D97706', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600 }}>{t.status}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Salary Modal */}
      {salaryTrainer && (
        <Modal title={`Salary — ${salaryTrainer.name}`} onClose={() => setSalaryTrainer(null)} D={D}>
          {(() => { const s = salaryData.find(s => s.id === salaryTrainer.id); return s ? (
            <div>
              {[['Base Salary', `₹${s.base.toLocaleString()}`], ['Classes Conducted', s.classes], ['Class Bonus', `₹${s.bonus.toLocaleString()}`], ['Total Payout', `₹${s.total.toLocaleString()}`]].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: D.divider }}>
                  <span style={{ fontSize: '12.5px', color: D.muted }}>{k}</span>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: D.text }}>{v}</span>
                </div>
              ))}
              <button style={{ width: '100%', marginTop: '16px', padding: '12px', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg,#10B981,#059669)', color: '#fff', fontSize: '13.5px', fontWeight: 700, cursor: 'pointer' }}>Process Payment</button>
            </div>
          ) : null })()}
        </Modal>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <Modal title={editId ? 'Edit Trainer' : 'Add New Trainer'} onClose={() => setShowModal(false)} D={D}>
          {[['Full Name', 'name', 'text', 'Trainer Name'], ['Email', 'email', 'email', 'trainer@gym.com'], ['Phone', 'phone', 'text', '+91 99999 99999'], ['Experience (Years)', 'experience', 'number', '5']].map(([lbl, key, type, ph]) => (
            <div key={key}>
              <label style={labelStyle}>{lbl}</label>
              <input value={form[key]} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} placeholder={ph} type={type} style={inputStyle} />
            </div>
          ))}
          <label style={labelStyle}>Specialty</label>
          <select value={form.specialty} onChange={e => setForm(p => ({ ...p, specialty: e.target.value }))} style={inputStyle}>
            {Object.keys(specialtyColors).map(s => <option key={s}>{s}</option>)}
          </select>
          <label style={labelStyle}>Status</label>
          <select value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value }))} style={inputStyle}>
            <option>Active</option><option>On Leave</option><option>Inactive</option>
          </select>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '8px' }}>
            <button onClick={() => setShowModal(false)} style={{ padding: '10px 20px', borderRadius: '10px', border: `1px solid ${D.borderMd}`, background: D.sectionBg, color: D.muted, fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Cancel</button>
            <button onClick={save} style={{ padding: '10px 20px', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg, #10B981, #059669)', color: '#fff', fontSize: '13px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}><Check size={14} />{editId ? 'Save' : 'Add Trainer'}</button>
          </div>
        </Modal>
      )}

      {/* Delete Modal */}
      {deleteId && (
        <Modal title="Delete Trainer" onClose={() => setDeleteId(null)} D={D}>
          <p style={{ fontSize: '13.5px', color: D.textSub, marginBottom: '20px' }}>Are you sure you want to remove this trainer from the system?</p>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
            <button onClick={() => setDeleteId(null)} style={{ padding: '10px 20px', borderRadius: '10px', border: `1px solid ${D.borderMd}`, background: D.sectionBg, color: D.muted, fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Cancel</button>
            <button onClick={() => { setTrainers(p => p.filter(t => t.id !== deleteId)); setDeleteId(null) }} style={{ padding: '10px 20px', borderRadius: '10px', border: 'none', background: '#EF4444', color: '#fff', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Delete</button>
          </div>
        </Modal>
      )}
    </div>
  )
}
