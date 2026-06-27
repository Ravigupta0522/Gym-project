import { useState, useRef } from 'react'
import { Upload, Trash2, X, Image as ImageIcon, Grid, List } from 'lucide-react'
import { useAdminTheme } from '../utils/adminDark'

const initialImages = [
  { id: 'G1', title: 'Main Training Floor', category: 'Facility', url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=80', uploaded: '2025-06-01' },
  { id: 'G2', title: 'CrossFit Zone', category: 'Equipment', url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80', uploaded: '2025-06-03' },
  { id: 'G3', title: 'Yoga Studio', category: 'Classes', url: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=400&q=80', uploaded: '2025-06-05' },
  { id: 'G4', title: 'Weight Room', category: 'Equipment', url: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&q=80', uploaded: '2025-06-07' },
  { id: 'G5', title: 'Cardio Section', category: 'Facility', url: 'https://images.unsplash.com/photo-1558611848-73f7eb4001a1?w=400&q=80', uploaded: '2025-06-09' },
  { id: 'G6', title: 'Boxing Ring', category: 'Classes', url: 'https://images.unsplash.com/photo-1549476464-37392f717541?w=400&q=80', uploaded: '2025-06-11' },
  { id: 'G7', title: 'Pool Area', category: 'Facility', url: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=400&q=80', uploaded: '2025-06-13' },
  { id: 'G8', title: 'Locker Room', category: 'Facility', url: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=400&q=80', uploaded: '2025-06-15' },
]

const cats = ['All', 'Facility', 'Equipment', 'Classes']
const catColors = { Facility: { bg: '#E0F2FE', text: '#0284C7' }, Equipment: { bg: '#FEF3C7', text: '#D97706' }, Classes: { bg: '#ECFDF5', text: '#059669' } }

export default function AdminGalleryPage() {
  const D = useAdminTheme()
  const [images, setImages] = useState(initialImages)
  const [filter, setFilter] = useState('All')
  const [viewMode, setViewMode] = useState('grid')
  const [selected, setSelected] = useState([])
  const [deleteId, setDeleteId] = useState(null)
  const [previewImg, setPreviewImg] = useState(null)
  const [showUpload, setShowUpload] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newCat, setNewCat] = useState('Facility')
  const [newUrl, setNewUrl] = useState('')
  const fileRef = useRef()

  const filtered = images.filter(img => filter === 'All' || img.category === filter)

  const toggleSelect = id => setSelected(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id])
  const deleteSelected = () => { setImages(p => p.filter(img => !selected.includes(img.id))); setSelected([]) }
  const addImage = () => {
    if (!newTitle || !newUrl) return
    setImages(p => [...p, { id: 'G' + Date.now(), title: newTitle, category: newCat, url: newUrl, uploaded: new Date().toISOString().slice(0, 10) }])
    setNewTitle(''); setNewUrl(''); setShowUpload(false)
  }

  const labelStyle = { display: 'block', fontSize: '12px', fontWeight: 600, color: D.muted, marginBottom: '6px', textTransform: 'uppercase' }

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: D.text, margin: 0 }}>Gallery</h1>
          <p style={{ fontSize: '13px', color: D.muted, marginTop: '4px' }}>{images.length} images in library</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {selected.length > 0 && (
            <button onClick={deleteSelected} style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#EF4444', color: '#fff', border: 'none', borderRadius: '10px', padding: '10px 16px', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>
              <Trash2 size={14} /> Delete ({selected.length})
            </button>
          )}
          <button onClick={() => setShowUpload(true)} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'linear-gradient(135deg, #10B981, #059669)', color: '#fff', border: 'none', borderRadius: '10px', padding: '10px 18px', fontSize: '13.5px', fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 14px rgba(16,185,129,0.35)', width: 'fit-content' }}>
            <Upload size={15} /> Upload Image
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {cats.map(c => (
            <button key={c} onClick={() => setFilter(c)} style={{ padding: '7px 16px', borderRadius: '20px', border: '1px solid', borderColor: filter === c ? '#10B981' : D.isDark ? '#334155' : '#E2E8F0', background: filter === c ? D.statusBg('#10B981') : D.card.background, color: filter === c ? '#059669' : D.textSub, fontSize: '12.5px', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s' }}>
              {c}
            </button>
          ))}
        </div>
        <div className="sm:ml-auto flex gap-1 w-full sm:w-auto justify-end mt-2 sm:mt-0">
          {[{ icon: Grid, val: 'grid' }, { icon: List, val: 'list' }].map(({ icon: Icon, val }) => (
            <button key={val} onClick={() => setViewMode(val)} style={{ width: '32px', height: '32px', borderRadius: '8px', border: '1px solid', borderColor: viewMode === val ? '#10B981' : D.isDark ? '#334155' : '#E2E8F0', background: viewMode === val ? D.statusBg('#10B981') : D.card.background, color: viewMode === val ? '#059669' : D.muted, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}>
              <Icon size={14} />
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {viewMode === 'grid' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '14px' }}>
          {filtered.map(img => (
            <div key={img.id} style={{ borderRadius: '14px', overflow: 'hidden', border: `2px solid ${selected.includes(img.id) ? '#10B981' : 'transparent'}`, boxShadow: D.card.boxShadow, cursor: 'pointer', position: 'relative', background: D.card.background, transition: 'all 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              <div style={{ position: 'absolute', top: '8px', left: '8px', zIndex: 2 }}>
                <input type="checkbox" checked={selected.includes(img.id)} onChange={() => toggleSelect(img.id)} style={{ width: '16px', height: '16px', accentColor: '#10B981', cursor: 'pointer' }} onClick={e => e.stopPropagation()} />
              </div>
              <img src={img.url} alt={img.title} onClick={() => setPreviewImg(img)} style={{ width: '100%', height: '150px', objectFit: 'cover', display: 'block' }} onError={e => { e.target.src = 'https://placehold.co/400x300/E2E8F0/94A3B8?text=Image' }} />
              <div style={{ padding: '10px 12px' }}>
                <div style={{ fontSize: '12.5px', fontWeight: 600, color: D.text, marginBottom: '5px' }}>{img.title}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ background: D.statusBg(catColors[img.category]?.text || '#10B981'), color: catColors[img.category]?.text || '#10B981', padding: '2px 8px', borderRadius: '20px', fontSize: '10.5px', fontWeight: 600 }}>{img.category}</span>
                  <button onClick={e => { e.stopPropagation(); setDeleteId(img.id) }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#EF4444', display: 'flex', alignItems: 'center' }}>
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ ...D.card, overflow: 'hidden' }}>
          <div className="admin-table-container">
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '650px' }}>
              <thead style={{ background: D.isDark ? 'rgba(15,23,42,0.6)' : '#F8FAFC' }}>
                <tr>{['', 'Preview', 'Title', 'Category', 'Uploaded', 'Actions'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '12px 16px', fontSize: '11px', color: D.muted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: D.divider }}>{h}</th>
                ))}</tr>
              </thead>
              <tbody>
                {filtered.map(img => (
                  <tr key={img.id} style={{ borderBottom: D.divider }}>
                    <td style={{ padding: '12px 16px' }}><input type="checkbox" checked={selected.includes(img.id)} onChange={() => toggleSelect(img.id)} style={{ accentColor: '#10B981' }} /></td>
                    <td style={{ padding: '10px 16px' }}><img src={img.url} alt={img.title} style={{ width: '60px', height: '44px', objectFit: 'cover', borderRadius: '8px' }} onError={e => { e.target.src = 'https://placehold.co/60x44/E2E8F0/94A3B8?text=Img' }} /></td>
                    <td style={{ padding: '12px 16px', fontSize: '13px', color: D.text, fontWeight: 500 }}>{img.title}</td>
                    <td style={{ padding: '12px 16px' }}><span style={{ background: D.statusBg(catColors[img.category]?.text || '#10B981'), color: catColors[img.category]?.text || '#10B981', padding: '3px 10px', borderRadius: '20px', fontSize: '11.5px', fontWeight: 600 }}>{img.category}</span></td>
                    <td style={{ padding: '12px 16px', fontSize: '12.5px', color: D.muted }}>{img.uploaded}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <button onClick={() => setDeleteId(img.id)} style={{ width: '28px', height: '28px', borderRadius: '7px', border: D.isDark ? '1px solid rgba(239,68,68,0.2)' : '1px solid #FEE2E2', background: D.isDark ? 'rgba(239,68,68,0.1)' : '#FFF5F5', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#EF4444' }}><Trash2 size={13} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {previewImg && (
        <div style={{ position: 'fixed', inset: 0, background: D.isDark ? 'rgba(0,0,0,0.92)' : 'rgba(0,0,0,0.85)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }} onClick={() => setPreviewImg(null)}>
          <div style={{ maxWidth: '700px', width: '100%', borderRadius: '16px', overflow: 'hidden', background: D.card.background, border: D.card.border }} onClick={e => e.stopPropagation()}>
            <img src={previewImg.url} alt={previewImg.title} style={{ width: '100%', maxHeight: '500px', objectFit: 'cover' }} onError={e => { e.target.src = 'https://placehold.co/700x400/E2E8F0/94A3B8?text=Preview' }} />
            <div style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '14px', fontWeight: 700, color: D.text }}>{previewImg.title}</div>
                <div style={{ fontSize: '12px', color: D.muted }}>{previewImg.uploaded}</div>
              </div>
              <button onClick={() => setPreviewImg(null)} style={{ ...D.btn, borderRadius: '8px', width: '32px', height: '32px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><X size={16} /></button>
            </div>
          </div>
        </div>
      )}

      {/* Upload Modal */}
      {showUpload && (
        <div style={{ position: 'fixed', inset: 0, background: D.overlay, backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div style={{ background: D.card.background, borderRadius: '20px', width: '100%', maxWidth: '420px', border: D.card.border, boxShadow: D.card.boxShadow, overflow: 'hidden' }}>
            <div style={{ padding: '20px 24px', borderBottom: D.divider, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: D.text }}>Upload Image</h3>
              <button onClick={() => setShowUpload(false)} style={{ ...D.btn, borderRadius: '8px', width: '32px', height: '32px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><X size={16} /></button>
            </div>
            <div style={{ padding: '24px' }}>
              <div style={{ border: `2px dashed ${D.border}`, borderRadius: '12px', padding: '32px', textAlign: 'center', marginBottom: '16px', cursor: 'pointer', background: D.isDark ? '#0F172A' : '#F8FAFC' }}>
                <ImageIcon size={32} color={D.muted} style={{ marginBottom: '8px' }} />
                <div style={{ fontSize: '13px', color: D.muted }}>Drag & drop or paste an image URL below</div>
              </div>
              <div style={{ marginBottom: '12px' }}>
                <label style={labelStyle}>Image URL</label>
                <input value={newUrl} onChange={e => setNewUrl(e.target.value)} placeholder="https://example.com/image.jpg" style={{ width: '100%', height: '38px', ...D.input, padding: '0 12px', fontSize: '13px', boxSizing: 'border-box' }} />
              </div>
              <div style={{ marginBottom: '12px' }}>
                <label style={labelStyle}>Title</label>
                <input value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="Image title" style={{ width: '100%', height: '38px', ...D.input, padding: '0 12px', fontSize: '13px', boxSizing: 'border-box' }} />
              </div>
              <div style={{ marginBottom: '20px' }}>
                <label style={labelStyle}>Category</label>
                <select value={newCat} onChange={e => setNewCat(e.target.value)} style={{ width: '100%', height: '38px', ...D.input, padding: '0 12px', fontSize: '13px', boxSizing: 'border-box', cursor: 'pointer' }}>
                  <option>Facility</option><option>Equipment</option><option>Classes</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button onClick={() => setShowUpload(false)} style={{ padding: '10px 20px', borderRadius: '10px', ...D.btn, fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Cancel</button>
                <button onClick={addImage} style={{ padding: '10px 20px', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg, #10B981, #059669)', color: '#fff', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Add Image</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete confirm */}
      {deleteId && (
        <div style={{ position: 'fixed', inset: 0, background: D.overlay, backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div style={{ background: D.card.background, border: D.card.border, borderRadius: '16px', padding: '28px', maxWidth: '360px', width: '100%', boxShadow: D.card.boxShadow, textAlign: 'center' }}>
            <Trash2 size={36} color="#EF4444" style={{ marginBottom: '12px', marginLeft: 'auto', marginRight: 'auto' }} />
            <div style={{ fontSize: '15px', fontWeight: 700, color: D.text, marginBottom: '8px' }}>Delete Image?</div>
            <p style={{ fontSize: '13px', color: D.muted, marginBottom: '20px' }}>This image will be permanently removed from the gallery.</p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button onClick={() => setDeleteId(null)} style={{ padding: '10px 24px', borderRadius: '10px', ...D.btn, fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Cancel</button>
              <button onClick={() => { setImages(p => p.filter(img => img.id !== deleteId)); setDeleteId(null) }} style={{ padding: '10px 24px', borderRadius: '10px', border: 'none', background: '#EF4444', color: '#fff', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
