import { useState } from 'react'
import { Plus, Edit2, Trash2, Eye, X, Check, Search } from 'lucide-react'
import { useAdminTheme } from '../utils/adminDark'

const cats = ['Fitness Tips', 'Nutrition', 'Workouts', 'Success Stories', 'Lifestyle']
const catColors = {
  'Fitness Tips': { bg: '#ECFDF5', text: '#059669' },
  'Nutrition': { bg: '#FEF3C7', text: '#D97706' },
  'Workouts': { bg: '#EDE9FE', text: '#7C3AED' },
  'Success Stories': { bg: '#E0F2FE', text: '#0284C7' },
  'Lifestyle': { bg: '#FCE7F3', text: '#DB2777' },
}
const statusMap = {
  Published: { bg: '#ECFDF5', text: '#059669' },
  Draft: { bg: '#F1F5F9', text: '#64748B' },
  Scheduled: { bg: '#FFF7ED', text: '#D97706' },
}
const avatarColors = ['#10B981', '#0EA5E9', '#8B5CF6', '#F59E0B', '#EF4444']

const initial = [
  { id: 'B001', title: '10 Best Exercises for Core Strength', category: 'Workouts', author: 'Marcus Rivera', date: '2025-06-25', status: 'Published', views: 2340, excerpt: 'Build a rock-solid core with these proven exercises that target every muscle group...' },
  { id: 'B002', title: 'The Ultimate Protein Guide for Gym-Goers', category: 'Nutrition', author: 'Nina Foster', date: '2025-06-22', status: 'Published', views: 1890, excerpt: 'Understanding protein intake is key to your fitness success. Learn how much you need...' },
  { id: 'B003', title: 'How I Lost 20kg in 6 Months', category: 'Success Stories', author: 'Sarah Mitchell', date: '2025-06-20', status: 'Draft', views: 0, excerpt: 'My incredible fitness journey started with a simple decision to walk into the gym...' },
  { id: 'B004', title: 'Top 5 Recovery Tips After Intense Workouts', category: 'Fitness Tips', author: 'James Thornton', date: '2025-06-18', status: 'Published', views: 1120, excerpt: 'Recovery is just as important as the workout itself. Here are our top tips...' },
  { id: 'B005', title: 'Mindful Eating for Better Performance', category: 'Lifestyle', author: 'Aisha Patel', date: '2025-06-15', status: 'Scheduled', views: 0, excerpt: 'Learn how mindful eating practices can improve your athletic performance...' },
]

function Badge({ val, map }) {
  const D = useAdminTheme()
  const c = (map && map[val]) || { bg: '#F1F5F9', text: '#64748B' }
  return <span style={{ background: D.statusBg(c.text), color: c.text, padding: '3px 10px', borderRadius: '20px', fontSize: '11.5px', fontWeight: 600 }}>{val}</span>
}

function Modal({ title, onClose, children }) {
  const D = useAdminTheme()
  return (
    <div style={{ position: 'fixed', inset: 0, background: D.overlay, backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div style={{ ...D.card, width: '100%', maxWidth: '600px', overflow: 'hidden', maxHeight: '90vh', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '20px 24px', borderBottom: D.divider, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
          <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: D.text }}>{title}</h3>
          <button onClick={onClose} style={{ ...D.btn, borderRadius: '8px', width: '32px', height: '32px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><X size={16} /></button>
        </div>
        <div style={{ padding: '24px', overflowY: 'auto' }}>{children}</div>
      </div>
    </div>
  )
}

export default function AdminBlogsPage() {
  const D = useAdminTheme()
  const [posts, setPosts] = useState(initial)
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editId, setEditId] = useState(null)
  const [viewPost, setViewPost] = useState(null)
  const [deleteId, setDeleteId] = useState(null)
  const [form, setForm] = useState({ title: '', category: cats[0], author: '', excerpt: '', status: 'Draft' })

  const labelStyle = { display: 'block', fontSize: '12px', fontWeight: 600, color: D.muted, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }
  const inputStyle = { width: '100%', height: '40px', ...D.input, padding: '0 12px', fontSize: '13.5px', boxSizing: 'border-box', marginBottom: '14px' }

  const filtered = posts.filter(p => p.title.toLowerCase().includes(search.toLowerCase()) || p.author.toLowerCase().includes(search.toLowerCase()))

  const openAdd = () => { setForm({ title: '', category: cats[0], author: '', excerpt: '', status: 'Draft' }); setEditId(null); setShowModal(true) }
  const openEdit = (p) => { setForm({ ...p }); setEditId(p.id); setShowModal(true) }
  const save = () => {
    if (!form.title || !form.author) return
    if (editId) setPosts(p => p.map(b => b.id === editId ? { ...b, ...form } : b))
    else setPosts(p => [...p, { ...form, id: 'B' + String(p.length + 1).padStart(3, '0'), date: new Date().toISOString().slice(0, 10), views: 0 }])
    setShowModal(false)
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: D.text, margin: 0 }}>Blog Posts</h1>
          <p style={{ fontSize: '13px', color: D.muted, marginTop: '4px' }}>{posts.filter(p => p.status === 'Published').length} published · {posts.filter(p => p.status === 'Draft').length} drafts</p>
        </div>
        <button onClick={openAdd} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'linear-gradient(135deg, #10B981, #059669)', color: '#fff', border: 'none', borderRadius: '10px', padding: '10px 18px', fontSize: '13.5px', fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 14px rgba(16,185,129,0.35)', width: 'fit-content' }}>
          <Plus size={16} /> Write Post
        </button>
      </div>

      {/* Search */}
      <div style={{ background: D.card.background, borderRadius: '12px', padding: '14px 18px', border: D.card.border, marginBottom: '16px' }}>
        <div style={{ position: 'relative' }}>
          <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: D.muted }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search posts..." style={{ width: '100%', height: '36px', ...D.input, paddingLeft: '36px', paddingRight: '12px', fontSize: '13px', boxSizing: 'border-box' }} />
        </div>
      </div>

      {/* Post Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {filtered.map((p, i) => (
          <div key={p.id} className="flex flex-col sm:flex-row gap-4 items-start" style={{ background: D.card.background, borderRadius: '14px', padding: '18px 20px', border: D.card.border, boxShadow: D.card.boxShadow, transition: 'all 0.2s' }}>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', flex: 1 }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: D.statusBg(avatarColors[i % avatarColors.length]), display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ fontSize: '16px', fontWeight: 700, color: avatarColors[i % avatarColors.length] }}>{p.author.charAt(0)}</span>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', gap: '8px', marginBottom: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
                  <Badge val={p.category} map={catColors} />
                  <Badge val={p.status} map={statusMap} />
                </div>
                <div style={{ fontSize: '14.5px', fontWeight: 700, color: D.text, marginBottom: '4px' }}>{p.title}</div>
                <div style={{ fontSize: '12.5px', color: D.textSub, marginBottom: '8px', lineHeight: 1.5 }}>{p.excerpt}</div>
                <div style={{ display: 'flex', gap: '16px', fontSize: '11.5px', color: D.muted, flexWrap: 'wrap' }}>
                  <span>By {p.author}</span>
                  <span>{p.date}</span>
                  {p.views > 0 && <span>👁 {p.views.toLocaleString()} views</span>}
                </div>
              </div>
            </div>
            <div className="flex sm:flex-col gap-2 w-full sm:w-auto justify-end border-t border-slate-100 dark:border-slate-800 pt-3 sm:pt-0 sm:border-0 mt-2 sm:mt-0">
              <button onClick={() => setViewPost(p)} style={{ ...D.btn, flex: 1, height: '32px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: D.textSub, minWidth: '40px' }}><Eye size={13} className="mr-1 sm:mr-0" /><span className="sm:hidden text-xs font-semibold ml-1">View</span></button>
              <button onClick={() => openEdit(p)} style={{ ...D.btn, flex: 1, height: '32px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0EA5E9', borderColor: D.isDark ? 'rgba(14,165,233,0.3)' : D.btn.border, minWidth: '40px' }}><Edit2 size={13} className="mr-1 sm:mr-0" /><span className="sm:hidden text-xs font-semibold ml-1">Edit</span></button>
              <button onClick={() => setDeleteId(p.id)} style={{ ...D.btn, flex: 1, height: '32px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#EF4444', borderColor: D.isDark ? 'rgba(239,68,68,0.3)' : D.btn.border, background: D.isDark ? 'rgba(239,68,68,0.1)' : '#FFF5F5', minWidth: '40px' }}><Trash2 size={13} className="mr-1 sm:mr-0" /><span className="sm:hidden text-xs font-semibold ml-1">Delete</span></button>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit */}
      {showModal && (
        <Modal title={editId ? 'Edit Post' : 'Write New Post'} onClose={() => setShowModal(false)}>
          <label style={labelStyle}>Title</label>
          <input value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} placeholder="Blog post title" style={inputStyle} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-0">
            <div>
              <label style={labelStyle}>Author</label>
              <input value={form.author} onChange={e => setForm(p => ({ ...p, author: e.target.value }))} placeholder="Author name" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Category</label>
              <select value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))} style={{ ...inputStyle, cursor: 'pointer' }}>
                {cats.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <label style={labelStyle}>Status</label>
          <select value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value }))} style={{ ...inputStyle, cursor: 'pointer' }}>
            <option>Draft</option><option>Published</option><option>Scheduled</option>
          </select>
          <label style={labelStyle}>Excerpt</label>
          <textarea value={form.excerpt} onChange={e => setForm(p => ({ ...p, excerpt: e.target.value }))} placeholder="Brief description of the post..." rows={4} style={{ ...D.input, width: '100%', borderRadius: '10px', padding: '10px 12px', fontSize: '13.5px', outline: 'none', boxSizing: 'border-box', fontFamily: "'Inter', sans-serif", marginBottom: '14px', resize: 'vertical' }} />
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
            <button onClick={() => setShowModal(false)} style={{ padding: '10px 20px', borderRadius: '10px', ...D.btn, fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Cancel</button>
            <button onClick={save} style={{ padding: '10px 20px', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg, #10B981, #059669)', color: '#fff', fontSize: '13px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}><Check size={14} />{editId ? 'Save Changes' : 'Publish'}</button>
          </div>
        </Modal>
      )}

      {/* View Post */}
      {viewPost && (
        <Modal title="Post Preview" onClose={() => setViewPost(null)}>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
            <Badge val={viewPost.category} map={catColors} />
            <Badge val={viewPost.status} map={statusMap} />
          </div>
          <h2 style={{ fontSize: '18px', fontWeight: 700, color: D.text, margin: '0 0 8px' }}>{viewPost.title}</h2>
          <div style={{ fontSize: '12px', color: D.muted, marginBottom: '16px' }}>By {viewPost.author} · {viewPost.date}</div>
          <p style={{ fontSize: '13.5px', color: D.textSub, lineHeight: 1.7 }}>{viewPost.excerpt}</p>
        </Modal>
      )}

      {/* Delete */}
      {deleteId && (
        <Modal title="Delete Post" onClose={() => setDeleteId(null)}>
          <p style={{ fontSize: '13.5px', color: D.textSub, marginBottom: '20px' }}>Are you sure you want to permanently delete this blog post?</p>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
            <button onClick={() => setDeleteId(null)} style={{ padding: '10px 20px', borderRadius: '10px', ...D.btn, fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Cancel</button>
            <button onClick={() => { setPosts(p => p.filter(b => b.id !== deleteId)); setDeleteId(null) }} style={{ padding: '10px 20px', borderRadius: '10px', border: 'none', background: '#EF4444', color: '#fff', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Delete</button>
          </div>
        </Modal>
      )}
    </div>
  )
}
