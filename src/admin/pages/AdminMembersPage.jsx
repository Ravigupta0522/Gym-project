import { useState, useEffect } from 'react'
import { Plus, Search, Edit2, Trash2, Eye, X, Check } from 'lucide-react'
import { membersAPI } from '../../services/api'
import toast from 'react-hot-toast'
import { useAdminTheme } from '../utils/adminDark'

const initialMembers = [
  { id: 'M001', name: 'Alex Johnson', email: 'alex@email.com', phone: '+91 98765 43210', plan: 'Elite', joined: '2025-06-28', status: 'Active', age: 28, gender: 'Male' },
  { id: 'M002', name: 'Sarah Mitchell', email: 'sarah@email.com', phone: '+91 87654 32109', plan: 'Premium', joined: '2025-06-25', status: 'Active', age: 32, gender: 'Female' },
  { id: 'M003', name: 'David Chen', email: 'david@email.com', phone: '+91 76543 21098', plan: 'Basic', joined: '2025-06-22', status: 'Pending', age: 24, gender: 'Male' },
  { id: 'M004', name: 'Emma Wilson', email: 'emma@email.com', phone: '+91 65432 10987', plan: 'Premium', joined: '2025-06-20', status: 'Active', age: 27, gender: 'Female' },
  { id: 'M005', name: 'Ryan Parker', email: 'ryan@email.com', phone: '+91 54321 09876', plan: 'Elite', joined: '2025-06-18', status: 'Inactive', age: 35, gender: 'Male' },
  { id: 'M006', name: 'Priya Sharma', email: 'priya@email.com', phone: '+91 43210 98765', plan: 'Basic', joined: '2025-06-15', status: 'Active', age: 29, gender: 'Female' },
  { id: 'M007', name: 'Rahul Gupta', email: 'rahul@email.com', phone: '+91 32109 87654', plan: 'Premium', joined: '2025-06-12', status: 'Active', age: 31, gender: 'Male' },
]

const planColors = { Elite: { bg: '#FEF3C7', text: '#D97706' }, Premium: { bg: '#EDE9FE', text: '#7C3AED' }, Basic: { bg: '#E0F2FE', text: '#0284C7' } }
const statusColors = { Active: { bg: '#ECFDF5', text: '#059669' }, Pending: { bg: '#FFF7ED', text: '#D97706' }, Inactive: { bg: '#F1F5F9', text: '#64748B' } }
const avatarBgs = ['#10B981', '#0EA5E9', '#8B5CF6', '#F59E0B', '#EF4444', '#14B8A6', '#EC4899']

function Badge({ val, map }) {
  const c = map[val] || { bg: '#F1F5F9', text: '#64748B' }
  return <span style={{ background: c.bg, color: c.text, padding: '3px 10px', borderRadius: '20px', fontSize: '11.5px', fontWeight: 600 }}>{val}</span>
}

function Modal({ title, onClose, children, D }) {
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div style={{ ...D.cardFlat, borderRadius: '20px', width: '100%', maxWidth: '520px', boxShadow: D.isDark ? '0 25px 60px rgba(0,0,0,0.6)' : '0 25px 60px rgba(0,0,0,0.2)', overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px', borderBottom: D.divider, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: D.text }}>{title}</h3>
          <button onClick={onClose} style={{ background: D.isDark ? 'rgba(255,255,255,0.08)' : '#F1F5F9', border: 'none', borderRadius: '8px', width: '32px', height: '32px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: D.muted }}><X size={16} /></button>
        </div>
        <div style={{ padding: '24px' }}>{children}</div>
      </div>
    </div>
  )
}

export default function AdminMembersPage() {
  const D = useAdminTheme()
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')
  const [showModal, setShowModal] = useState(false)
  const [viewMember, setViewMember] = useState(null)
  const [editMember, setEditMember] = useState(null)
  const [deleteId, setDeleteId] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', phone: '', plan: 'Basic', status: 'Active', age: '', gender: 'Male' })

  const fetchMembers = async () => {
    setLoading(true)
    try {
      const res = await membersAPI.getAll()
      if (res.data.success) setMembers(res.data.data)
      else { toast.error(res.data.message || 'Failed to fetch members'); setMembers(initialMembers) }
    } catch (error) {
      console.error(error)
      toast.error(error.response?.data?.message || 'Error loading members from server')
      setMembers(initialMembers)
    } finally { setLoading(false) }
  }

  useEffect(() => { fetchMembers() }, [])

  const filtered = members.filter(m => {
    const matchSearch = (m.name || '').toLowerCase().includes(search.toLowerCase()) || (m.email || '').toLowerCase().includes(search.toLowerCase())
    const matchStatus = filterStatus === 'All' || (m.status || 'Active') === filterStatus
    return matchSearch && matchStatus
  })

  const openAdd = () => { setForm({ name: '', email: '', phone: '', plan: 'Basic', status: 'Active', age: '', gender: 'Male' }); setEditMember(null); setShowModal(true) }
  const openEdit = (m) => {
    setForm({ name: m.name || '', email: m.email || '', phone: m.phone || '', plan: m.userMembership?.planId?.name || m.plan || 'Basic', status: m.status || 'Active', age: m.age || '', gender: m.gender || 'Male' })
    setEditMember(m._id || m.id); setShowModal(true)
  }

  const saveForm = async () => {
    if (!form.name || !form.email) { toast.error('Please enter name and email'); return }
    const payload = { name: form.name, email: form.email, phone: form.phone, age: form.age ? Number(form.age) : null, gender: form.gender, planId: form.plan, status: form.status }
    try {
      if (editMember) {
        const res = await membersAPI.update(editMember, payload)
        if (res.data.success) { toast.success('Member updated!'); fetchMembers() } else toast.error(res.data.message || 'Failed to update')
      } else {
        const res = await membersAPI.create(payload)
        if (res.data.success) { toast.success('Member added!'); fetchMembers() } else toast.error(res.data.message || 'Failed to add')
      }
      setShowModal(false)
    } catch (error) { console.error(error); toast.error(error.response?.data?.message || 'Error saving member') }
  }

  const confirmDelete = async () => {
    if (!deleteId) return
    try {
      const res = await membersAPI.delete(deleteId)
      if (res.data.success) { toast.success('Member deleted!'); fetchMembers() } else toast.error(res.data.message || 'Failed to delete')
    } catch (error) { console.error(error); toast.error(error.response?.data?.message || 'Error deleting member') }
    finally { setDeleteId(null) }
  }

  const inputStyle = { ...D.input, width: '100%', height: '40px', padding: '0 12px', fontSize: '13.5px', boxSizing: 'border-box', fontFamily: "'Inter', sans-serif" }
  const labelStyle = { display: 'block', fontSize: '12px', fontWeight: 600, color: D.muted, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: D.text, margin: 0 }}>Members</h1>
          <p style={{ fontSize: '13px', color: D.muted, marginTop: '4px' }}>{members.length} total members registered</p>
        </div>
        <button onClick={openAdd} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'linear-gradient(135deg, #10B981, #059669)', color: '#fff', border: 'none', borderRadius: '10px', padding: '10px 18px', fontSize: '13.5px', fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 14px rgba(16,185,129,0.35)' }}>
          <Plus size={16} /> Add Member
        </button>
      </div>

      {/* Filters */}
      <div style={{ ...D.cardFlat, padding: '16px 20px', marginBottom: '16px', display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
          <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: D.muted }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search members..." style={{ ...inputStyle, paddingLeft: '36px', height: '38px', fontSize: '13px' }} />
        </div>
        {['All', 'Active', 'Pending', 'Inactive'].map(s => (
          <button key={s} onClick={() => setFilterStatus(s)} style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid', borderColor: filterStatus === s ? '#10B981' : D.borderMd, background: filterStatus === s ? (D.isDark ? 'rgba(16,185,129,0.15)' : '#ECFDF5') : D.sectionBg, color: filterStatus === s ? '#059669' : D.muted, fontSize: '12.5px', fontWeight: 600, cursor: 'pointer' }}>{s}</button>
        ))}
      </div>

      {/* Table */}
      <div className="admin-table-container" style={{ ...D.cardFlat, overflow: 'hidden', position: 'relative' }}>
        {loading && (
          <div style={{ position: 'absolute', inset: 0, background: D.isDark ? 'rgba(15,23,42,0.7)' : 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>
            <div style={{ width: '30px', height: '30px', border: '3px solid #10B981', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
            <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
          </div>
        )}
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '750px' }}>
          <thead style={{ background: D.sectionBg }}>
            <tr>
              {['Member', 'Contact', 'Plan', 'Joined', 'Status', 'Actions'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '12px 16px', fontSize: '11px', color: D.faint, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: D.divider }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((m, i) => (
              <tr key={m._id || m.id} style={{ borderBottom: D.divider, transition: 'background 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.background = D.isDark ? 'rgba(16,185,129,0.05)' : '#FAFBFC'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <td style={{ padding: '14px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: avatarBgs[i % avatarBgs.length], display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '12px', fontWeight: 700, flexShrink: 0 }}>
                      {(m.name || '').split(' ').map(w => w[0]).join('').slice(0, 2)}
                    </div>
                    <div>
                      <div style={{ fontSize: '13.5px', fontWeight: 600, color: D.text }}>{m.name}</div>
                      <div style={{ fontSize: '11.5px', color: D.faint }}>{m._id ? m._id.slice(-6).toUpperCase() : m.id}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '14px 16px' }}>
                  <div style={{ fontSize: '12.5px', color: D.textSub }}>{m.email}</div>
                  <div style={{ fontSize: '11.5px', color: D.muted }}>{m.phone}</div>
                </td>
                <td style={{ padding: '14px 16px' }}><Badge val={m.userMembership?.planId?.name || m.plan || 'Basic'} map={planColors} /></td>
                <td style={{ padding: '14px 16px', fontSize: '12.5px', color: D.muted }}>{m.createdAt ? new Date(m.createdAt).toISOString().slice(0, 10) : m.joined}</td>
                <td style={{ padding: '14px 16px' }}><Badge val={m.status || 'Active'} map={statusColors} /></td>
                <td style={{ padding: '14px 16px' }}>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button onClick={() => setViewMember(m)} style={{ width: '30px', height: '30px', borderRadius: '8px', border: `1px solid ${D.borderMd}`, background: D.sectionBg, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: D.muted }}><Eye size={14} /></button>
                    <button onClick={() => openEdit(m)} style={{ width: '30px', height: '30px', borderRadius: '8px', border: `1px solid ${D.borderMd}`, background: D.sectionBg, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0EA5E9' }}><Edit2 size={14} /></button>
                    <button onClick={() => setDeleteId(m._id || m.id)} style={{ width: '30px', height: '30px', borderRadius: '8px', border: '1px solid #FEE2E2', background: D.isDark ? 'rgba(239,68,68,0.1)' : '#FFF5F5', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#EF4444' }}><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && !loading && (
              <tr><td colSpan={6} style={{ padding: '40px', textAlign: 'center', color: D.muted, fontSize: '13px' }}>No members found</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <Modal title={editMember ? 'Edit Member' : 'Add New Member'} onClose={() => setShowModal(false)} D={D}>
          <div className="admin-grid-1-1" style={{ gap: '0 12px' }}>
            <div style={{ gridColumn: '1/-1', marginBottom: '14px' }}>
              <label style={labelStyle}>Full Name</label>
              <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="John Doe" style={inputStyle} />
            </div>
            <div style={{ marginBottom: '14px' }}>
              <label style={labelStyle}>Email</label>
              <input value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} placeholder="john@email.com" type="email" style={inputStyle} />
            </div>
            <div style={{ marginBottom: '14px' }}>
              <label style={labelStyle}>Phone</label>
              <input value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} placeholder="+91 99999 99999" style={inputStyle} />
            </div>
            <div style={{ marginBottom: '14px' }}>
              <label style={labelStyle}>Age</label>
              <input value={form.age} onChange={e => setForm(p => ({ ...p, age: e.target.value }))} placeholder="25" type="number" style={inputStyle} />
            </div>
            {[['Gender', 'gender', ['Male', 'Female', 'Other']], ['Plan', 'plan', ['Basic', 'Premium', 'Elite']], ['Status', 'status', ['Active', 'Pending', 'Inactive']]].map(([lbl, key, opts]) => (
              <div key={key} style={{ marginBottom: '14px' }}>
                <label style={labelStyle}>{lbl}</label>
                <select value={form[key]} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} style={{ ...inputStyle }}>
                  {opts.map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '8px' }}>
            <button onClick={() => setShowModal(false)} style={{ padding: '10px 20px', borderRadius: '10px', border: `1px solid ${D.borderMd}`, background: D.sectionBg, color: D.muted, fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Cancel</button>
            <button onClick={saveForm} style={{ padding: '10px 20px', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg, #10B981, #059669)', color: '#fff', fontSize: '13px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}><Check size={14} />{editMember ? 'Save Changes' : 'Add Member'}</button>
          </div>
        </Modal>
      )}

      {/* View Modal */}
      {viewMember && (
        <Modal title="Member Details" onClose={() => setViewMember(null)} D={D}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {Object.entries({ Name: viewMember.name, Email: viewMember.email, Phone: viewMember.phone || 'N/A', Age: viewMember.age || 'N/A', Gender: viewMember.gender, Plan: viewMember.userMembership?.planId?.name || viewMember.plan || 'Basic', Status: viewMember.status || 'Active', Joined: viewMember.createdAt ? new Date(viewMember.createdAt).toISOString().slice(0, 10) : viewMember.joined, ID: viewMember._id || viewMember.id }).map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: D.divider }}>
                <span style={{ fontSize: '12.5px', color: D.muted, fontWeight: 500 }}>{k}</span>
                <span style={{ fontSize: '13px', color: D.text, fontWeight: 600 }}>{v}</span>
              </div>
            ))}
          </div>
        </Modal>
      )}

      {/* Delete Confirm */}
      {deleteId && (
        <Modal title="Confirm Delete" onClose={() => setDeleteId(null)} D={D}>
          <p style={{ fontSize: '13.5px', color: D.textSub, marginBottom: '20px' }}>Are you sure you want to delete this member? This action cannot be undone.</p>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
            <button onClick={() => setDeleteId(null)} style={{ padding: '10px 20px', borderRadius: '10px', border: `1px solid ${D.borderMd}`, background: D.sectionBg, color: D.muted, fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Cancel</button>
            <button onClick={confirmDelete} style={{ padding: '10px 20px', borderRadius: '10px', border: 'none', background: '#EF4444', color: '#fff', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Delete</button>
          </div>
        </Modal>
      )}
    </div>
  )
}
