import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MessageSquare, Mail, Phone, Clock, Trash2,
  CheckCircle, RefreshCw, Search, X, Inbox, FileText
} from 'lucide-react'
import { contactAPI } from '../../services/api'
import toast from 'react-hot-toast'
import { useAdminTheme } from '../utils/adminDark'

const STATUS_CONFIG = {
  new:     { label: 'New',     color: '#EF4444', bg: '#FEF2F2', dot: '#EF4444' },
  read:    { label: 'Read',    color: '#F59E0B', bg: '#FFFBEB', dot: '#F59E0B' },
  replied: { label: 'Replied', color: '#10B981', bg: '#ECFDF5', dot: '#10B981' },
}
const SUBJECT_LABELS = {
  membership: '🏋️ Membership Plans', trainer: '👤 Personal Training',
  classes: '🤸 Group Classes', nutrition: '🥗 Nutrition Consultation',
  trial: '🎯 Free Trial', other: '💬 Other', '': '📩 General Enquiry',
}

export default function AdminContactPage() {
  const D = useAdminTheme()
  const [contacts, setContacts]     = useState([])
  const [loading, setLoading]       = useState(true)
  const [search, setSearch]         = useState('')
  const [filterStatus, setFilter]   = useState('all')
  const [selected, setSelected]     = useState(null)
  const [deleting, setDeleting]     = useState(null)
  const [csvLoading, setCsvLoading] = useState(false)

  const fetchContacts = async () => {
    setLoading(true)
    try {
      const res = await contactAPI.getAll()
      setContacts(res.data.data || [])
    } catch { toast.error('Failed to load inquiries') }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchContacts() }, [])

  const handlePDFDownload = () => {
    if (contacts.length === 0) { toast.error('Koi data nahi hai!'); return }
    try { contactAPI.exportPDF(); toast.success(`⭐ PDF download shuru hua — ${contacts.length} inquiries.`) }
    catch (err) { toast.error(err?.message || 'PDF download failed.') }
  }

  const openContact = async (c) => {
    setSelected(c)
    if (c.status === 'new') {
      try {
        await contactAPI.updateStatus(c._id, 'read')
        setContacts(prev => prev.map(x => x._id === c._id ? { ...x, status: 'read' } : x))
        setSelected(prev => prev ? { ...prev, status: 'read' } : null)
      } catch {}
    }
  }

  const markStatus = async (id, status) => {
    try {
      await contactAPI.updateStatus(id, status)
      setContacts(prev => prev.map(x => x._id === id ? { ...x, status } : x))
      if (selected?._id === id) setSelected(prev => ({ ...prev, status }))
      toast.success(`Marked as ${status}`)
    } catch { toast.error('Update failed') }
  }

  const deleteContact = async (id) => {
    setDeleting(id)
    try {
      await contactAPI.delete(id)
      setContacts(prev => prev.filter(x => x._id !== id))
      if (selected?._id === id) setSelected(null)
      toast.success('Inquiry deleted')
    } catch { toast.error('Delete failed') }
    finally { setDeleting(null) }
  }

  const filtered = contacts.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase()) || (c.phone || '').includes(search)
    return matchSearch && (filterStatus === 'all' || c.status === filterStatus)
  })

  const counts = { all: contacts.length, new: contacts.filter(c => c.status === 'new').length, read: contacts.filter(c => c.status === 'read').length, replied: contacts.filter(c => c.status === 'replied').length }

  const fmtDate = (d) => new Date(d).toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' })

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
              <div style={{ width: 40, height: 40, background: 'linear-gradient(135deg, #10B981, #14B8A6)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <MessageSquare size={20} color="white" />
              </div>
              <h1 style={{ fontSize: 22, fontWeight: 800, color: D.text, margin: 0 }}>Contact Inquiries</h1>
            </div>
            <p style={{ color: D.muted, fontSize: 13, margin: 0 }}>
              User contact form submissions — {counts.new > 0 && <span style={{ color: '#EF4444', fontWeight: 700 }}>{counts.new} new unread</span>}
              {counts.new === 0 && 'All caught up!'}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button onClick={handlePDFDownload} disabled={csvLoading || contacts.length === 0} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', borderRadius: 10, border: 'none', background: csvLoading ? D.sectionBg : 'linear-gradient(135deg, #EF4444, #DC2626)', color: csvLoading ? D.muted : 'white', fontWeight: 700, fontSize: 13, cursor: 'pointer', boxShadow: csvLoading ? 'none' : '0 4px 14px rgba(239,68,68,0.35)' }}>
              <FileText size={14} /> Download PDF ({contacts.length})
            </button>
            <button onClick={fetchContacts} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', borderRadius: 10, border: `1px solid ${D.borderMd}`, background: D.sectionBg, color: D.textSub, fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>
              <RefreshCw size={14} /> Refresh
            </button>
          </div>
        </div>

        {/* Status Tabs */}
        <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap' }}>
          {['all', 'new', 'read', 'replied'].map(s => (
            <button key={s} onClick={() => setFilter(s)} style={{ padding: '6px 16px', borderRadius: 20, fontSize: 12, fontWeight: 700, cursor: 'pointer', border: filterStatus === s ? 'none' : `1px solid ${D.borderMd}`, background: filterStatus === s ? (s === 'all' ? '#0F172A' : STATUS_CONFIG[s]?.color || '#0F172A') : D.sectionBg, color: filterStatus === s ? 'white' : D.muted, transition: 'all 0.2s' }}>
              {s === 'all' ? 'All' : STATUS_CONFIG[s].label} ({counts[s]})
            </button>
          ))}
        </div>
      </div>

      {/* Search */}
      <div style={{ position: 'relative', marginBottom: 16 }}>
        <Search size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: D.muted }} />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, email or phone..." style={{ ...D.input, width: '100%', padding: '10px 14px 10px 38px', fontSize: 13, outline: 'none', boxSizing: 'border-box' }} />
        {search && (<button onClick={() => setSearch('')} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: D.muted }}><X size={14} /></button>)}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 420px' : '1fr', gap: 16 }}>
        {/* List */}
        <div>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px 0', color: D.muted }}>
              <div style={{ width: 36, height: 36, border: `3px solid ${D.borderMd}`, borderTopColor: '#10B981', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 12px' }} />
              <p style={{ fontSize: 13 }}>Loading inquiries...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 0', color: D.muted }}>
              <Inbox size={40} style={{ margin: '0 auto 12px', opacity: 0.4 }} />
              <p style={{ fontSize: 14, fontWeight: 600, color: D.textSub }}>No inquiries found</p>
              <p style={{ fontSize: 12 }}>Try adjusting your filters</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {filtered.map(c => {
                const sc = STATUS_CONFIG[c.status]
                const isOpen = selected?._id === c._id
                return (
                  <motion.div key={c._id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} onClick={() => openContact(c)} style={{
                    background: isOpen ? (D.isDark ? 'rgba(16,185,129,0.1)' : '#F0FDF4') : D.cardFlat.background,
                    border: `1px solid ${isOpen ? '#10B981' : (D.isDark ? '#334155' : '#E2E8F0')}`,
                    borderRadius: 12, padding: '14px 18px', cursor: 'pointer', transition: 'all 0.2s',
                    borderLeft: `4px solid ${sc.dot}`,
                  }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1, minWidth: 0 }}>
                        <div style={{ width: 38, height: 38, borderRadius: 10, background: `${sc.dot}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: `1px solid ${sc.dot}33` }}>
                          <span style={{ fontSize: 16, fontWeight: 700, color: sc.dot }}>{c.name[0]?.toUpperCase()}</span>
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                            <span style={{ fontWeight: 700, fontSize: 14, color: D.text }}>{c.name}</span>
                            <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 20, background: sc.bg, color: sc.color }}>{sc.label}</span>
                            {c.status === 'new' && <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#EF4444', display: 'inline-block', animation: 'pulse 1.5s infinite' }} />}
                          </div>
                          <div style={{ fontSize: 12, color: D.muted, marginTop: 2 }}>{c.email} {c.phone && `· ${c.phone}`}</div>
                          {c.subject && <div style={{ fontSize: 11, color: D.faint, marginTop: 2 }}>{SUBJECT_LABELS[c.subject] || c.subject}</div>}
                          {c.message && <div style={{ fontSize: 12, color: D.textSub, marginTop: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '100%' }}>{c.message}</div>}
                        </div>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8, flexShrink: 0 }}>
                        <span style={{ fontSize: 11, color: D.muted, whiteSpace: 'nowrap' }}>{fmtDate(c.createdAt)}</span>
                        <div style={{ display: 'flex', gap: 6 }} onClick={e => e.stopPropagation()}>
                          <button onClick={() => markStatus(c._id, 'replied')} title="Mark as Replied" style={{ width: 28, height: 28, borderRadius: 8, border: '1px solid #BBF7D0', background: c.status === 'replied' ? '#10B981' : (D.isDark ? 'rgba(16,185,129,0.15)' : 'white'), display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                            <CheckCircle size={13} color={c.status === 'replied' ? 'white' : '#10B981'} />
                          </button>
                          <button onClick={() => deleteContact(c._id)} disabled={deleting === c._id} style={{ width: 28, height: 28, borderRadius: 8, border: '1px solid rgba(239,68,68,0.3)', background: D.isDark ? 'rgba(239,68,68,0.1)' : 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                            <Trash2 size={13} color="#EF4444" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          )}
        </div>

        {/* Detail Panel */}
        <AnimatePresence>
          {selected && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} style={{ ...D.cardFlat, borderRadius: 16, padding: 0, overflow: 'hidden', alignSelf: 'start', position: 'sticky', top: 24 }}>
              <div style={{ background: 'linear-gradient(135deg, #0F172A, #1E293B)', padding: '20px 20px 16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(16,185,129,0.2)', border: '1px solid rgba(16,185,129,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ fontSize: 20, fontWeight: 800, color: '#10B981' }}>{selected.name[0]?.toUpperCase()}</span>
                    </div>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: 15, color: 'white' }}>{selected.name}</div>
                      <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 2 }}>{SUBJECT_LABELS[selected.subject] || 'General Enquiry'}</div>
                    </div>
                  </div>
                  <button onClick={() => setSelected(null)} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: 8, width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                    <X size={14} color="white" />
                  </button>
                </div>
                <div style={{ marginTop: 12 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 20, background: STATUS_CONFIG[selected.status].bg, color: STATUS_CONFIG[selected.status].color }}>
                    {STATUS_CONFIG[selected.status].label}
                  </span>
                </div>
              </div>

              <div style={{ padding: '16px 20px', borderBottom: D.divider }}>
                <p style={{ fontSize: 11, color: D.faint, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>Contact Details</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Mail size={13} color="#10B981" /><a href={`mailto:${selected.email}`} style={{ fontSize: 13, color: D.text, fontWeight: 600, textDecoration: 'none' }}>{selected.email}</a></div>
                  {selected.phone && (<div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Phone size={13} color="#38BDF8" /><a href={`tel:${selected.phone}`} style={{ fontSize: 13, color: D.text, fontWeight: 600, textDecoration: 'none' }}>{selected.phone}</a></div>)}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Clock size={13} color={D.muted} /><span style={{ fontSize: 12, color: D.muted }}>{fmtDate(selected.createdAt)}</span></div>
                </div>
              </div>

              {selected.message && (
                <div style={{ padding: '16px 20px', borderBottom: D.divider }}>
                  <p style={{ fontSize: 11, color: D.faint, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Message</p>
                  <p style={{ fontSize: 13, color: D.textSub, lineHeight: 1.7, margin: 0, background: D.isDark ? 'rgba(15,23,42,0.6)' : '#F8FAFC', borderRadius: 10, padding: '12px 14px', border: `1px solid ${D.borderMd}` }}>
                    {selected.message}
                  </p>
                </div>
              )}

              <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                <p style={{ fontSize: 11, color: D.faint, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>Quick Actions</p>
                <a href={`mailto:${selected.email}?subject=Re: Your FitElite Pro Inquiry`} onClick={() => markStatus(selected._id, 'replied')} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '10px', borderRadius: 10, background: 'linear-gradient(135deg, #10B981, #14B8A6)', color: 'white', textDecoration: 'none', fontWeight: 700, fontSize: 13 }}>
                  <Mail size={14} /> Reply via Email
                </a>
                {selected.phone && (
                  <a href={`https://wa.me/${selected.phone.replace(/[^0-9]/g, '')}?text=Hi ${encodeURIComponent(selected.name)}! Thank you for contacting FitElite Pro.`} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '10px', borderRadius: 10, background: '#22C55E', color: 'white', textDecoration: 'none', fontWeight: 700, fontSize: 13 }}>
                    💬 WhatsApp
                  </a>
                )}
                <div style={{ display: 'flex', gap: 8 }}>
                  {selected.status !== 'replied' && (
                    <button onClick={() => markStatus(selected._id, 'replied')} style={{ flex: 1, padding: '8px', borderRadius: 10, border: '1px solid #BBF7D0', background: D.isDark ? 'rgba(16,185,129,0.15)' : '#ECFDF5', color: '#059669', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}>✓ Mark Replied</button>
                  )}
                  <button onClick={() => deleteContact(selected._id)} disabled={deleting === selected._id} style={{ flex: 1, padding: '8px', borderRadius: 10, border: '1px solid rgba(239,68,68,0.3)', background: D.isDark ? 'rgba(239,68,68,0.1)' : '#FFF5F5', color: '#EF4444', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}>🗑 Delete</button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}
