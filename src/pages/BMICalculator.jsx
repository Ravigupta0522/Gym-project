import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BarChart3, ArrowRight, ChevronDown, CheckCircle2 } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'

export default function BMICalculator() {
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [unit, setUnit] = useState('metric')
  const [bmi, setBmi] = useState(null)

  const getCategory = (b) => {
    if (b < 16) return { label: 'Severely Underweight', color: '#0EA5E9', range: '< 16', emoji: '⚠️' }
    if (b < 18.5) return { label: 'Underweight', color: '#38BDF8', range: '16–18.5', emoji: '📉' }
    if (b < 25) return { label: 'Healthy Weight', color: '#10B981', range: '18.5–25', emoji: '✅' }
    if (b < 30) return { label: 'Overweight', color: '#F59E0B', range: '25–30', emoji: '⚡' }
    if (b < 35) return { label: 'Obese (Class I)', color: '#F97316', range: '30–35', emoji: '🔴' }
    return { label: 'Obese (Class II+)', color: '#EF4444', range: '35+', emoji: '🆘' }
  }

  const calculate = () => {
    let h = parseFloat(height), w = parseFloat(weight)
    if (!h || !w) return
    if (unit === 'imperial') { h = h * 2.54; w = w * 0.453592 }
    const result = w / ((h / 100) ** 2)
    setBmi(Math.round(result * 10) / 10)
  }

  const cat = bmi ? getCategory(bmi) : null
  const bmiPct = bmi ? Math.min(Math.max(((bmi - 10) / 30), 0), 1) * 100 : 0

  const tips = {
    'Underweight': ['Aim for a 300–500 calorie surplus daily', 'Focus on compound lifts: squats, deadlifts, bench', 'Eat every 3-4 hours with protein at every meal', 'Get 8+ hours of sleep for muscle repair'],
    'Severely Underweight': ['Consult a doctor before starting any program', 'Increase caloric intake gradually', 'Consider working with our nutritionist'],
    'Healthy Weight': ['Maintain current nutrition and exercise habits', 'Focus on strength and performance goals', 'Consider body recomposition (muscle gain + fat loss)'],
    'Overweight': ['Create a 400–600 calorie daily deficit', 'Combine cardio (3x/week) with strength training', 'Prioritize protein at 1.6–2g per kg of bodyweight', 'Track food with our app'],
    'Obese (Class I)': ['Start with low-impact cardio: swimming, cycling, walking', 'Work with a trainer to build safe movement patterns', 'Focus on nutrition over exercise initially'],
    'Obese (Class II+)': ['Medical clearance recommended before training', 'Start with a free consultation with our fitness doctor', 'We have specialized weight management programs'],
  }

  return (
    <PageWrapper>
      <section className="section-white pt-36 pb-12 relative overflow-hidden">
        <div className="aurora-bg">
          <div className="aurora-blob aurora-blob-emerald animate-aurora absolute" style={{ width: 600, height: 600, top: '-10%', right: '-5%', opacity: 0.3 }} />
          <div className="aurora-blob aurora-blob-sky animate-aurora-slow absolute" style={{ width: 400, height: 400, bottom: '-5%', left: '-5%', opacity: 0.2 }} />
        </div>
        <div className="container-xl relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <div className="pill-emerald mb-5 inline-flex"><span className="dot-emerald" />Health Tool</div>
            <h1 className="display-lg text-gray-900 mb-5">BMI <span className="gradient-text">Calculator</span></h1>
            <p className="body-lg text-gray-500 max-w-lg mx-auto">Know your Body Mass Index and get personalized fitness recommendations in seconds.</p>
          </motion.div>
        </div>
      </section>

      <section className="section-soft section-padding" id="bmi-tool">
        <div className="container-xl">
          <div className="max-w-2xl mx-auto">
            <div className="glass-card p-8 lg:p-10 shadow-premium">
              {/* Unit toggle */}
              <div className="flex justify-center mb-8">
                <div className="glass rounded-2xl p-1 flex gap-1">
                  {['metric', 'imperial'].map(u => (
                    <button key={u} onClick={() => { setUnit(u); setBmi(null) }} id={`unit-${u}`}
                      className={`px-5 py-2 rounded-xl text-sm font-medium capitalize transition-all ${unit === u ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-emerald' : 'text-gray-500 hover:text-gray-900'}`}>
                      {u} {u === 'metric' ? '(cm/kg)' : '(ft/lbs)'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5 mb-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Height ({unit === 'metric' ? 'cm' : 'inches'})
                  </label>
                  <input type="number" value={height} onChange={e => setHeight(e.target.value)} className="input-premium" placeholder={unit === 'metric' ? 'e.g. 175' : 'e.g. 69'} id="bmi-height" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Weight ({unit === 'metric' ? 'kg' : 'lbs'})
                  </label>
                  <input type="number" value={weight} onChange={e => setWeight(e.target.value)} className="input-premium" placeholder={unit === 'metric' ? 'e.g. 75' : 'e.g. 165'} id="bmi-weight" />
                </div>
              </div>

              <button onClick={calculate} className="btn-primary w-full py-4 text-sm mb-8" id="calculate-bmi">
                <BarChart3 size={16} /> Calculate My BMI
              </button>

              {/* BMI scale legend */}
              <div className="mb-2 flex justify-between text-[10px] text-gray-400 px-1">
                <span>16 (Severe)</span><span>18.5 (Under)</span><span>25 (Normal)</span><span>30 (Over)</span><span>35+ (Obese)</span>
              </div>
              <div className="h-4 rounded-full overflow-hidden relative" style={{ background: 'linear-gradient(90deg, #0EA5E9 0%, #38BDF8 18%, #10B981 37%, #F59E0B 65%, #F97316 85%, #EF4444 100%)' }}>
                {bmi && (
                  <motion.div initial={{ left: 0 }} animate={{ left: `calc(${bmiPct}% - 8px)` }}
                    className="absolute top-0.5 w-3 h-3 rounded-full bg-white border-2 shadow-lg"
                    style={{ borderColor: cat?.color }} />
                )}
              </div>

              <AnimatePresence>
                {bmi && cat && (
                  <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="mt-8 space-y-5">
                    <div className="text-center">
                      <div className="text-5xl mb-3">{cat.emoji}</div>
                      <div className="font-heading text-6xl font-extrabold mb-1" style={{ color: cat.color }}>{bmi}</div>
                      <div className="text-sm font-bold" style={{ color: cat.color }}>{cat.label}</div>
                      <div className="text-xs text-gray-400 mt-1">BMI Range: {cat.range}</div>
                    </div>

                    <div className="glass-emerald rounded-2xl p-5">
                      <div className="font-heading text-sm font-bold text-gray-900 mb-3">Personalized Recommendations</div>
                      <ul className="space-y-2">
                        {(tips[cat.label] || tips['Healthy Weight']).map(t => (
                          <li key={t} className="flex items-start gap-2 text-sm text-gray-600">
                            <CheckCircle2 size={14} className="text-emerald-500 flex-shrink-0 mt-0.5" />{t}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="text-center">
                      <a href="/membership" className="btn-primary text-sm py-3 px-6 inline-flex">
                        Get a Personalized Plan <ArrowRight size={14} />
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Info cards */}
            <div className="grid sm:grid-cols-3 gap-4 mt-6">
              {[
                { color: '#38BDF8', label: 'Underweight', range: '< 18.5' },
                { color: '#10B981', label: 'Healthy', range: '18.5–24.9' },
                { color: '#F59E0B', label: 'Overweight', range: '25–29.9' },
              ].map(({ color, label, range }) => (
                <div key={label} className="glass-card p-4 text-center">
                  <div className="w-3 h-3 rounded-full mx-auto mb-2" style={{ background: color }} />
                  <div className="font-heading text-sm font-bold text-gray-900">{label}</div>
                  <div className="text-xs text-gray-500">BMI {range}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}
