import { useState, useEffect } from 'react'
import { Plus, Search, Edit2, Trash2, Eye, Dumbbell, Users, BookOpen, X, Check, Loader } from 'lucide-react'
import { workoutsAPI } from '../../services/api'
import toast from 'react-hot-toast'
import { useAdminTheme } from '../utils/adminDark'

const exerciseLibrary = [
  { id: 'E001', name: 'Barbell Squat', category: 'Legs', muscle: 'Quadriceps', difficulty: 'Intermediate', sets: 4, reps: '8–10', rest: '90s' },
  { id: 'E002', name: 'Bench Press', category: 'Chest', muscle: 'Pectorals', difficulty: 'Intermediate', sets: 4, reps: '8–12', rest: '90s' },
  { id: 'E003', name: 'Deadlift', category: 'Back', muscle: 'Hamstrings', difficulty: 'Advanced', sets: 3, reps: '5–6', rest: '120s' },
  { id: 'E004', name: 'Pull-Up', category: 'Back', muscle: 'Lats', difficulty: 'Intermediate', sets: 3, reps: '6–10', rest: '90s' },
  { id: 'E005', name: 'Overhead Press', category: 'Shoulders', muscle: 'Deltoids', difficulty: 'Intermediate', sets: 4, reps: '8–10', rest: '90s' },
  { id: 'E006', name: 'Bicep Curl', category: 'Arms', muscle: 'Biceps', difficulty: 'Beginner', sets: 3, reps: '12–15', rest: '60s' },
  { id: 'E007', name: 'Plank', category: 'Core', muscle: 'Abs', difficulty: 'Beginner', sets: 3, reps: '60s hold', rest: '45s' },
  { id: 'E008', name: 'Romanian Deadlift', category: 'Legs', muscle: 'Hamstrings', difficulty: 'Intermediate', sets: 3, reps: '10–12', rest: '90s' },
]

const diffColors = {
  Beginner: { bg: '#ECFDF5', text: '#059669' },
  Intermediate: { bg: '#EDE9FE', text: '#7C3AED' },
  Advanced: { bg: '#FEE2E2', text: '#DC2626' }
}

const categories = ['All', 'Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core']
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced']
const emptyForm = { title: '', description: '', duration: '4 Weeks', difficulty: 'Beginner', assignedToName: '', status: 'Active', exercises: [] }

export default function AdminWorkoutPage() {
  const D = useAdminTheme()
  const [activeTab, setActiveTab] = useState('Plans')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [showCreate, setShowCreate] = useState(false)
  const [editPlan, setEditPlan] = useState(null)
  const [viewPlan, setViewPlan] = useState(null)
  const [deleteId, setDeleteId] = useState(null)
  const [form, setForm] = useState(emptyForm)

  const inputStyle = { ...D.input, width: '100%', height: '40px', padding: '0 12px', fontSize: '13.5px', boxSizing: 'border-box' }
  const selectStyle = { ...inputStyle }
  const textareaStyle = { ...inputStyle, height: '72px', padding: '10px 12px', resize: 'vertical' }
  const labelStyle = { display: 'block', fontSize: '12px', fontWeight: 600, color: D.muted, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }

  const fetchWorkouts = async () => {
    setLoading(true)
    try {
      const res = await workoutsAPI.getAll()
      if (res.data.success) setPlans(res.data.data)
      else toast.error(res.data.message || 'Workout plans load nahi ho sake')
    } catch (error) { toast.error(error.response?.data?.message || 'Server se connect nahi ho paya') }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchWorkouts() }, [])

  const handleCreate = async () => {
    if (!form.title || !form.duration) { toast.error('Title aur Duration fill karna zaruri hai'); return }
    setSaving(true)
    try {
      const res = await workoutsAPI.create({ title: form.title, description: form.description, duration: form.duration, difficulty: form.difficulty, assignedToName: form.assignedToName, status: form.status, exercises: form.exercises })
      if (res.data.success) { toast.success('Workout program successfully create ho gaya! 💪'); setPlans(prev => [res.data.data, ...prev]); setShowCreate(false); setForm(emptyForm) }
      else toast.error(res.data.message || 'Create nahi ho saka')
    } catch (error) { toast.error(error.response?.data?.message || 'Create karte waqt error aaya') }
    finally { setSaving(false) }
  }

  const handleUpdate = async () => {
    if (!form.title || !form.duration) { toast.error('Title aur Duration fill karna zaruri hai'); return }
    setSaving(true)
    try {
      const res = await workoutsAPI.update(editPlan._id, { title: form.title, description: form.description, duration: form.duration, difficulty: form.difficulty, assignedToName: form.assignedToName, status: form.status, exercises: form.exercises })
      if (res.data.success) { toast.success('Workout program update ho gaya! ✅'); setPlans(prev => prev.map(p => p._id === res.data.data._id ? res.data.data : p)); setEditPlan(null); setForm(emptyForm) }
      else toast.error(res.data.message || 'Update nahi ho saka')
    } catch (error) { toast.error(error.response?.data?.message || 'Update karte waqt error aaya') }
    finally { setSaving(false) }
  }

  const confirmDelete = async () => {
    if (!deleteId) return
    try {
      const res = await workoutsAPI.delete(deleteId)
      if (res.data.success) { toast.success('Workout program delete ho gaya'); setPlans(prev => prev.filter(p => p._id !== deleteId)) }
      else toast.error(res.data.message || 'Delete nahi ho saka')
    } catch (error) { toast.error(error.response?.data?.message || 'Delete karte waqt error aaya') }
    finally { setDeleteId(null) }
  }

  const openEdit = (p) => { setEditPlan(p); setForm({ title: p.title || '', description: p.description || '', duration: p.duration || '4 Weeks', difficulty: p.difficulty || 'Beginner', assignedToName: p.assignedToName || '', status: p.status || 'Active', exercises: p.exercises || [] }) }
  const openCreate = () => { setForm(emptyForm); setShowCreate(true) }
  const addExercise = () => setForm(f => ({ ...f, exercises: [...f.exercises, { name: '', sets: 3, reps: '10-12', day: 'Monday' }] }))
  const updateExercise = (index, field, val) => setForm(f => { const updated = [...f.exercises]; updated[index] = { ...updated[index], [field]: val }; return { ...f, exercises: updated } })
  const removeExercise = (index) => setForm(f => ({ ...f, exercises: f.exercises.filter((_, i) => i !== index) }))

  const Modal = ({ title, onClose, children, maxWidth = '540px' }) => (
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

  const renderForm = () => (
    <div className="space-y-4">
      <div>
        <label style={labelStyle}>Program Title *</label>
        <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="e.g. 6-Week Strength Builder" style={inputStyle} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div><label style={labelStyle}>Duration *</label><input value={form.duration} onChange={e => setForm(f => ({ ...f, duration: e.target.value }))} placeholder="e.g. 8 Weeks" style={inputStyle} /></div>
        <div><label style={labelStyle}>Difficulty</label><select value={form.difficulty} onChange={e => setForm(f => ({ ...f, difficulty: e.target.value }))} style={selectStyle}>{DIFFICULTIES.map(d => <option key={d}>{d}</option>)}</select></div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div><label style={labelStyle}>Assign To Member</label><input value={form.assignedToName} onChange={e => setForm(f => ({ ...f, assignedToName: e.target.value }))} placeholder="Member's Name" style={inputStyle} /></div>
        <div><label style={labelStyle}>Status</label><select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))} style={selectStyle}><option>Active</option><option>Paused</option></select></div>
      </div>
      <div><label style={labelStyle}>Description</label><textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Describe the focus of this workout program..." style={textareaStyle} /></div>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <label style={{ ...labelStyle, marginBottom: 0 }}>Exercises ({form.exercises.length})</label>
          <button type="button" onClick={addExercise} style={{ display: 'flex', alignItems: 'center', gap: '4px', background: D.sectionBg, border: `1px solid ${D.borderMd}`, borderRadius: '6px', padding: '4px 10px', fontSize: '11.5px', fontWeight: 600, color: D.textSub, cursor: 'pointer' }}>
            <Plus size={12} /> Add Exercise
          </button>
        </div>
        {form.exercises.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '16px', background: D.sectionBg, borderRadius: '12px', border: `1px dashed ${D.borderMd}`, color: D.muted, fontSize: '12.5px' }}>No exercises added yet. Click 'Add Exercise' to build your plan!</div>
        ) : (
          <div style={{ maxHeight: '250px', overflowY: 'auto', border: `1px solid ${D.borderMd}`, borderRadius: '12px', padding: '8px', background: D.sectionBg, display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {form.exercises.map((ex, index) => (
              <div key={index} style={{ display: 'flex', gap: '6px', alignItems: 'center', background: D.isDark ? '#1E293B' : '#fff', padding: '8px', borderRadius: '10px', border: `1px solid ${D.borderMd}` }}>
                <select value={ex.day} onChange={e => updateExercise(index, 'day', e.target.value)} style={{ ...selectStyle, width: '100px', height: '32px', padding: '0 4px', fontSize: '12px' }}>{DAYS.map(day => <option key={day}>{day}</option>)}</select>
                <input value={ex.name} onChange={e => updateExercise(index, 'name', e.target.value)} placeholder="Exercise name" style={{ ...inputStyle, flex: 1, height: '32px', padding: '0 8px', fontSize: '12px' }} />
                <input type="number" value={ex.sets} onChange={e => updateExercise(index, 'sets', Number(e.target.value))} placeholder="Sets" style={{ ...inputStyle, width: '50px', height: '32px', padding: '0 4px', fontSize: '12px', textAlign: 'center' }} />
                <input value={ex.reps} onChange={e => updateExercise(index, 'reps', e.target.value)} placeholder="Reps" style={{ ...inputStyle, width: '70px', height: '32px', padding: '0 4px', fontSize: '12px', textAlign: 'center' }} />
                <button type="button" onClick={() => removeExercise(index)} style={{ background: D.isDark ? 'rgba(239,68,68,0.15)' : '#FEE2E2', border: 'none', borderRadius: '6px', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#DC2626', cursor: 'pointer', flexShrink: 0 }}><X size={14} /></button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )

  const filteredExercises = exerciseLibrary.filter(e => {
    const matchCat = categoryFilter === 'All' || e.category === categoryFilter
    const matchSearch = e.name.toLowerCase().includes(search.toLowerCase()) || e.muscle.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: D.text, margin: 0 }}>Workout Management</h1>
          <p style={{ fontSize: '13px', color: D.muted, marginTop: '4px' }}>Create and manage workout plans and exercise library</p>
        </div>
        <button onClick={openCreate} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'linear-gradient(135deg,#10B981,#059669)', color: '#fff', border: 'none', borderRadius: '10px', padding: '10px 18px', fontSize: '13.5px', fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 14px rgba(16,185,129,0.35)', width: 'fit-content' }}>
          <Plus size={16} /> Create Plan
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '14px', marginBottom: '24px' }}>
        {[
          { label: 'Total Plans', value: plans.length, icon: BookOpen, bg: 'linear-gradient(135deg,#10B981,#059669)' },
          { label: 'Active Plans', value: plans.filter(p => p.status === 'Active').length, icon: Dumbbell, bg: 'linear-gradient(135deg,#0EA5E9,#0284C7)' },
          { label: 'Members Assigned', value: plans.filter(p => p.assignedToName).length, icon: Users, bg: 'linear-gradient(135deg,#8B5CF6,#7C3AED)' },
          { label: 'Exercises Library', value: exerciseLibrary.length, icon: Dumbbell, bg: 'linear-gradient(135deg,#F59E0B,#D97706)' },
        ].map(s => (
          <div key={s.label} style={{ ...D.card, padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><s.icon size={20} color="#fff" /></div>
              <div>
                <div style={{ fontSize: '22px', fontWeight: 700, color: D.text }}>{s.value}</div>
                <div style={{ fontSize: '11.5px', color: D.muted }}>{s.label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '4px', background: D.isDark ? '#0F172A' : '#F1F5F9', borderRadius: '12px', padding: '4px', marginBottom: '20px', width: 'fit-content' }}>
        {['Plans', 'Exercise Library'].map(t => (
          <button key={t} onClick={() => setActiveTab(t)} style={{ padding: '8px 18px', borderRadius: '9px', border: 'none', fontSize: '13px', fontWeight: 600, cursor: 'pointer', background: activeTab === t ? (D.isDark ? '#1E293B' : '#fff') : 'transparent', color: activeTab === t ? D.text : D.muted, boxShadow: activeTab === t ? '0 1px 4px rgba(0,0,0,0.12)' : 'none', transition: 'all 0.2s' }}>{t}</button>
        ))}
      </div>

      {/* Plans Tab */}
      {activeTab === 'Plans' && (
        <>
          {loading && (<div style={{ textAlign: 'center', padding: '60px 0', color: D.muted }}><div style={{ width: '30px', height: '30px', border: '3px solid #10B981', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 12px' }} /><p style={{ fontSize: '13px' }}>Workout plans load ho rahe hain...</p></div>)}
          {!loading && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
              {plans.length === 0 && (<div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '60px 0', color: D.muted }}><Dumbbell size={40} style={{ margin: '0 auto 12px', opacity: 0.4, display: 'block' }} /><p style={{ fontSize: '13px' }}>Koi workout plan nahi mila. "Create Plan" se shuru karein!</p></div>)}
              {plans.map(p => {
                const dc = diffColors[p.difficulty] || { bg: '#F1F5F9', text: '#64748B' }
                return (
                  <div key={p._id} style={{ ...D.card, padding: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                      <div style={{ flex: 1, minWidth: 0, marginRight: '8px' }}>
                        <div style={{ fontSize: '14px', fontWeight: 700, color: D.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.title}</div>
                        <div style={{ fontSize: '12px', color: D.muted, marginTop: '2px' }}>{p.assignedToName || 'Unassigned'}</div>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'flex-end' }}>
                        <span style={{ background: dc.bg, color: dc.text, padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600 }}>{p.difficulty}</span>
                        <span style={{ background: p.status === 'Active' ? '#ECFDF5' : '#FFF7ED', color: p.status === 'Active' ? '#059669' : '#D97706', padding: '2px 8px', borderRadius: '20px', fontSize: '10.5px', fontWeight: 600 }}>{p.status}</span>
                      </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '14px' }}>
                      {[['Duration', p.duration], ['Exercises', `${p.exercises?.length || 0} movements`]].map(([k, v]) => (
                        <div key={k} style={{ ...D.row, borderRadius: '8px', padding: '8px 10px' }}>
                          <div style={{ fontSize: '10.5px', color: D.faint, fontWeight: 600, marginBottom: '2px', textTransform: 'uppercase' }}>{k}</div>
                          <div style={{ fontSize: '12.5px', fontWeight: 600, color: D.textSub }}>{v}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ display: 'flex', gap: '4px', width: '100%' }}>
                      <button onClick={() => setViewPlan(p)} style={{ flex: 1, padding: '8px', borderRadius: '9px', border: `1px solid ${D.borderMd}`, background: D.sectionBg, color: D.muted, fontSize: '12px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}><Eye size={12} /> View</button>
                      <button onClick={() => openEdit(p)} style={{ flex: 1, padding: '8px', borderRadius: '9px', border: 'none', background: 'linear-gradient(135deg,#10B981,#059669)', color: '#fff', fontSize: '12px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}><Edit2 size={12} /> Edit</button>
                      <button onClick={() => setDeleteId(p._id)} style={{ padding: '8px 10px', borderRadius: '9px', border: 'none', background: D.isDark ? 'rgba(239,68,68,0.15)' : '#FEE2E2', color: '#DC2626', fontSize: '12px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Trash2 size={13} /></button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </>
      )}

      {/* Exercise Library Tab */}
      {activeTab === 'Exercise Library' && (
        <div style={{ ...D.cardFlat, padding: '20px' }}>
          <div style={{ display: 'flex', gap: '12px', marginBottom: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
              <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: D.muted }} />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search exercises..." style={{ ...inputStyle, paddingLeft: '32px' }} />
            </div>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {categories.map(c => (
                <button key={c} onClick={() => setCategoryFilter(c)} style={{ padding: '6px 14px', borderRadius: '8px', border: '1px solid', borderColor: categoryFilter === c ? '#10B981' : D.borderMd, background: categoryFilter === c ? (D.isDark ? 'rgba(16,185,129,0.15)' : '#ECFDF5') : D.sectionBg, color: categoryFilter === c ? '#059669' : D.muted, fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>{c}</button>
              ))}
            </div>
          </div>
          <div className="admin-table-container">
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '650px' }}>
              <thead style={{ background: D.sectionBg }}>
                <tr>{['Exercise', 'Category', 'Target Muscle', 'Sets', 'Reps', 'Rest', 'Difficulty'].map(h => (<th key={h} style={{ textAlign: 'left', padding: '10px 12px', fontSize: '10.5px', color: D.faint, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: D.divider }}>{h}</th>))}</tr>
              </thead>
              <tbody>
                {filteredExercises.map(e => (
                  <tr key={e.id} style={{ borderBottom: D.divider }}
                    onMouseEnter={ev => ev.currentTarget.style.background = D.isDark ? 'rgba(16,185,129,0.05)' : '#FAFBFC'}
                    onMouseLeave={ev => ev.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '11px 12px', fontSize: '13px', fontWeight: 600, color: D.text }}>{e.name}</td>
                    <td style={{ padding: '11px 12px', fontSize: '12px', color: D.muted }}>{e.category}</td>
                    <td style={{ padding: '11px 12px', fontSize: '12px', color: D.muted }}>{e.muscle}</td>
                    <td style={{ padding: '11px 12px', fontSize: '13px', fontWeight: 600, color: D.text }}>{e.sets}</td>
                    <td style={{ padding: '11px 12px', fontSize: '12.5px', color: D.textSub }}>{e.reps}</td>
                    <td style={{ padding: '11px 12px', fontSize: '12px', color: D.muted }}>{e.rest}</td>
                    <td style={{ padding: '11px 12px' }}><span style={{ background: diffColors[e.difficulty]?.bg, color: diffColors[e.difficulty]?.text, padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600 }}>{e.difficulty}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Create Modal */}
      {showCreate && (
        <Modal title="Create Workout Plan" onClose={() => setShowCreate(false)} maxWidth="580px">
          {renderForm()}
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '20px' }}>
            <button onClick={() => setShowCreate(false)} style={{ padding: '10px 18px', borderRadius: '10px', border: `1px solid ${D.borderMd}`, background: D.sectionBg, color: D.muted, fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Cancel</button>
            <button onClick={handleCreate} disabled={saving} style={{ padding: '10px 18px', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg,#10B981,#059669)', color: '#fff', fontSize: '13px', fontWeight: 600, cursor: saving ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '6px', opacity: saving ? 0.7 : 1 }}>
              {saving ? <Loader size={14} style={{ animation: 'spin 1s linear infinite' }} /> : <Check size={14} />}{saving ? 'Creating...' : 'Create Plan'}
            </button>
          </div>
        </Modal>
      )}

      {/* Edit Modal */}
      {editPlan && (
        <Modal title={`Edit — ${editPlan.title}`} onClose={() => { setEditPlan(null); setForm(emptyForm) }} maxWidth="580px">
          {renderForm()}
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '20px' }}>
            <button onClick={() => { setEditPlan(null); setForm(emptyForm) }} style={{ padding: '10px 18px', borderRadius: '10px', border: `1px solid ${D.borderMd}`, background: D.sectionBg, color: D.muted, fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Cancel</button>
            <button onClick={handleUpdate} disabled={saving} style={{ padding: '10px 18px', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg,#10B981,#059669)', color: '#fff', fontSize: '13px', fontWeight: 600, cursor: saving ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '6px', opacity: saving ? 0.7 : 1 }}>
              {saving ? <Loader size={14} style={{ animation: 'spin 1s linear infinite' }} /> : <Check size={14} />}{saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </Modal>
      )}

      {/* View Modal */}
      {viewPlan && (
        <Modal title={viewPlan.title} onClose={() => setViewPlan(null)} maxWidth="580px">
          <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
            <span style={{ background: D.isDark ? 'rgba(16,185,129,0.15)' : '#F0FDF4', color: '#059669', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>Assigned: {viewPlan.assignedToName || 'Unassigned'}</span>
            <span style={{ background: diffColors[viewPlan.difficulty]?.bg, color: diffColors[viewPlan.difficulty]?.text, padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>{viewPlan.difficulty}</span>
            <span style={{ background: viewPlan.status === 'Active' ? '#ECFDF5' : '#FFF7ED', color: viewPlan.status === 'Active' ? '#059669' : '#D97706', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>{viewPlan.status}</span>
          </div>
          {viewPlan.description && (<div style={{ ...D.row, borderRadius: '10px', padding: '12px', marginBottom: '16px' }}><div style={{ fontSize: '11px', fontWeight: 700, color: D.muted, marginBottom: '4px', textTransform: 'uppercase' }}>Description</div><p style={{ margin: 0, fontSize: '13px', color: D.textSub }}>{viewPlan.description}</p></div>)}
          <div style={{ ...D.row, borderRadius: '12px', padding: '14px', marginBottom: '16px', display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
            <div><div style={{ fontSize: '20px', fontWeight: 700, color: D.text }}>{viewPlan.duration}</div><div style={{ fontSize: '11px', color: D.muted }}>Duration</div></div>
            <div><div style={{ fontSize: '20px', fontWeight: 700, color: '#10B981' }}>{viewPlan.exercises?.length || 0}</div><div style={{ fontSize: '11px', color: D.muted }}>Movements</div></div>
          </div>
          <h4 style={{ fontSize: '13px', fontWeight: 700, color: D.text, margin: '16px 0 10px' }}>Weekly Workout Schedule</h4>
          {viewPlan.exercises && viewPlan.exercises.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '250px', overflowY: 'auto' }}>
              {DAYS.map(day => {
                const dayEx = viewPlan.exercises.filter(ex => ex.day === day)
                if (dayEx.length === 0) return null
                return (
                  <div key={day} style={{ ...D.row, borderRadius: '10px', padding: '12px' }}>
                    <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#10B981', marginBottom: '6px' }}>{day}</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      {dayEx.map((ex, i) => (
                        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: D.muted, background: D.isDark ? '#1E293B' : '#fff', padding: '6px 10px', borderRadius: '6px', border: `1px solid ${D.borderMd}` }}>
                          <span style={{ fontWeight: 600, color: D.textSub }}>{ex.name}</span>
                          <span>{ex.sets} sets × {ex.reps} reps</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (<p style={{ margin: 0, fontSize: '12px', color: D.muted }}>No exercises in this plan.</p>)}
        </Modal>
      )}

      {/* Delete Modal */}
      {deleteId && (
        <Modal title="Delete Workout Program" onClose={() => setDeleteId(null)} maxWidth="420px">
          <p style={{ fontSize: '13.5px', color: D.textSub, marginBottom: '20px', lineHeight: 1.6 }}>Kya aap sach mein is workout plan ko delete karna chahte hain? Yeh action undo nahi hogi.</p>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
            <button onClick={() => setDeleteId(null)} style={{ padding: '10px 20px', borderRadius: '10px', border: `1px solid ${D.borderMd}`, background: D.sectionBg, color: D.muted, fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Cancel</button>
            <button onClick={confirmDelete} style={{ padding: '10px 20px', borderRadius: '10px', border: 'none', background: '#EF4444', color: '#fff', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Delete</button>
          </div>
        </Modal>
      )}

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
