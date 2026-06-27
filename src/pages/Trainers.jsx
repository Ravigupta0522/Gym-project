import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { Star, Award, Calendar, ArrowRight, Filter } from 'lucide-react'
import { FaInstagram, FaYoutube, FaTwitter } from 'react-icons/fa'
import toast from 'react-hot-toast'
import PageWrapper from '../components/PageWrapper'

const trainers = [
  { id: 1, name: 'Arjun Sharma', role: 'Head Strength Coach', exp: '12 years', emoji: '💪', gradient: 'from-blue-500 to-cyan-400', spec: 'Powerlifting & Muscle Gain', certs: ['CSCS (NSCA)', 'CISSN', 'ACE-CPT'], clients: 280, rating: 4.9, category: 'Strength', bio: 'Former national powerlifting champion. Helped 280+ clients build their strongest physiques. Author of "Iron Mindset".' },
  { id: 2, name: 'Priya Kapoor', role: 'Yoga & Wellness Expert', exp: '9 years', emoji: '🧘', gradient: 'from-purple-500 to-pink-400', spec: 'Yoga, Flexibility & Mindfulness', certs: ['RYT-500', 'NASM-CPT', 'Prenatal Yoga'], clients: 190, rating: 5.0, category: 'Yoga', bio: 'Trained in Rishikesh and LA. Conducted wellness retreats across India, Bali, and Thailand.' },
  { id: 3, name: 'Vikram Nair', role: 'CrossFit Specialist', exp: '11 years', emoji: '🔥', gradient: 'from-orange-500 to-red-400', spec: 'CrossFit, Endurance & Fat Loss', certs: ['CrossFit L2', 'ACE-CPT', 'ACSM'], clients: 320, rating: 4.8, category: 'CrossFit', bio: 'Ex-military fitness trainer. Completed Ironman Triathlon 2019. Expert in metabolic conditioning.' },
  { id: 4, name: 'Sneha Reddy', role: 'Sports Nutritionist', exp: '8 years', emoji: '🥗', gradient: 'from-emerald-500 to-green-400', spec: 'Sports Nutrition & Women\'s Fitness', certs: ['CISSN', 'Precision Nutrition L2', 'NASM-WFS'], clients: 210, rating: 4.9, category: 'Nutrition', bio: 'MSc Sports Nutrition (Loughborough). Published researcher. Clients average -15kg fat, +5kg muscle.' },
  { id: 5, name: 'Rohit Bose', role: 'Boxing & MMA Coach', exp: '10 years', emoji: '🥊', gradient: 'from-red-500 to-orange-400', spec: 'Boxing, MMA & Combat Fitness', certs: ['WBC Boxing Cert', 'NASM-CPT', 'FMS L2'], clients: 180, rating: 4.8, category: 'Boxing', bio: 'Amateur Boxing Champion 2013. Trained at LA Fight Club. Consulted for Bollywood productions.' },
  { id: 6, name: 'Kavya Iyer', role: 'Pilates & Rehab Specialist', exp: '7 years', emoji: '🌸', gradient: 'from-pink-500 to-rose-400', spec: 'Pilates, Injury Rehab & Post-Natal', certs: ['BASI Pilates', 'APTA Clinical', 'Pre/Post-Natal'], clients: 150, rating: 5.0, category: 'Yoga', bio: 'Physiotherapist by training. 3 years at Kokilaben Hospital before joining FitElite Pro.' },
  { id: 7, name: 'Sameer Khan', role: 'Bodybuilding Expert', exp: '14 years', emoji: '🏆', gradient: 'from-amber-500 to-yellow-400', spec: 'Bodybuilding & Contest Prep', certs: ['IFBB Judge', 'NASM-PES', 'DNS L2'], clients: 260, rating: 4.9, category: 'Strength', bio: '3x National Bodybuilding Champion. Prepared 40+ athletes for national competitions. Mr. Maharashtra 2016.' },
  { id: 8, name: 'Zara Mirza', role: 'Dance Fitness & Zumba', exp: '6 years', emoji: '💃', gradient: 'from-fuchsia-500 to-purple-400', spec: 'Zumba, Dance & Group Energy', certs: ['Zumba License', 'ACE Group Fitness', 'AFAA'], clients: 400, rating: 5.0, category: 'Dance', bio: 'Trained Bollywood dancer. 8 years professional performance. Makes fitness feel like a party!' },
]

const categories = ['All', 'Strength', 'Yoga', 'CrossFit', 'Nutrition', 'Boxing', 'Dance']

function TrainerCard({ trainer }) {
  const [flipped, setFlipped] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="relative cursor-pointer h-80" style={{ perspective: '1000px' }}
      onMouseEnter={() => setFlipped(true)} onMouseLeave={() => setFlipped(false)}
    >
      <div className="relative w-full h-full transition-all duration-500" style={{ transformStyle: 'preserve-3d', transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}>
        {/* Front */}
        <div className="absolute inset-0 glass-card overflow-hidden" style={{ backfaceVisibility: 'hidden' }}>
          <div className={`h-44 bg-gradient-to-br ${trainer.gradient} flex items-center justify-center text-6xl relative`}>
            <div className="absolute inset-0 opacity-20" style={{ background: 'radial-gradient(circle at 50% 30%, white, transparent 70%)' }} />
            {trainer.emoji}
            <div className="absolute bottom-3 right-3 glass rounded-full px-2.5 py-1 text-xs font-medium text-white">{trainer.exp}</div>
          </div>
          <div className="p-4">
            <div className="flex items-start justify-between mb-1">
              <div>
                <h3 className="font-heading text-base font-bold text-gray-900">{trainer.name}</h3>
                <p className="text-xs text-emerald-600 font-medium">{trainer.role}</p>
              </div>
              <div className="flex items-center gap-1">
                <Star size={12} className="text-amber-400 fill-amber-400" />
                <span className="text-xs font-bold text-gray-700">{trainer.rating}</span>
              </div>
            </div>
            <p className="text-xs text-gray-500 line-clamp-2 mt-1">{trainer.spec}</p>
            <div className="mt-2 text-xs text-gray-400">hover for details →</div>
          </div>
        </div>
        {/* Back */}
        <div className="absolute inset-0 glass-card p-5 flex flex-col justify-between border border-emerald-100" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
          <div>
            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${trainer.gradient} flex items-center justify-center text-2xl mb-3`}>{trainer.emoji}</div>
            <h3 className="font-heading text-base font-bold gradient-text-emerald mb-0.5">{trainer.name}</h3>
            <p className="text-xs text-gray-500 mb-3">{trainer.spec}</p>
            <p className="text-xs text-gray-600 leading-relaxed mb-3">{trainer.bio}</p>
            <div className="space-y-1">
              {trainer.certs.slice(0, 2).map(c => (
                <div key={c} className="flex items-center gap-1.5 text-xs text-gray-500">
                  <Award size={10} className="text-emerald-500" />{c}
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <button onClick={() => toast.success(`Consultation request sent to ${trainer.name}! 📅`)}
              className="btn-primary w-full text-xs py-2.5" id={`book-trainer-${trainer.id}`}>
              <Calendar size={12} /> Book Free Consultation
            </button>
            <div className="flex justify-center gap-2">
              {[FaInstagram, FaTwitter, FaYoutube].map((Icon, i) => (
                <button key={i} className="p-1.5 text-gray-300 hover:text-emerald-500 transition-colors"><Icon size={13} /></button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Trainers() {
  const [filter, setFilter] = useState('All')
  const filtered = filter === 'All' ? trainers : trainers.filter(t => t.category === filter)

  return (
    <PageWrapper>
      <section className="section-white pt-36 pb-12 relative overflow-hidden" id="trainers-hero">
        <div className="aurora-bg">
          <div className="aurora-blob aurora-blob-emerald animate-aurora absolute" style={{ width: 600, height: 600, top: '-15%', right: '-5%', opacity: 0.3 }} />
        </div>
        <div className="container-xl relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <div className="pill-emerald mb-5"><span className="dot-emerald" />Expert Team</div>
            <h1 className="display-lg text-gray-900 mb-5">Meet Your <span className="gradient-text">Elite Coaches</span></h1>
            <p className="body-lg text-gray-500 max-w-xl">85+ world-class trainers with combined 600+ years experience. International certifications. Hover cards to see full profiles.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-5 bg-white border-y border-gray-100 sticky top-16 lg:top-20 z-40" id="trainer-filter">
        <div className="container-xl">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map(c => (
              <button key={c} onClick={() => setFilter(c)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all flex-shrink-0 ${filter === c ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-emerald' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                id={`filter-${c.toLowerCase()}`}
              >{c}</button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-soft section-padding" id="trainers-grid">
        <div className="container-xl">
          <AnimatePresence mode="wait">
            <motion.div key={filter} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filtered.map(t => <TrainerCard key={t.id} trainer={t} />)}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </PageWrapper>
  )
}
