import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Clock, Users, Flame, ChevronDown, Calendar, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'
import PageWrapper from '../components/PageWrapper'

const classTypes = [
  { id: 'yoga', emoji: '🧘', name: 'Yoga & Mindfulness', color: 'from-purple-500 to-pink-400', bg: 'bg-purple-50', border: 'border-purple-200', textColor: 'text-purple-700', duration: '60 min', level: 'All Levels', capacity: 20, calories: '180–250', desc: 'Authentic yoga practices blending Hatha, Vinyasa, and Yin styles. Improve flexibility, reduce stress, and build mindful strength.' },
  { id: 'crossfit', emoji: '🔥', name: 'CrossFit WOD', color: 'from-orange-500 to-red-400', bg: 'bg-orange-50', border: 'border-orange-200', textColor: 'text-orange-700', duration: '45 min', level: 'Intermediate+', capacity: 15, calories: '400–600', desc: 'High-intensity functional movements combining gymnastics, weightlifting, and cardio. Daily WODs designed for maximum results.' },
  { id: 'zumba', emoji: '💃', name: 'Zumba Fusion', color: 'from-pink-500 to-fuchsia-400', bg: 'bg-pink-50', border: 'border-pink-200', textColor: 'text-pink-700', duration: '60 min', level: 'Beginner', capacity: 40, calories: '300–450', desc: 'Electrifying dance fitness combining Salsa, Reggaeton, Cumbia, and Bollywood beats. The most fun way to burn 400+ calories.' },
  { id: 'hiit', emoji: '🏃', name: 'HIIT Cardio', color: 'from-red-500 to-pink-400', bg: 'bg-red-50', border: 'border-red-200', textColor: 'text-red-700', duration: '30 min', level: 'All Levels', capacity: 25, calories: '350–500', desc: 'Short, intense cardio intervals proven to burn fat for 24+ hours post-workout. Maximum results in minimum time.' },
  { id: 'strength', emoji: '🏋️', name: 'Strength Training', color: 'from-emerald-500 to-teal-400', bg: 'bg-emerald-50', border: 'border-emerald-200', textColor: 'text-emerald-700', duration: '60 min', level: 'All Levels', capacity: 18, calories: '250–380', desc: 'Progressive resistance training for building functional strength. Learn proper form, progressive overload, and injury prevention.' },
]

const timetable = {
  Mon: [{ name: 'Yoga', time: '6:00 AM', trainer: 'Priya K.' }, { name: 'CrossFit', time: '7:00 AM', trainer: 'Vikram N.' }, { name: 'HIIT', time: '6:30 PM', trainer: 'Vikram N.' }, { name: 'Strength', time: '8:00 PM', trainer: 'Arjun S.' }],
  Tue: [{ name: 'HIIT', time: '7:00 AM', trainer: 'Rohit B.' }, { name: 'Zumba', time: '5:00 PM', trainer: 'Zara M.' }, { name: 'Strength', time: '7:00 PM', trainer: 'Sameer K.' }],
  Wed: [{ name: 'Yoga', time: '6:00 AM', trainer: 'Kavya I.' }, { name: 'CrossFit', time: '7:00 AM', trainer: 'Vikram N.' }, { name: 'Zumba', time: '7:00 PM', trainer: 'Zara M.' }],
  Thu: [{ name: 'Strength', time: '7:00 AM', trainer: 'Arjun S.' }, { name: 'HIIT', time: '6:30 PM', trainer: 'Rohit B.' }, { name: 'Yoga', time: '7:30 PM', trainer: 'Priya K.' }],
  Fri: [{ name: 'CrossFit', time: '7:00 AM', trainer: 'Vikram N.' }, { name: 'Zumba', time: '5:00 PM', trainer: 'Zara M.' }, { name: 'Strength', time: '8:00 PM', trainer: 'Sameer K.' }],
  Sat: [{ name: 'Yoga', time: '8:00 AM', trainer: 'Priya K.' }, { name: 'CrossFit', time: '9:00 AM', trainer: 'Vikram N.' }, { name: 'Zumba', time: '10:00 AM', trainer: 'Zara M.' }, { name: 'HIIT', time: '6:00 PM', trainer: 'Rohit B.' }],
  Sun: [{ name: 'Yoga', time: '8:00 AM', trainer: 'Kavya I.' }, { name: 'Strength', time: '10:00 AM', trainer: 'Arjun S.' }],
}

const classColors = { Yoga: 'bg-purple-100 text-purple-700', CrossFit: 'bg-orange-100 text-orange-700', Zumba: 'bg-pink-100 text-pink-700', HIIT: 'bg-red-100 text-red-700', Strength: 'bg-emerald-100 text-emerald-700' }

export default function Classes() {
  const [expanded, setExpanded] = useState(null)

  return (
    <PageWrapper>
      <section className="section-white pt-36 pb-12 relative overflow-hidden" id="classes-hero">
        <div className="aurora-bg">
          <div className="aurora-blob aurora-blob-emerald animate-aurora absolute" style={{ width: 500, height: 500, top: '-10%', right: '-5%', opacity: 0.3 }} />
        </div>
        <div className="container-xl relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <div className="pill-emerald mb-5"><span className="dot-emerald" />Our Classes</div>
            <h1 className="display-lg text-gray-900 mb-5">5 World-Class <span className="gradient-text">Fitness Classes</span></h1>
            <p className="body-lg text-gray-500 max-w-xl">Expert-led sessions for every fitness level. 20+ classes weekly.</p>
          </motion.div>
        </div>
      </section>

      {/* Class cards */}
      <section className="section-soft pb-8" id="class-types">
        <div className="container-xl space-y-4">
          {classTypes.map(({ id, emoji, name, color, bg, border, textColor, duration, level, capacity, calories, desc }, i) => (
            <motion.div key={id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              className="glass-card overflow-hidden">
              <button className="w-full p-6 flex items-center gap-4 text-left" onClick={() => setExpanded(expanded === id ? null : id)} id={`class-${id}`}>
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center text-3xl flex-shrink-0`}>{emoji}</div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="font-heading text-lg font-bold text-gray-900">{name}</h2>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="flex items-center gap-1 text-xs text-gray-500"><Clock size={11} />{duration}</span>
                        <span className="flex items-center gap-1 text-xs text-gray-500"><Users size={11} />Max {capacity}</span>
                        <span className="flex items-center gap-1 text-xs text-gray-500"><Flame size={11} />{calories} kcal</span>
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${bg} ${textColor} ${border}`}>{level}</span>
                      </div>
                    </div>
                    <ChevronDown size={18} className={`text-gray-400 transition-transform flex-shrink-0 mt-1 ${expanded === id ? 'rotate-180' : ''}`} />
                  </div>
                </div>
              </button>
              <AnimatePresence>
                {expanded === id && (
                  <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                    <div className="px-6 pb-6 border-t border-gray-100 pt-4">
                      <p className="text-sm text-gray-600 leading-relaxed mb-4">{desc}</p>
                      <button onClick={() => toast.success(`${name} class booked! We'll confirm via WhatsApp. 📱`)}
                        className="btn-primary text-sm py-2.5" id={`book-class-${id}`}>
                        <Calendar size={13} /> Book a Session
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Timetable */}
      <section className="section-white section-padding" id="timetable">
        <div className="container-xl">
          <div className="text-center mb-10">
            <div className="pill-emerald mb-4 inline-flex"><span className="dot-emerald" />Weekly Schedule</div>
            <h2 className="display-md text-gray-900">Class <span className="gradient-text">Timetable</span></h2>
          </div>
          <div className="glass-card overflow-hidden shadow-premium">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead>
                  <tr className="bg-gray-50/80 border-b border-gray-100">
                    {Object.keys(timetable).map(day => (
                      <th key={day} className="text-center p-4 font-heading text-sm font-bold text-gray-700">{day}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    {Object.values(timetable).map((dayClasses, di) => (
                      <td key={di} className="p-3 align-top border-r border-gray-50 last:border-r-0">
                        <div className="space-y-2">
                          {dayClasses.map(({ name, time, trainer }) => (
                            <div key={name + time}
                              className={`p-2.5 rounded-xl text-xs cursor-pointer hover:opacity-80 transition-opacity ${classColors[name] || 'bg-gray-100 text-gray-700'}`}
                              onClick={() => toast.success(`${name} at ${time} — Book via /classes`)}
                            >
                              <div className="font-semibold">{name}</div>
                              <div className="opacity-70 mt-0.5">{time}</div>
                              <div className="opacity-60 mt-0.5">{trainer}</div>
                            </div>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className="text-center text-xs text-gray-400 mt-4">Click any class to book. All times in IST.</p>
        </div>
      </section>
    </PageWrapper>
  )
}
