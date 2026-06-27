import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'

const categories = ['All', 'Equipment', 'Classes', 'Facilities', 'Results', 'Events']

const items = [
  { id: 1, emoji: '🏋️', label: 'Premium Weight Floor', cat: 'Equipment', span: 'lg:col-span-2 lg:row-span-2', h: 'h-72 lg:h-80', bg: 'from-emerald-400 via-teal-400 to-cyan-400' },
  { id: 2, emoji: '🧘', label: 'Zen Yoga Studio', cat: 'Classes', h: 'h-40', bg: 'from-purple-400 to-pink-400' },
  { id: 3, emoji: '🚴', label: '50-Bike Spin Studio', cat: 'Classes', h: 'h-40', bg: 'from-sky-400 to-blue-500' },
  { id: 4, emoji: '🥊', label: 'Boxing & MMA Zone', cat: 'Equipment', h: 'h-40', bg: 'from-red-400 to-orange-500' },
  { id: 5, emoji: '♨️', label: 'Finnish Sauna', cat: 'Facilities', h: 'h-40', bg: 'from-amber-400 to-orange-400' },
  { id: 6, emoji: '🍹', label: 'Fresh Juice Bar', cat: 'Facilities', h: 'h-40', bg: 'from-lime-400 to-green-500' },
  { id: 7, emoji: '🏆', label: 'Member Success Wall', cat: 'Results', h: 'h-40', bg: 'from-yellow-400 to-amber-500' },
  { id: 8, emoji: '🎯', label: 'Functional Training', cat: 'Equipment', h: 'h-40', bg: 'from-teal-400 to-emerald-500' },
  { id: 9, emoji: '💆', label: 'Recovery Lounge', cat: 'Facilities', span: 'lg:col-span-2', h: 'h-48', bg: 'from-indigo-400 to-purple-500' },
  { id: 10, emoji: '🎉', label: 'FitFest 2024', cat: 'Events', h: 'h-48', bg: 'from-pink-400 to-rose-500' },
  { id: 11, emoji: '📊', label: 'Transformation Results', cat: 'Results', h: 'h-48', bg: 'from-emerald-500 to-teal-600' },
  { id: 12, emoji: '🌿', label: 'Outdoor Training Area', cat: 'Facilities', h: 'h-48', bg: 'from-green-400 to-emerald-500' },
]

export default function Gallery() {
  const [filter, setFilter] = useState('All')
  const [lightbox, setLightbox] = useState(null)
  const filtered = filter === 'All' ? items : items.filter(i => i.cat === filter)

  return (
    <PageWrapper>
      <section className="section-white pt-36 pb-12 relative overflow-hidden">
        <div className="aurora-bg">
          <div className="aurora-blob aurora-blob-emerald animate-aurora absolute" style={{ width: 600, height: 600, top: '-10%', right: '-5%', opacity: 0.3 }} />
        </div>
        <div className="container-xl relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <div className="pill-emerald mb-5"><span className="dot-emerald" />Gallery</div>
            <h1 className="display-lg text-gray-900 mb-5">World-Class <span className="gradient-text">Facilities</span></h1>
            <p className="body-lg text-gray-500 max-w-xl">Step inside FitElite Pro. Experience luxury fitness before you even walk through the door.</p>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <div className="sticky top-16 lg:top-20 z-40 bg-white/80 backdrop-blur border-y border-gray-100 py-3">
        <div className="container-xl flex gap-2 overflow-x-auto">
          {categories.map(c => (
            <button key={c} onClick={() => setFilter(c)} id={`gallery-filter-${c.toLowerCase()}`}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap flex-shrink-0 transition-all ${filter === c ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-emerald' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <section className="section-soft section-padding" id="gallery-grid">
        <div className="container-xl">
          <AnimatePresence mode="wait">
            <motion.div key={filter} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-auto">
              {filtered.map(item => (
                <motion.div key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className={`${item.span || ''} relative ${item.h} rounded-3xl overflow-hidden cursor-zoom-in group shadow-card hover:shadow-card-hover transition-all`}
                  onClick={() => setLightbox(item)}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.bg} flex items-center justify-center text-6xl lg:text-7xl`}>
                    {item.emoji}
                  </div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                    <ZoomIn size={28} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/60 to-transparent">
                    <div className="text-white text-sm font-semibold">{item.label}</div>
                    <div className="text-white/70 text-xs mt-0.5">{item.cat}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9000] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}>
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}
              className={`relative w-full max-w-2xl h-80 lg:h-96 rounded-4xl overflow-hidden bg-gradient-to-br ${lightbox.bg} flex items-center justify-center text-9xl shadow-2xl`}
              onClick={e => e.stopPropagation()}>
              {lightbox.emoji}
              <div className="absolute bottom-6 left-6">
                <div className="glass rounded-xl px-4 py-2">
                  <div className="text-white font-heading text-base font-bold">{lightbox.label}</div>
                  <div className="text-white/70 text-xs">{lightbox.cat}</div>
                </div>
              </div>
              <button onClick={() => setLightbox(null)} className="absolute top-4 right-4 glass rounded-full p-2 text-white" id="close-lightbox">
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageWrapper>
  )
}
