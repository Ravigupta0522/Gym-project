import { useState, useEffect } from 'react'
import { Plus, Apple, Flame, Droplets, Leaf, X, Check, Eye, Edit2, Trash2, Loader } from 'lucide-react'
import { dietsAPI } from '../../services/api'
import toast from 'react-hot-toast'
import { useAdminTheme } from '../utils/adminDark'

const goalColors = {
  'Weight Loss': { bg: '#FEE2E2', text: '#DC2626' },
  'Muscle Gain': { bg: '#ECFDF5', text: '#059669' },
  'Maintenance': { bg: '#EDE9FE', text: '#7C3AED' },
  'Fat Loss':    { bg: '#FFF7ED', text: '#D97706' },
  'Vegetarian':  { bg: '#F0FDF4', text: '#16A34A' },
  'Keto':        { bg: '#FDF4FF', text: '#A21CAF' },
  'High Protein':{ bg: '#EFF6FF', text: '#2563EB' },
}
const GOALS = ['Weight Loss', 'Muscle Gain', 'Maintenance', 'Fat Loss', 'Vegetarian', 'Keto', 'High Protein']
const emptyForm = { title: '', assignedToName: '', type: 'Weight Loss', calories: '', protein: '', carbs: '', fat: '', mealsPerDay: '', description: '', status: 'Active', meals: { breakfast: '', lunch: '', snack: '', dinner: '' } }

function MacroBar({ label, value, max, color, textColor, muteColor }) {
  return (
    <div style={{ marginBottom: '10px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
        <span style={{ fontSize: '12px', color: muteColor, fontWeight: 600 }}>{label}</span>
        <span style={{ fontSize: '12px', color: textColor, fontWeight: 700 }}>{value}g</span>
      </div>
      <div style={{ height: '6px', background: 'rgba(255,255,255,0.08)', borderRadius: '99px', overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${Math.min((value / max) * 100, 100)}%`, background: color, borderRadius: '99px', transition: 'width 0.6s ease' }} />
      </div>
    </div>
  )
}

export default function AdminDietPage() {
  const D = useAdminTheme()
  const [plans, setPlans]       = useState([])
  const [loading, setLoading]   = useState(true)
  const [saving, setSaving]     = useState(false)
  const [viewPlan, setViewPlan] = useState(null)
  const [showCreate, setShowCreate] = useState(false)
  const [editPlan, setEditPlan] = useState(null)
  const [deleteId, setDeleteId] = useState(null)
  const [form, setForm]         = useState(emptyForm)

  const inputStyle = { ...D.input, width: '100%', height: '40px', padding: '0 12px', fontSize: '13.5px', boxSizing: 'border-box' }
  const selectStyle = { ...inputStyle }
  const textareaStyle = { ...inputStyle, height: '72px', padding: '10px 12px', resize: 'vertical' }
  const labelStyle = { display: 'block', fontSize: '12px', fontWeight: 600, color: D.muted, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }

  const fetchDiets = async () => {
    setLoading(true)
    try {
      const res = await dietsAPI.getAll()
      if (res.data.success) setPlans(res.data.data)
      else toast.error(res.data.message || 'Diet plans load nahi ho sake')
    } catch (error) { toast.error(error.response?.data?.message || 'Server se connect nahi ho paya') }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchDiets() }, [])

  const handleCreate = async () => {
    if (!form.title || !form.type || !form.calories) { toast.error('Title, Type aur Calories zaruri hain'); return }
    setSaving(true)
    try {
      const res = await dietsAPI.create({ title: form.title, description: form.description, type: form.type, calories: Number(form.calories), protein: Number(form.protein) || 0, carbs: Number(form.carbs) || 0, fat: Number(form.fat) || 0, mealsPerDay: Number(form.mealsPerDay) || 3, meals: form.meals, status: form.status, assignedToName: form.assignedToName })
      if (res.data.success) { toast.success('Diet plan successfully create ho gaya! 🥗'); setPlans(prev => [res.data.data, ...prev]); setShowCreate(false); setForm(emptyForm) }
      else toast.error(res.data.message || 'Create nahi ho saka')
    } catch (error) { toast.error(error.response?.data?.message || 'Create karte waqt error aaya') }
    finally { setSaving(false) }
  }

  const handleUpdate = async () => {
    if (!form.title || !form.type || !form.calories) { toast.error('Title, Type aur Calories zaruri hain'); return }
    setSaving(true)
    try {
      const res = await dietsAPI.update(editPlan._id, { title: form.title, description: form.description, type: form.type, calories: Number(form.calories), protein: Number(form.protein) || 0, carbs: Number(form.carbs) || 0, fat: Number(form.fat) || 0, mealsPerDay: Number(form.mealsPerDay) || 3, meals: form.meals, status: form.status, assignedToName: form.assignedToName })
      if (res.data.success) { toast.success('Diet plan update ho gaya! ✅'); setPlans(prev => prev.map(p => p._id === res.data.data._id ? res.data.data : p)); setEditPlan(null); setForm(emptyForm) }
      else toast.error(res.data.message || 'Update nahi ho saka')
    } catch (error) { toast.error(error.response?.data?.message || 'Update karte waqt error aaya') }
    finally { setSaving(false) }
  }

  const confirmDelete = async () => {
    if (!deleteId) return
    try {
      const res = await dietsAPI.delete(deleteId)
      if (res.data.success) { toast.success('Diet plan delete ho gaya'); setPlans(prev => prev.filter(p => p._id !== deleteId)) }
      else toast.error(res.data.message || 'Delete nahi ho saka')
    } catch (error) { toast.error(error.response?.data?.message || 'Delete karte waqt error aaya') }
    finally { setDeleteId(null) }
  }

  const openEdit = (p) => {
    setEditPlan(p)
    setForm({ title: p.title || '', assignedToName: p.assignedToName || '', type: p.type || 'Weight Loss', calories: p.calories || '', protein: p.protein || '', carbs: p.carbs || '', fat: p.fat || '', mealsPerDay: p.mealsPerDay || '', description: p.description || '', status: p.status || 'Active', meals: { breakfast: p.meals?.breakfast || '', lunch: p.meals?.lunch || '', snack: p.meals?.snack || '', dinner: p.meals?.dinner || '' } })
  }

  const openCreate = () => { setForm(emptyForm); setShowCreate(true) }
  const updateMeal = (key, val) => setForm(f => ({ ...f, meals: { ...f.meals, [key]: val } }))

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
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-0">
      <div style={{ gridColumn: '1/-1', marginBottom: '14px' }}><label style={labelStyle}>Plan Title *</label><input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="e.g. Weight Loss Plan 1600 kcal" style={inputStyle} /></div>
      <div style={{ gridColumn: '1/-1', marginBottom: '14px' }}><label style={labelStyle}>Assigned To Member</label><input value={form.assignedToName} onChange={e => setForm(f => ({ ...f, assignedToName: e.target.value }))} placeholder="Member ka naam" style={inputStyle} /></div>
      <div style={{ marginBottom: '14px' }}><label style={labelStyle}>Goal / Type *</label><select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} style={selectStyle}>{GOALS.map(g => <option key={g}>{g}</option>)}</select></div>
      <div style={{ marginBottom: '14px' }}><label style={labelStyle}>Status</label><select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))} style={selectStyle}><option>Active</option><option>Paused</option></select></div>
      <div style={{ marginBottom: '14px' }}><label style={labelStyle}>Daily Calories (kcal) *</label><input type="number" value={form.calories} onChange={e => setForm(f => ({ ...f, calories: e.target.value }))} placeholder="1800" style={inputStyle} /></div>
      <div style={{ marginBottom: '14px' }}><label style={labelStyle}>Meals Per Day</label><input type="number" value={form.mealsPerDay} onChange={e => setForm(f => ({ ...f, mealsPerDay: e.target.value }))} placeholder="5" style={inputStyle} /></div>
      <div style={{ marginBottom: '14px' }}><label style={labelStyle}>Protein (g)</label><input type="number" value={form.protein} onChange={e => setForm(f => ({ ...f, protein: e.target.value }))} placeholder="140" style={inputStyle} /></div>
      <div style={{ marginBottom: '14px' }}><label style={labelStyle}>Carbs (g)</label><input type="number" value={form.carbs} onChange={e => setForm(f => ({ ...f, carbs: e.target.value }))} placeholder="200" style={inputStyle} /></div>
      <div style={{ marginBottom: '14px' }}><label style={labelStyle}>Fat (g)</label><input type="number" value={form.fat} onChange={e => setForm(f => ({ ...f, fat: e.target.value }))} placeholder="60" style={inputStyle} /></div>
      <div style={{ gridColumn: '1/-1', marginBottom: '14px' }}><label style={labelStyle}>Description</label><textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Diet plan ka brief description..." style={textareaStyle} /></div>
      <div style={{ gridColumn: '1/-1' }}>
        <label style={{ ...labelStyle, marginBottom: '10px', display: 'block' }}>Meal Details (Optional)</label>
        {[['breakfast', '🍳 Breakfast'], ['lunch', '🍱 Lunch'], ['snack', '🥜 Snack'], ['dinner', '🍽️ Dinner']].map(([key, label]) => (
          <div key={key} style={{ marginBottom: '10px' }}>
            <label style={{ fontSize: '11px', color: D.muted, fontWeight: 600, display: 'block', marginBottom: '4px' }}>{label}</label>
            <input value={form.meals[key] || ''} onChange={e => updateMeal(key, e.target.value)} placeholder={`${label} items...`} style={inputStyle} />
          </div>
        ))}
      </div>
    </div>
  )

  const activePlans = plans.filter(p => p.status === 'Active').length
  const avgCal = plans.length ? Math.round(plans.reduce((s, p) => s + (p.calories || 0), 0) / plans.length).toLocaleString() : '0'
  const avgPro = plans.length ? Math.round(plans.reduce((s, p) => s + (p.protein || 0), 0) / plans.length) : 0

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: D.text, margin: 0 }}>Diet Management</h1>
          <p style={{ fontSize: '13px', color: D.muted, marginTop: '4px' }}>Create aur assign karein personalized diet plans members ko</p>
        </div>
        <button onClick={openCreate} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'linear-gradient(135deg,#10B981,#059669)', color: '#fff', border: 'none', borderRadius: '10px', padding: '10px 18px', fontSize: '13.5px', fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 14px rgba(16,185,129,0.35)', width: 'fit-content' }}>
          <Plus size={16} /> Create Diet Plan
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '14px', marginBottom: '24px' }}>
        {[
          { icon: Apple,    label: 'Total Plans',       value: plans.length, bg: 'linear-gradient(135deg,#10B981,#059669)' },
          { icon: Flame,    label: 'Avg Daily Calories', value: avgCal,       bg: 'linear-gradient(135deg,#EF4444,#DC2626)' },
          { icon: Leaf,     label: 'Avg Protein',        value: `${avgPro}g`, bg: 'linear-gradient(135deg,#8B5CF6,#7C3AED)' },
          { icon: Droplets, label: 'Active Plans',       value: activePlans,  bg: 'linear-gradient(135deg,#0EA5E9,#0284C7)' },
        ].map(s => (
          <div key={s.label} style={{ ...D.card, padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><s.icon size={20} color="#fff" /></div>
              <div>
                <div style={{ fontSize: '22px', fontWeight: 700, color: D.text }}>{s.value}</div>
                <div style={{ fontSize: '11.5px', color: D.muted }}>{s.label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {loading && (<div style={{ textAlign: 'center', padding: '60px 0', color: D.muted }}><div style={{ width: '30px', height: '30px', border: '3px solid #10B981', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 12px' }} /><p style={{ fontSize: '13px' }}>Diet plans load ho rahi hain...</p></div>)}

      {!loading && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
          {plans.length === 0 && (<div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '60px 0', color: D.muted }}><Apple size={40} style={{ margin: '0 auto 12px', opacity: 0.4, display: 'block' }} /><p style={{ fontSize: '13px' }}>Koi diet plan nahi mila. "Create Diet Plan" se shuru karein!</p></div>)}
          {plans.map(p => {
            const gc = goalColors[p.type] || { bg: '#F1F5F9', text: '#64748B' }
            return (
              <div key={p._id} style={{ ...D.card, padding: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
                  <div style={{ flex: 1, minWidth: 0, marginRight: '8px' }}>
                    <div style={{ fontSize: '14px', fontWeight: 700, color: D.text, marginBottom: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.title}</div>
                    <div style={{ fontSize: '12px', color: D.muted }}>{p.assignedToName || 'Unassigned'}</div>
                  </div>
                  <div style={{ display: 'flex', gap: '6px', flexDirection: 'column', alignItems: 'flex-end', flexShrink: 0 }}>
                    <span style={{ background: gc.bg, color: gc.text, padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600, whiteSpace: 'nowrap' }}>{p.type}</span>
                    <span style={{ background: p.status === 'Active' ? '#ECFDF5' : '#FFF7ED', color: p.status === 'Active' ? '#059669' : '#D97706', padding: '2px 8px', borderRadius: '20px', fontSize: '10.5px', fontWeight: 600 }}>{p.status}</span>
                  </div>
                </div>

                {/* Macros */}
                <div style={{ ...D.row, borderRadius: '12px', padding: '12px', marginBottom: '14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '8px' }}>
                    {[
                      { label: 'kcal/day', val: p.calories,            color: '#EF4444' },
                      { label: 'Protein',  val: `${p.protein || 0}g`,  color: '#10B981' },
                      { label: 'Carbs',    val: `${p.carbs   || 0}g`,  color: '#0EA5E9' },
                      { label: 'Fat',      val: `${p.fat     || 0}g`,  color: '#F59E0B' },
                    ].map(m => (
                      <div key={m.label} style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '16px', fontWeight: 700, color: m.color }}>{m.val}</div>
                        <div style={{ fontSize: '10px', color: D.muted }}>{m.label}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ fontSize: '11px', color: D.muted, textAlign: 'center' }}>{p.mealsPerDay || 3} meals per day</div>
                </div>

                <div style={{ display: 'flex', gap: '6px' }}>
                  <button onClick={() => setViewPlan(p)} style={{ flex: 1, padding: '8px', borderRadius: '9px', border: `1px solid ${D.borderMd}`, background: D.sectionBg, color: D.muted, fontSize: '12px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}><Eye size={12} /> View</button>
                  <button onClick={() => openEdit(p)} style={{ flex: 1, padding: '8px', borderRadius: '9px', border: 'none', background: 'linear-gradient(135deg,#10B981,#059669)', color: '#fff', fontSize: '12px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}><Edit2 size={12} /> Edit</button>
                  <button onClick={() => setDeleteId(p._id)} style={{ padding: '8px 10px', borderRadius: '9px', border: 'none', background: D.isDark ? 'rgba(239,68,68,0.15)' : '#FEE2E2', color: '#DC2626', fontSize: '12px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Trash2 size={13} /></button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* View Modal */}
      {viewPlan && (
        <Modal title={viewPlan.title} onClose={() => setViewPlan(null)} maxWidth="560px">
          <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
            <span style={{ background: D.isDark ? 'rgba(16,185,129,0.15)' : '#F0FDF4', color: '#059669', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>Assigned: {viewPlan.assignedToName || 'Unassigned'}</span>
            <span style={{ background: goalColors[viewPlan.type]?.bg, color: goalColors[viewPlan.type]?.text, padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>{viewPlan.type}</span>
            <span style={{ background: viewPlan.status === 'Active' ? '#ECFDF5' : '#FFF7ED', color: viewPlan.status === 'Active' ? '#059669' : '#D97706', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>{viewPlan.status}</span>
          </div>
          <div style={{ ...D.row, borderRadius: '12px', padding: '14px', marginBottom: '16px', display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
            <div><div style={{ fontSize: '20px', fontWeight: 700, color: '#EF4444' }}>{viewPlan.calories} kcal</div><div style={{ fontSize: '11px', color: D.muted }}>Daily Calories</div></div>
            <div><div style={{ fontSize: '20px', fontWeight: 700, color: D.text }}>{viewPlan.mealsPerDay || 3}</div><div style={{ fontSize: '11px', color: D.muted }}>Meals/Day</div></div>
          </div>
          <MacroBar label="Protein"       value={viewPlan.protein || 0} max={250} color="linear-gradient(90deg,#10B981,#059669)" textColor={D.text} muteColor={D.muted} />
          <MacroBar label="Carbohydrates" value={viewPlan.carbs   || 0} max={400} color="linear-gradient(90deg,#0EA5E9,#0284C7)" textColor={D.text} muteColor={D.muted} />
          <MacroBar label="Fat"           value={viewPlan.fat     || 0} max={150} color="linear-gradient(90deg,#F59E0B,#D97706)" textColor={D.text} muteColor={D.muted} />
          {viewPlan.description && (
            <div style={{ ...D.row, borderRadius: '10px', padding: '12px', margin: '16px 0' }}>
              <div style={{ fontSize: '11px', fontWeight: 700, color: D.muted, marginBottom: '4px', textTransform: 'uppercase' }}>Description</div>
              <p style={{ margin: 0, fontSize: '13px', color: D.textSub }}>{viewPlan.description}</p>
            </div>
          )}
          {viewPlan.meals && (viewPlan.meals.breakfast || viewPlan.meals.lunch || viewPlan.meals.snack || viewPlan.meals.dinner) && (
            <>
              <h4 style={{ fontSize: '13px', fontWeight: 700, color: D.text, margin: '16px 0 10px' }}>Meal Details</h4>
              {[['breakfast','🍳 Breakfast'],['lunch','🍱 Lunch'],['snack','🥜 Snack'],['dinner','🍽️ Dinner']].map(([key, label]) =>
                viewPlan.meals[key] ? (
                  <div key={key} style={{ ...D.row, borderRadius: '10px', padding: '12px', marginBottom: '8px' }}>
                    <div style={{ fontSize: '12.5px', fontWeight: 700, color: D.text, marginBottom: '4px' }}>{label}</div>
                    <div style={{ fontSize: '12px', color: D.muted }}>{viewPlan.meals[key]}</div>
                  </div>
                ) : null
              )}
            </>
          )}
        </Modal>
      )}

      {/* Create Modal */}
      {showCreate && (
        <Modal title="Create Diet Plan" onClose={() => setShowCreate(false)} maxWidth="580px">
          {renderForm()}
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '16px' }}>
            <button onClick={() => setShowCreate(false)} style={{ padding: '10px 18px', borderRadius: '10px', border: `1px solid ${D.borderMd}`, background: D.sectionBg, color: D.muted, fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Cancel</button>
            <button onClick={handleCreate} disabled={saving} style={{ padding: '10px 18px', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg,#10B981,#059669)', color: '#fff', fontSize: '13px', fontWeight: 600, cursor: saving ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '6px', opacity: saving ? 0.7 : 1 }}>
              {saving ? <Loader size={14} style={{ animation: 'spin 1s linear infinite' }} /> : <Check size={14} />}{saving ? 'Saving...' : 'Create Plan'}
            </button>
          </div>
        </Modal>
      )}

      {/* Edit Modal */}
      {editPlan && (
        <Modal title={`Edit — ${editPlan.title}`} onClose={() => { setEditPlan(null); setForm(emptyForm) }} maxWidth="580px">
          {renderForm()}
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '16px' }}>
            <button onClick={() => { setEditPlan(null); setForm(emptyForm) }} style={{ padding: '10px 18px', borderRadius: '10px', border: `1px solid ${D.borderMd}`, background: D.sectionBg, color: D.muted, fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Cancel</button>
            <button onClick={handleUpdate} disabled={saving} style={{ padding: '10px 18px', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg,#10B981,#059669)', color: '#fff', fontSize: '13px', fontWeight: 600, cursor: saving ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '6px', opacity: saving ? 0.7 : 1 }}>
              {saving ? <Loader size={14} style={{ animation: 'spin 1s linear infinite' }} /> : <Check size={14} />}{saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </Modal>
      )}

      {/* Delete Modal */}
      {deleteId && (
        <Modal title="Delete Diet Plan" onClose={() => setDeleteId(null)} maxWidth="420px">
          <p style={{ fontSize: '13.5px', color: D.textSub, marginBottom: '20px', lineHeight: 1.6 }}>Kya aap sach mein is diet plan ko delete karna chahte hain? Yeh action undo nahi hogi.</p>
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
