import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X, ArrowRight, Clock, BookOpen } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'

const categories = ['All', 'Training', 'Nutrition', 'Wellness', 'Motivation', 'Science']

const posts = [
  { id: 1, cat: 'Training', emoji: '🏋️', title: '10 Science-Backed Ways to Build Muscle Faster', excerpt: 'Optimize hypertrophy with these evidence-based training principles including progressive overload, time under tension, and optimal rest periods.', author: 'Arjun Sharma', date: 'Jun 3, 2025', read: '5 min', tags: ['Hypertrophy', 'Muscle', 'Training'] },
  { id: 2, cat: 'Nutrition', emoji: '🥗', title: 'The Perfect Pre-Workout Meal: Timing, Nutrients & Recipes', excerpt: 'What you eat 90 minutes before training dramatically impacts performance. Learn the optimal macronutrient split and timing strategies.', author: 'Sneha Reddy', date: 'Jun 1, 2025', read: '4 min', tags: ['Nutrition', 'Performance', 'Fueling'] },
  { id: 3, cat: 'Wellness', emoji: '🧘', title: 'Why Recovery Days Are Just as Important as Training Days', excerpt: 'Overtraining syndrome is real. Learn why strategic rest accelerates progress and exactly how to optimize your recovery protocols.', author: 'Priya Kapoor', date: 'May 28, 2025', read: '6 min', tags: ['Recovery', 'Sleep', 'Wellness'] },
  { id: 4, cat: 'Science', emoji: '🔬', title: 'The Science of Fat Loss: Caloric Deficit Explained Simply', excerpt: 'Cut through the noise. Here\'s exactly how fat loss works at a cellular level, and why all diets that work share one principle.', author: 'Dr. Meera Nair', date: 'May 25, 2025', read: '7 min', tags: ['Fat Loss', 'Metabolism', 'Science'] },
  { id: 5, cat: 'Motivation', emoji: '🔥', title: '5 Mental Habits That Separate Champions from Quitters', excerpt: 'Physical transformation starts in the mind. These 5 cognitive habits are practiced by every elite athlete and successful fitness journey.', author: 'Vikram Nair', date: 'May 22, 2025', read: '5 min', tags: ['Mindset', 'Habits', 'Motivation'] },
  { id: 6, cat: 'Training', emoji: '💪', title: 'The Complete Guide to Progressive Overload in 2025', excerpt: 'Progressive overload is the #1 principle for continuous strength gains. This guide covers every method from volume to load manipulation.', author: 'Sameer Khan', date: 'May 18, 2025', read: '8 min', tags: ['Strength', 'Overload', 'Programming'] },
  { id: 7, cat: 'Nutrition', emoji: '🥩', title: 'Protein Timing: Does When You Eat Protein Really Matter?', excerpt: 'The anabolic window myth debunked by research. Here\'s what the latest meta-analyses actually say about protein timing for muscle gain.', author: 'Sneha Reddy', date: 'May 14, 2025', read: '4 min', tags: ['Protein', 'Timing', 'Muscle'] },
  { id: 8, cat: 'Wellness', emoji: '😴', title: 'How to Sleep Your Way to Better Gains: The Ultimate Guide', excerpt: 'GH pulses at 2AM, testosterone peaks while sleeping, cortisol drops at night — sleep is literally anabolic. Here\'s how to optimize it.', author: 'Priya Kapoor', date: 'May 10, 2025', read: '6 min', tags: ['Sleep', 'Recovery', 'Hormones'] },
  { id: 9, cat: 'Science', emoji: '⚡', title: 'HIIT vs LISS Cardio: Which Burns More Fat in 2025?', excerpt: 'The definitive answer to fitness\'s most debated question, backed by 50+ studies. The answer might surprise you.', author: 'Vikram Nair', date: 'May 6, 2025', read: '5 min', tags: ['Cardio', 'HIIT', 'Fat Loss'] },
]

const catColors = { Training: 'bg-emerald-50 text-emerald-700', Nutrition: 'bg-sky-50 text-sky-700', Wellness: 'bg-purple-50 text-purple-700', Motivation: 'bg-orange-50 text-orange-700', Science: 'bg-teal-50 text-teal-700' }

export default function Blog() {
  const [cat, setCat] = useState('All')
  const [search, setSearch] = useState('')
  const [reading, setReading] = useState(null)

  const filtered = posts.filter(p =>
    (cat === 'All' || p.cat === cat) &&
    (!search || p.title.toLowerCase().includes(search.toLowerCase()) || p.excerpt.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <PageWrapper>
      <section className="section-white pt-36 pb-12 relative overflow-hidden">
        <div className="aurora-bg">
          <div className="aurora-blob aurora-blob-emerald animate-aurora absolute" style={{ width: 600, height: 600, top: '-10%', right: '-5%', opacity: 0.3 }} />
        </div>
        <div className="container-xl relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <div className="pill-emerald mb-5"><span className="dot-emerald" />Blog & Insights</div>
            <h1 className="display-lg text-gray-900 mb-5">Expert <span className="gradient-text">Fitness Knowledge</span></h1>
            <p className="body-lg text-gray-500 max-w-xl mb-8">Weekly evidence-based content from our trainers, nutritionists, and sports scientists.</p>
            {/* Search */}
            <div className="relative max-w-md">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search articles..." className="input-premium pl-11" id="blog-search" />
              {search && <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"><X size={15} /></button>}
            </div>
          </motion.div>
        </div>
      </section>

      <div className="sticky top-16 lg:top-20 z-40 bg-white/80 backdrop-blur border-y border-gray-100 py-3">
        <div className="container-xl flex gap-2 overflow-x-auto">
          {categories.map(c => (
            <button key={c} onClick={() => setCat(c)} id={`blog-cat-${c.toLowerCase()}`}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap flex-shrink-0 transition-all ${cat === c ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-emerald' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
              {c} {cat === c ? `(${filtered.length})` : ''}
            </button>
          ))}
        </div>
      </div>

      <section className="section-soft section-padding" id="blog-grid">
        <div className="container-xl">
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-400">No articles found for "{search}"</div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map(post => (
                <motion.div key={post.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} layout
                  className="glass-card overflow-hidden glass-card-hover cursor-pointer group" onClick={() => setReading(post)} id={`blog-post-${post.id}`}>
                  <div className="h-44 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center text-7xl relative border-b border-gray-100">
                    {post.emoji}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-emerald-50/50 flex items-center justify-center">
                      <div className="glass rounded-full px-4 py-2 text-sm font-medium text-emerald-700 flex items-center gap-1.5">
                        <BookOpen size={13} /> Read Article
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${catColors[post.cat] || 'bg-gray-100 text-gray-600'}`}>{post.cat}</span>
                      <span className="text-xs text-gray-400 flex items-center gap-1"><Clock size={10} />{post.read}</span>
                    </div>
                    <h2 className="font-heading text-base font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors line-clamp-2">{post.title}</h2>
                    <p className="text-sm text-gray-500 line-clamp-2 mb-4">{post.excerpt}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-400 border-t border-gray-100 pt-3">
                      <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-xs font-bold text-emerald-700">{post.author[0]}</div>
                      <span>{post.author}</span><span>·</span><span>{post.date}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Article reader */}
      <AnimatePresence>
        {reading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9000] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setReading(null)}>
            <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="bg-white rounded-4xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-premium-lg">
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${catColors[reading.cat]}`}>{reading.cat}</span>
                  <button onClick={() => setReading(null)} className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors" id="close-article"><X size={18} /></button>
                </div>
                <div className="text-6xl mb-6 text-center">{reading.emoji}</div>
                <h1 className="font-heading text-2xl font-bold text-gray-900 mb-4">{reading.title}</h1>
                <div className="flex items-center gap-3 text-sm text-gray-400 mb-6 pb-6 border-b border-gray-100">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center font-bold text-emerald-700">{reading.author[0]}</div>
                  <span className="font-medium text-gray-600">{reading.author}</span>
                  <span>·</span><span>{reading.date}</span><span>·</span><span className="flex items-center gap-1"><Clock size={12} />{reading.read}</span>
                </div>
                <p className="text-gray-600 leading-relaxed mb-4">{reading.excerpt}</p>
                <p className="text-gray-600 leading-relaxed mb-4">Lorem ipsum dolor sit amet consectetur. Adipiscing elit dignissim sed vivamus. Blandit in eget mattis dui dapibus. Vel auctor libero rhoncus facilisi et. Ipsum condimentum mauris nisl convallis fermentum libero ornare.</p>
                <p className="text-gray-600 leading-relaxed">Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vestibulum tortor quam feugiat vitae ultricies at eget arcu. Donec eu libero sit amet quam egestas semper.</p>
                <div className="flex flex-wrap gap-2 mt-6">
                  {reading.tags.map(t => <span key={t} className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">#{t}</span>)}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageWrapper>
  )
}
