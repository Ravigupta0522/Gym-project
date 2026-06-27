import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { CheckCircle2, Zap, ArrowRight, Star } from 'lucide-react'
import { useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import PageWrapper from '../components/PageWrapper'

const periods = [
  { key: 'monthly', label: 'Monthly', multiplier: 1 },
  { key: 'quarterly', label: 'Quarterly (3mo)', multiplier: 2.7, save: '10%' },
  { key: 'halfyearly', label: '6 Months', multiplier: 4.8, save: '20%' },
  { key: 'yearly', label: 'Annual', multiplier: 7.4, save: '38%' },
]

const plans = [
  {
    name: 'Warrior', tag: '', monthly: 1999,
    gradient: 'from-slate-400 to-slate-500', popular: false,
    features: [
      'Full Gym Access (5AM–11PM)', 'Locker + Towel Service', 'Free WiFi', '2 Group Classes/Week',
      'Initial Fitness Assessment', '24/7 WhatsApp Support', 'FitElite Mobile App (Basic)',
    ],
    extras: []
  },
  {
    name: 'Champion', tag: 'Most Popular', monthly: 3499,
    gradient: 'from-emerald-500 to-teal-500', popular: true,
    features: [
      'Everything in Warrior', '4 PT Sessions/Month', 'Unlimited Group Classes',
      'Monthly Diet Consultation', 'Monthly Body Composition Analysis', 'FitElite App Premium',
      'Steam Room & Sauna Access', 'Guest Pass (2/month)',
    ],
    extras: ['Recovery Suite Access', 'Priority Class Booking']
  },
  {
    name: 'Elite', tag: 'Best Value', monthly: 5999,
    gradient: 'from-sky-500 to-blue-600', popular: false,
    features: [
      'Everything in Champion', 'Unlimited PT Sessions', 'Custom Weekly Meal Plans',
      'Weekly Body Composition Scans', 'Personal Nutritionist Access', 'Physiotherapy Sessions (2/mo)',
      'Unlimited Guest Passes', 'Exclusive Elite Lounge Access',
    ],
    extras: ['Airport Pickup for Members', 'Online Coaching Portal']
  },
]

const comparison = [
  { feature: 'Gym Access Hours', warrior: '5AM–11PM', champion: '24/7', elite: '24/7' },
  { feature: 'PT Sessions/Month', warrior: '0', champion: '4', elite: 'Unlimited' },
  { feature: 'Group Classes', warrior: '2/week', champion: 'Unlimited', elite: 'Unlimited' },
  { feature: 'Diet Consultation', warrior: '❌', champion: '✅ Monthly', elite: '✅ Weekly' },
  { feature: 'Body Analysis', warrior: '❌', champion: '✅ Monthly', elite: '✅ Weekly' },
  { feature: 'Recovery Suite', warrior: '❌', champion: '✅', elite: '✅' },
  { feature: 'Personal Nutritionist', warrior: '❌', champion: '❌', elite: '✅' },
  { feature: 'Guest Passes', warrior: '❌', champion: '2/month', elite: 'Unlimited' },
]

export default function Membership() {
  const [period, setPeriod] = useState('monthly')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const isDark = useSelector(s => s.theme?.isDark)

  const getPeriodData = () => periods.find(p => p.key === period)
  const getPrice = (monthly) => Math.round(monthly * (periods.find(p => p.key === period)?.multiplier || 1))

  return (
    <PageWrapper>
      {/* Hero */}
      <section className="section-white pt-36 pb-16 relative overflow-hidden" id="membership-hero">
        <div className="aurora-bg">
          <div className="aurora-blob aurora-blob-emerald animate-aurora absolute" style={{ width: 600, height: 600, top: '-15%', right: '-8%', opacity: isDark ? 0.15 : 0.3 }} />
          <div className="aurora-blob aurora-blob-sky animate-aurora-slow absolute" style={{ width: 400, height: 400, bottom: '-5%', left: '-5%', opacity: isDark ? 0.1 : 0.2 }} />
        </div>
        <div className="container-xl relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="pill-emerald mb-5 inline-flex"><span className="dot-emerald" />Membership Plans</div>
            <h1 className={`display-lg mb-5 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Choose Your <span className="gradient-text">Battle Plan</span>
            </h1>
            <p className={`body-lg max-w-xl mx-auto mb-10 ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>
              Start with a 7-day free trial. No credit card required. Cancel anytime. Join 15,000+ members transforming their lives.
            </p>

            {/* Period toggle */}
            <div className="inline-flex glass-card rounded-2xl p-1.5 gap-1 shadow-card">
              {periods.map(({ key, label, save }) => (
                <button key={key} onClick={() => setPeriod(key)} id={`period-${key}`}
                  className={`relative px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    period === key
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-emerald'
                      : isDark
                        ? 'text-slate-400 hover:text-white hover:bg-white/10'
                        : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  {label}
                  {save && <span className={`absolute -top-2.5 -right-1 text-[10px] px-1.5 py-0.5 rounded-full font-bold ${isDark ? 'bg-emerald-900/60 text-emerald-400' : 'bg-emerald-100 text-emerald-700'}`}>-{save}</span>}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Plans */}
      <section className="section-soft pt-10 pb-20" id="plans">
        <div className="container-xl">
          <div className="grid md:grid-cols-3 gap-6 pt-6">
            {plans.map(({ name, tag, monthly, gradient, popular, features, extras }, i) => (
              <motion.div key={name}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: i * 0.12 }}
                className={`relative p-8 flex flex-col rounded-2xl ${
                  popular ? 'ring-2 ring-emerald-500/40 shadow-emerald' : ''
                }`}
                style={{
                  ...(popular ? { transform: 'scale(1.02)' } : {}),
                  background: isDark
                    ? popular ? 'linear-gradient(135deg, rgba(16,185,129,0.12), rgba(20,184,166,0.08))' : 'rgba(30,41,59,0.9)'
                    : popular ? 'linear-gradient(135deg, rgba(16,185,129,0.04), rgba(20,184,166,0.02))' : '#fff',
                  border: isDark
                    ? popular ? '1px solid rgba(16,185,129,0.35)' : '1px solid rgba(255,255,255,0.08)'
                    : popular ? '1px solid rgba(16,185,129,0.25)' : '1px solid rgba(0,0,0,0.06)',
                  boxShadow: isDark
                    ? popular ? '0 0 40px rgba(16,185,129,0.2), 0 20px 60px rgba(0,0,0,0.5)' : '0 8px 32px rgba(0,0,0,0.4)'
                    : popular ? '0 20px 60px rgba(16,185,129,0.15)' : '0 4px 20px rgba(0,0,0,0.06)',
                  backdropFilter: 'blur(20px)',
                }}
              >
                {/* Badge — floats above card, visible because of parent pt-6 */}
                {tag && (
                  <div className={`absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-bold px-5 py-1.5 rounded-full text-white shadow-lg bg-gradient-to-r ${gradient}`}>
                    {tag}
                  </div>
                )}
                <div className={`w-14 h-14 rounded-3xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-6 shadow-card`}>
                  <span className="text-white font-heading font-extrabold text-2xl">{name[0]}</span>
                </div>
                <h2 className={`font-heading text-2xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>{name}</h2>
                <div className="mb-6">
                  <AnimatePresence mode="wait">
                    <motion.div key={period} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
                      <span className="font-heading text-4xl font-extrabold gradient-text-emerald">₹{getPrice(monthly).toLocaleString()}</span>
                      <span className={`text-sm ml-1 ${isDark ? 'text-slate-500' : 'text-gray-400'}`}>/{period === 'monthly' ? 'month' : getPeriodData()?.label.toLowerCase()}</span>
                      {getPeriodData()?.save && (
                        <div className="text-xs text-emerald-600 font-semibold mt-1">🎉 Save {getPeriodData().save} vs monthly</div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
                <ul className="space-y-3 mb-8">
                  {features.map(f => (
                    <li key={f} className={`flex items-start gap-2.5 text-sm ${isDark ? 'text-slate-300' : 'text-gray-600'}`}>
                      <CheckCircle2 size={15} className="text-emerald-500 flex-shrink-0 mt-0.5" />{f}
                    </li>
                  ))}
                  {extras.map(f => (
                    <li key={f} className={`flex items-start gap-2.5 text-sm ${isDark ? 'text-sky-400' : 'text-sky-600'}`}>
                      <Star size={14} className={`flex-shrink-0 mt-0.5 ${isDark ? 'text-sky-400 fill-sky-900' : 'text-sky-500 fill-sky-100'}`} />{f}
                    </li>
                  ))}
                </ul>
                <button onClick={() => toast.success(`${name} plan selected! Redirecting to payment...`)}
                  className={popular ? 'btn-primary w-full text-center py-3.5 text-sm' : 'btn-outline-emerald w-full text-center py-3.5 text-sm'}
                  id={`select-plan-${name.toLowerCase()}`}
                >
                  <Zap size={14} /> Get Started
                </button>
                <p className={`text-xs text-center mt-3 ${isDark ? 'text-slate-500' : 'text-gray-400'}`}>7-day free trial included</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section ref={ref} className="section-white section-padding" id="comparison">
        <div className="container-xl">
          <div className="text-center mb-10">
            <div className="pill-emerald mb-4 inline-flex"><span className="dot-emerald" />Plan Comparison</div>
            <h2 className={`display-md ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Side-by-Side <span className="gradient-text">Comparison</span>
            </h2>
          </div>
          <div style={{ borderRadius: '20px', overflow: 'hidden', background: isDark ? 'rgba(15,23,42,0.8)' : '#fff', border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.06)', boxShadow: isDark ? '0 20px 60px rgba(0,0,0,0.4)' : '0 8px 40px rgba(0,0,0,0.08)', backdropFilter: 'blur(20px)' }}>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className={`border-b ${isDark ? 'border-white/10' : 'border-gray-100'}`}>
                    <th className={`text-left p-5 font-heading text-sm ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>Feature</th>
                    {['Warrior', 'Champion', 'Elite'].map(n => (
                      <th key={n} className="text-center p-5">
                        <div className={`font-heading text-sm font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{n}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparison.map(({ feature, warrior, champion, elite }, i) => (
                    <motion.tr key={feature}
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: i * 0.06 }}
                      className={`border-b transition-colors ${
                        isDark
                          ? 'border-white/5 hover:bg-white/5'
                          : 'border-gray-50 hover:bg-gray-50/50'
                      }`}
                    >
                      <td className={`p-4 text-sm ${isDark ? 'text-slate-300' : 'text-gray-600'}`}>{feature}</td>
                      {[warrior, champion, elite].map((val, vi) => (
                        <td key={vi} className="p-4 text-center text-sm">
                          <span className={
                            vi === 1
                              ? 'text-emerald-500 font-semibold'
                              : isDark ? 'text-slate-400' : 'text-gray-500'
                          }>{val}</span>
                        </td>
                      ))}
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}
