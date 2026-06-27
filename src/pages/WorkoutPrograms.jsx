import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Flame, Dumbbell, Heart, Zap, ChevronDown, Clock, Target, TrendingUp, Download } from 'lucide-react'
import toast from 'react-hot-toast'
import PageWrapper from '../components/PageWrapper'

const programs = [
  {
    id: 'fatloss',
    icon: Flame,
    color: '#F97316',
    gradient: 'from-orange-500 to-red-500',
    bg: 'bg-orange-50',
    name: 'Fat Burn Extreme',
    subtitle: 'Maximum fat loss with muscle preservation',
    level: 'All Levels',
    duration: '12 Weeks',
    sessions: '5x/week',
    calories: '400–600/session',
    goal: 'Lose 6–10kg of fat in 12 weeks',
    weeks: [
      { week: 'Weeks 1–3', title: 'Foundation Phase', desc: 'Build aerobic base and movement patterns. 3 cardio + 2 strength sessions. Moderate intensity.' },
      { week: 'Weeks 4–6', title: 'Intensity Ramp', desc: 'Introduce HIIT circuits. Increase weights by 5–10%. Add 1 active recovery day.' },
      { week: 'Weeks 7–9', title: 'Peak Burn Phase', desc: 'Max-intensity metabolic circuits 4x/week. 1 LISS cardio day. Push your limits.' },
      { week: 'Weeks 10–12', title: 'Definition & Finishing', desc: 'High-rep, low-rest circuits. Daily 30-min walks. Final week: deload and measure.' },
    ],
  },
  {
    id: 'muscle',
    icon: Dumbbell,
    color: '#10B981',
    gradient: 'from-emerald-500 to-teal-500',
    bg: 'bg-emerald-50',
    name: 'Muscle Architecture',
    subtitle: 'Science-backed hypertrophy for lean mass gain',
    level: 'Intermediate',
    duration: '16 Weeks',
    sessions: '4x/week',
    calories: '250–380/session',
    goal: 'Gain 4–7kg of lean muscle',
    weeks: [
      { week: 'Weeks 1–4', title: 'Neural Adaptation', desc: 'Learn movement patterns, establish baseline strength. 3x10–12 reps, moderate load.' },
      { week: 'Weeks 5–8', title: 'Hypertrophy Emphasis', desc: 'Volume increase. 4x8–12 with progressive overload. Introduce supersets.' },
      { week: 'Weeks 9–12', title: 'Strength Block', desc: 'Heavier loads, lower reps (3–6). Power development with compound movements.' },
      { week: 'Weeks 13–16', title: 'Aesthetic Phase', desc: 'Pump-focused training, FST-7 techniques. Final physique optimization.' },
    ],
  },
  {
    id: 'beginner',
    icon: Heart,
    color: '#38BDF8',
    gradient: 'from-sky-500 to-blue-500',
    bg: 'bg-sky-50',
    name: 'Beginner Blueprint',
    subtitle: 'The perfect start for new gym members',
    level: 'Beginner',
    duration: '8 Weeks',
    sessions: '3x/week',
    calories: '200–300/session',
    goal: 'Build fitness foundation, lose 2–4kg',
    weeks: [
      { week: 'Weeks 1–2', title: 'Orientation', desc: 'Learn gym equipment safely. Bodyweight fundamentals, light resistance. Focus on form.' },
      { week: 'Weeks 3–4', title: 'Movement Mastery', desc: 'Add resistance bands and light dumbbells. Master squat, hinge, push, pull patterns.' },
      { week: 'Weeks 5–6', title: 'Strength Introduction', desc: 'Begin barbell work. Goblet squats, Romanian deadlifts, dumbbell rows. 3x12.' },
      { week: 'Weeks 7–8', title: 'Confidence Phase', desc: 'Independent training. Full-body circuits. Program handoff for your next 8 weeks.' },
    ],
  },
  {
    id: 'elite',
    icon: Zap,
    color: '#8B5CF6',
    gradient: 'from-violet-500 to-purple-600',
    bg: 'bg-violet-50',
    name: 'Elite Performance',
    subtitle: 'Athlete-grade programming for peak human performance',
    level: 'Advanced',
    duration: '20 Weeks',
    sessions: '6x/week',
    calories: '500–800/session',
    goal: 'Peak athletic performance, competition-ready',
    weeks: [
      { week: 'Weeks 1–4', title: 'GPP Block', desc: 'General Physical Preparation. Build volume tolerance with 6 sessions/week.' },
      { week: 'Weeks 5–10', title: 'SPP Block', desc: 'Sport-Specific Preparation. Power, speed, strength integration. Max effort days.' },
      { week: 'Weeks 11–15', title: 'Peak Phase', desc: 'Highest intensity weeks. Heavy singles, complex training, velocity-based methods.' },
      { week: 'Weeks 16–20', title: 'Taper & Performance', desc: 'Volume reduction with intensity maintenance. Competition simulation. Peak timing.' },
    ],
  },
]

export default function WorkoutPrograms() {
  const [expanded, setExpanded] = useState(null)
  return (
    <PageWrapper>
      <section className="section-white pt-36 pb-12 relative overflow-hidden">
        <div className="aurora-bg">
          <div className="aurora-blob aurora-blob-emerald animate-aurora absolute" style={{ width: 600, height: 600, top: '-10%', right: '-5%', opacity: 0.3 }} />
        </div>
        <div className="container-xl relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <div className="pill-emerald mb-5"><span className="dot-emerald" />Programs</div>
            <h1 className="display-lg text-gray-900 mb-5">Science-Backed <span className="gradient-text">Workout Programs</span></h1>
            <p className="body-lg text-gray-500 max-w-xl">Built by certified sports scientists. Periodized for real, measurable progress. Choose your program below.</p>
          </motion.div>
        </div>
      </section>

      <section className="section-soft section-padding" id="programs-list">
        <div className="container-xl space-y-4">
          {programs.map(({ id, icon: Icon, color, gradient, bg, name, subtitle, level, duration, sessions, calories, goal, weeks }, i) => (
            <motion.div key={id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-card overflow-hidden">
              <button className="w-full p-6 flex items-center gap-5 text-left" onClick={() => setExpanded(expanded === id ? null : id)} id={`program-${id}`}>
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center flex-shrink-0 shadow-card`}>
                  <Icon size={24} className="text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="font-heading text-lg font-bold text-gray-900">{name}</h2>
                      <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>
                      <div className="flex flex-wrap gap-3 mt-2">
                        {[
                          [Clock, duration], [Target, sessions], [Flame, calories], [TrendingUp, level]
                        ].map(([I, v], j) => (
                          <span key={j} className="flex items-center gap-1 text-xs text-gray-500"><I size={11} />{v}</span>
                        ))}
                      </div>
                    </div>
                    <ChevronDown size={18} className={`text-gray-400 transition-transform flex-shrink-0 mt-1 ${expanded === id ? 'rotate-180' : ''}`} />
                  </div>
                </div>
              </button>

              <AnimatePresence>
                {expanded === id && (
                  <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                    <div className="border-t border-gray-100 px-6 pb-6 pt-5">
                      <div className={`${bg} rounded-2xl px-4 py-3 mb-5 inline-flex items-center gap-2`}>
                        <Target size={14} style={{ color }} />
                        <span className="text-sm font-semibold" style={{ color }}>{goal}</span>
                      </div>
                      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
                        {weeks.map(({ week, title, desc }) => (
                          <div key={week} className="glass rounded-2xl p-4 border border-gray-100">
                            <div className="text-xs font-bold mb-1" style={{ color }}>{week}</div>
                            <div className="font-heading text-sm font-bold text-gray-900 mb-1">{title}</div>
                            <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
                          </div>
                        ))}
                      </div>
                      <div className="flex gap-3">
                        <button onClick={() => toast.success(`${name} program enrollment started! Check your app. 💪`)}
                          className="btn-primary text-sm py-2.5" id={`enroll-${id}`}>
                          <Zap size={13} /> Enroll Now
                        </button>
                        <button onClick={() => toast.success('Program PDF downloaded! Check your Downloads folder. 📄')}
                          className="btn-glass text-sm py-2.5" id={`download-${id}`}>
                          <Download size={13} /> Download PDF
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>
    </PageWrapper>
  )
}
