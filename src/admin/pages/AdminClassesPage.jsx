import { useState } from 'react'
import { Plus, Edit2, Trash2, X, Check, Clock, Users } from 'lucide-react'
import { useAdminTheme } from '../utils/adminDark'

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const typeColors = {
  'Strength': { bg: '#FEF3C7', text: '#D97706' },
  'Cardio': { bg: '#ECFDF5', text: '#059669' },
  'Yoga': { bg: '#EDE9FE', text: '#7C3AED' },
  'HIIT': { bg: '#FEE2E2', text: '#DC2626' },
  'CrossFit': { bg: '#E0F2FE', text: '#0284C7' },
  'Pilates': { bg: '#FCE7F3', text: '#DB2777' },
  'Boxing': { bg: '#FEF9C3', text: '#CA8A04' },
  'Zumba': { bg: '#ECFDF5', text: '#059669' },
}
const trainers = ['Marcus Rivera', 'Aisha Patel', 'James Thornton', 'Sophia Kim', 'Raj Mehta', 'Nina Foster']
const initial = [
  { id: 'C001', name: 'Morning Strength', type: 'Strength', trainer: 'Marcus Rivera', day: 'Monday', time: '06:00 AM', duration: 60, capacity: 20, enrolled: 18, status: 'Active' },
  { id: 'C002', name: 'Sunrise Yoga', type: 'Yoga', trainer: 'Aisha Patel', day: 'Tuesday', time: '07:00 AM', duration: 45, capacity: 15, enrolled: 12, status: 'Active' },
  { id: 'C003', name: 'Power HIIT', type: 'HIIT', trainer: 'James Thornton', day: 'Wednesday', time: '05:30 PM', duration: 50, capacity: 25, enrolled: 25, status: 'Full' },
  { id: 'C004', name: 'CrossFit Elite', type: 'CrossFit', trainer: 'Sophia Kim', day: 'Thursday', time: '06:30 AM', duration: 60, capacity: 15, enrolled: 9, status: 'Active' },
  { id: 'C005', name: 'Evening Boxing', type: 'Boxing', trainer: 'Raj Mehta', day: 'Friday', time: '06:00 PM', duration: 60, capacity: 20, enrolled: 15, status: 'Active' },
  { id: 'C006', name: 'Saturday Zumba', type: 'Zumba', trainer: 'Aisha Patel', day: 'Saturday', time: '08:00 AM', duration: 45, capacity: 30, enrolled: 22, status: 'Active' },
]
const statusMap = { Active: { bg: '#ECFDF5', text: '#059669' }, Full: { bg: '#FEF3C7', text: '#D97706' }, Cancelled: { bg: '#FEE2E2', text: '#DC2626' } }

function Badge({ val, map }) {
  const c = (map && map[val]) || { bg: '#F1F5F9', text: '#64748B' }
  return <span style={{ background: c.bg, color: c.text, padding: '3px 10px', borderRadius: '20px', fontSize: '11.5px', fontWeight: 600 }}>{val}</span>
}

export default function AdminClassesPage() {
  const D = useAdminTheme()
  const [classes, setClasses] = useState(initial)
  const [showModal, setShowModal] = useState(false)
  const [editId, setEditId] = useState(null)
  const [deleteId, setDeleteId] = useState(null)
  const [form, setForm] = useState({ name: '', type: 'Strength', trainer: trainers[0], day: 'Monday', time: '', duration: 60, capacity: 20, enrolled: 0, status: 'Active' })

  const fieldStyle = { ...D.input, width: '100%', height: '40px', padding: '0 12px', fontSize: '13.5px', boxSizing: 'border-box', fontFamily: "'Inter', sans-serif", marginBottom: '14px' }
  const labelStyle = { display: 'block', fontSize: '12px', fontWeight: 600, color: D.muted, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }

  const openAdd = () => { setForm({ name: '', type: 'Strength', trainer: trainers[0], day: 'Monday', time: '', duration: 60, capacity: 20, enrolled: 0, status: 'Active' }); setEditId(null); setShowModal(true) }
  const openEdit = (c) => { setForm({ ...c }); setEditId(c.id); setShowModal(true) }
  const save = () => {
    if (!form.name) return
    if (editId) setClasses(p => p.map(c => c.id === editId ? { ...c, ...form } : c))
    else setClasses(p => [...p, { ...form, id: 'C' + String(p.length + 1).padStart(3, '0') }])
    setShowModal(false)
  }

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: D.text, margin: 0 }}>Classes</h1>
          <p style={{ fontSize: '13px', color: D.muted, marginTop: '4px' }}>{classes.length} classes scheduled</p>
        </div>
        <button onClick={openAdd} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'linear-gradient(135deg, #10B981, #059669)', color: '#fff', border: 'none', borderRadius: '10px', padding: '10px 18px', fontSize: '13.5px', fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 14px rgba(16,185,129,0.35)' }}>
          <Plus size={16} /> Add Class
        </button>
      </div>

      {/* Class Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
        {classes.map(c => {
          const pct = Math.round((c.enrolled / c.capacity) * 100)
          return (
            <div key={c.id} style={{ ...D.card, padding: '20px', transition: 'transform 0.2s, box-shadow 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = D.isDark ? '0 0 0 1px rgba(16,185,129,0.3), 0 12px 40px rgba(0,0,0,0.5)' : '0 8px 32px rgba(0,0,0,0.09)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = D.card.boxShadow }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <div>
                  <div style={{ fontSize: '14.5px', fontWeight: 700, color: D.text }}>{c.name}</div>
                  <div style={{ fontSize: '12px', color: D.muted, marginTop: '2px' }}>by {c.trainer}</div>
                </div>
                <Badge val={c.status} map={statusMap} />
              </div>

              <div style={{ marginBottom: '12px' }}><Badge val={c.type} map={typeColors} /></div>

              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: D.muted }}>
                  <Clock size={13} color="#10B981" /> {c.day} · {c.time}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: D.muted }}>
                  <Clock size={13} color="#0EA5E9" /> {c.duration} min
                </div>
              </div>

              {/* Capacity Bar */}
              <div style={{ marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11.5px', color: D.muted, marginBottom: '5px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Users size={11} />{c.enrolled}/{c.capacity} enrolled</span>
                  <span style={{ fontWeight: 600, color: pct >= 90 ? '#EF4444' : pct >= 60 ? '#F59E0B' : '#10B981' }}>{pct}%</span>
                </div>
                <div style={{ height: '6px', borderRadius: '99px', background: D.isDark ? 'rgba(255,255,255,0.08)' : '#F1F5F9' }}>
                  <div style={{ height: '100%', borderRadius: '99px', width: `${pct}%`, background: pct >= 90 ? '#EF4444' : pct >= 60 ? '#F59E0B' : '#10B981', transition: 'width 0.4s' }} />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={() => openEdit(c)} style={{ flex: 1, padding: '8px', borderRadius: '8px', border: `1px solid ${D.borderMd}`, background: D.sectionBg, color: '#0EA5E9', fontSize: '12.5px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
                  <Edit2 size={13} /> Edit
                </button>
                <button onClick={() => setDeleteId(c.id)} style={{ padding: '8px 14px', borderRadius: '8px', border: '1px solid rgba(239,68,68,0.3)', background: D.isDark ? 'rgba(239,68,68,0.1)' : '#FFF5F5', color: '#EF4444', fontSize: '12.5px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div style={{ ...D.cardFlat, borderRadius: '20px', width: '100%', maxWidth: '520px', boxShadow: D.isDark ? '0 25px 60px rgba(0,0,0,0.6)' : '0 25px 60px rgba(0,0,0,0.2)', overflow: 'hidden' }}>
            <div style={{ padding: '20px 24px', borderBottom: D.divider, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: D.text }}>{editId ? 'Edit Class' : 'Create Class'}</h3>
              <button onClick={() => setShowModal(false)} style={{ background: D.isDark ? 'rgba(255,255,255,0.08)' : '#F1F5F9', border: 'none', borderRadius: '8px', width: '32px', height: '32px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: D.muted }}><X size={16} /></button>
            </div>
            <div style={{ padding: '24px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 12px' }}>
                <div style={{ gridColumn: '1/-1' }}>
                  <label style={labelStyle}>Class Name</label>
                  <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="e.g. Morning HIIT" style={fieldStyle} />
                </div>
                {[
                  ['Type', 'type', Object.keys(typeColors)],
                  ['Trainer', 'trainer', trainers],
                  ['Day', 'day', days],
                ].map(([lbl, key, opts]) => (
                  <div key={key}>
                    <label style={labelStyle}>{lbl}</label>
                    <select value={form[key]} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} style={fieldStyle}>
                      {opts.map(o => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                ))}
                <div>
                  <label style={labelStyle}>Time</label>
                  <input value={form.time} onChange={e => setForm(p => ({ ...p, time: e.target.value }))} placeholder="06:00 AM" style={fieldStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Duration (min)</label>
                  <input type="number" value={form.duration} onChange={e => setForm(p => ({ ...p, duration: e.target.value }))} style={fieldStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Capacity</label>
                  <input type="number" value={form.capacity} onChange={e => setForm(p => ({ ...p, capacity: e.target.value }))} style={fieldStyle} />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '4px' }}>
                <button onClick={() => setShowModal(false)} style={{ padding: '10px 20px', borderRadius: '10px', border: `1px solid ${D.borderMd}`, background: D.sectionBg, color: D.muted, fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Cancel</button>
                <button onClick={save} style={{ padding: '10px 20px', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg, #10B981, #059669)', color: '#fff', fontSize: '13px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}><Check size={14} />{editId ? 'Save' : 'Create Class'}</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {deleteId && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div style={{ ...D.cardFlat, borderRadius: '20px', width: '100%', maxWidth: '400px', boxShadow: D.isDark ? '0 25px 60px rgba(0,0,0,0.6)' : '0 25px 60px rgba(0,0,0,0.2)', overflow: 'hidden' }}>
            <div style={{ padding: '20px 24px', borderBottom: D.divider, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: D.text }}>Delete Class</h3>
              <button onClick={() => setDeleteId(null)} style={{ background: D.isDark ? 'rgba(255,255,255,0.08)' : '#F1F5F9', border: 'none', borderRadius: '8px', width: '32px', height: '32px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: D.muted }}><X size={16} /></button>
            </div>
            <div style={{ padding: '24px' }}>
              <p style={{ fontSize: '13.5px', color: D.textSub, marginBottom: '20px' }}>Remove this class from the schedule? This cannot be undone.</p>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button onClick={() => setDeleteId(null)} style={{ padding: '10px 20px', borderRadius: '10px', border: `1px solid ${D.borderMd}`, background: D.sectionBg, color: D.muted, fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Cancel</button>
                <button onClick={() => { setClasses(p => p.filter(c => c.id !== deleteId)); setDeleteId(null) }} style={{ padding: '10px 20px', borderRadius: '10px', border: 'none', background: '#EF4444', color: '#fff', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Delete</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
