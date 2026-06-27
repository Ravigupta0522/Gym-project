import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, X, Play, ArrowRight } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'

const stories = [
  { id: 1, name: 'Rahul Mehta', role: 'Software Engineer, 31', change: '-22 kg', duration: '6 months', before: '98kg', after: '76kg', gradient: 'from-blue-500 to-cyan-500', emoji: '👨‍💻', stars: 5, category: 'Weight Loss', video: true, quote: 'I tried 5 gyms before FitElite Pro. The personalized approach here is something else entirely. I went from 98kg to 76kg in 6 months without starving myself.' },
  { id: 2, name: 'Ananya Singh', role: 'Marketing Manager, 27', change: '+8 kg muscle', duration: '8 months', before: '52kg', after: '60kg', gradient: 'from-emerald-500 to-green-500', emoji: '👩‍💼', stars: 5, category: 'Muscle Gain', video: false, quote: 'As a woman, I was scared of getting "bulky". My trainer showed me the science. I gained 8kg of lean muscle and feel more confident than ever.' },
  { id: 3, name: 'Karan Dixit', role: 'Entrepreneur, 35', change: '-18 kg', duration: '5 months', before: '94kg', after: '76kg', gradient: 'from-orange-500 to-red-500', emoji: '👨‍💼', stars: 5, category: 'Weight Loss', video: true, quote: 'The structured program + nutrition plan made it simple. No guesswork. Just results. Lost 18kg and ran my first 10K.' },
  { id: 4, name: 'Dr. Meera Nair', role: 'Cardiologist, 42', change: '-15 kg', duration: '7 months', before: '82kg', after: '67kg', gradient: 'from-purple-500 to-pink-500', emoji: '👩‍⚕️', stars: 5, category: 'Weight Loss', video: false, quote: 'As a doctor, I understood the science. As a patient, I needed motivation. FitElite Pro provided both. Lost 15kg and reversed my pre-diabetes.' },
  { id: 5, name: 'Aryan Kapoor', role: 'College Student, 20', change: '+12 kg muscle', duration: '10 months', before: '60kg', after: '72kg', gradient: 'from-teal-500 to-cyan-500', emoji: '👨‍🎓', stars: 5, category: 'Muscle Gain', video: true, quote: 'Went from 60kg skinny to 72kg athletic. The meal plans and progressive overload programming were game-changers.' },
  { id: 6, name: 'Preethi Rao', role: 'Homemaker, 38', change: '-20 kg', duration: '9 months', before: '88kg', after: '68kg', gradient: 'from-amber-500 to-yellow-500', emoji: '👩', stars: 5, category: 'Weight Loss', video: false, quote: 'After my second child, I had lost all confidence. FitElite Pro and my trainer Priya gave it back to me. 20kg gone and I feel 10 years younger.' },
]

const categories = ['All', 'Weight Loss', 'Muscle Gain']

export default function SuccessStories() {
  const [filter, setFilter] = useState('All')
  const [video, setVideo] = useState(null)
  const filtered = filter === 'All' ? stories : stories.filter(s => s.category === filter)

  return (
    <PageWrapper>
      <section className="section-white pt-36 pb-12 relative overflow-hidden">
        <div className="aurora-bg">
          <div className="aurora-blob aurora-blob-emerald animate-aurora absolute" style={{ width: 600, height: 600, top: '-10%', right: '-5%', opacity: 0.3 }} />
        </div>
        <div className="container-xl relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <div className="pill-emerald mb-5"><span className="dot-emerald" />Real Results</div>
            <h1 className="display-lg text-gray-900 mb-5">Real <span className="gradient-text">Transformations</span></h1>
            <p className="body-lg text-gray-500 max-w-xl">10,000+ documented member transformations. These are real stories from real FitElite Pro members — not stock images.</p>
          </motion.div>
        </div>
      </section>

      <div className="sticky top-16 lg:top-20 z-40 bg-white/80 backdrop-blur border-y border-gray-100 py-3">
        <div className="container-xl flex items-center gap-3">
          {categories.map(c => (
            <button key={c} onClick={() => setFilter(c)} id={`story-filter-${c.toLowerCase().replace(' ', '-')}`}
              className={`px-5 py-1.5 rounded-full text-sm font-medium transition-all ${filter === c ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-emerald' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
              {c}
            </button>
          ))}
          <span className="text-sm text-gray-400 ml-auto">{filtered.length} stories</span>
        </div>
      </div>

      <section className="section-soft section-padding" id="stories-grid">
        <div className="container-xl">
          <AnimatePresence mode="wait">
            <motion.div key={filter} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((story) => (
                <motion.div key={story.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card overflow-hidden glass-card-hover">
                  <div className={`h-52 bg-gradient-to-br ${story.gradient} relative p-5`}>
                    <div className="absolute inset-0 opacity-15" style={{ background: 'radial-gradient(circle at 30% 20%, white, transparent 60%)' }} />
                    <div className="grid grid-cols-2 gap-3 h-full relative z-10">
                      {[['Before', story.before], ['After', story.after]].map(([lbl, val]) => (
                        <div key={lbl} className="glass rounded-2xl p-3 flex flex-col justify-center items-center border border-white/30 text-center">
                          <div className="text-white/70 text-xs">{lbl}</div>
                          <div className="font-heading text-3xl font-extrabold text-white mt-0.5">{val}</div>
                        </div>
                      ))}
                    </div>
                    <div className="absolute bottom-3 right-3 flex items-center gap-2">
                      <div className="glass rounded-full px-2.5 py-1 text-xs text-white font-medium">{story.duration}</div>
                      {story.video && (
                        <button onClick={() => setVideo(story)} className="glass rounded-full p-1.5 text-white hover:bg-white/20 transition-colors" id={`play-video-${story.id}`}>
                          <Play size={12} fill="white" />
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex mb-2">{[...Array(story.stars)].map((_, i) => <Star key={i} size={13} className="text-amber-400 fill-amber-400" />)}</div>
                    <p className="text-sm text-gray-600 italic mb-4 leading-relaxed">"{story.quote}"</p>
                    <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${story.gradient} flex items-center justify-center text-xl flex-shrink-0`}>{story.emoji}</div>
                        <div>
                          <div className="font-heading text-sm font-bold text-gray-900">{story.name}</div>
                          <div className="text-xs text-gray-500">{story.role}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-heading text-lg font-extrabold gradient-text-emerald">{story.change}</div>
                        <div className="text-xs text-gray-400">transformation</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Video modal */}
      <AnimatePresence>
        {video && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9000] bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setVideo(null)}>
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }} onClick={e => e.stopPropagation()}
              className={`relative w-full max-w-lg rounded-4xl overflow-hidden bg-gradient-to-br ${video.gradient} shadow-2xl`}>
              <div className="aspect-video flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="text-7xl mb-4">{video.emoji}</div>
                  <div className="font-heading text-2xl font-bold">{video.name}'s Story</div>
                  <div className="text-white/70 mt-2">{video.change} in {video.duration}</div>
                  <div className="mt-4 glass rounded-full px-6 py-2 inline-block text-sm text-white">🎬 Video Coming Soon</div>
                </div>
              </div>
              <button onClick={() => setVideo(null)} className="absolute top-3 right-3 glass rounded-full p-2 text-white" id="close-video">
                <X size={16} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageWrapper>
  )
}
