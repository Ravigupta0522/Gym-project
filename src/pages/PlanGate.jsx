import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, Zap, Crown, Star, Dumbbell, Shield, ArrowRight, LogOut, Loader } from 'lucide-react'
import { checkAuth, logout } from '../store/authSlice'
import { plansAPI, authAPI, paymentsAPI } from '../services/api'
import toast from 'react-hot-toast'

// ── Duration label → months ────────────────────────────────────
function durationToMonths(dur = '') {
  if (!dur) return 1
  const n = parseInt(dur)
  if (dur.toLowerCase().includes('12') || dur.toLowerCase().includes('year')) return 12
  if (dur.toLowerCase().includes('6')) return 6
  if (dur.toLowerCase().includes('3')) return 3
  return 1
}

// ── Plan icon by index ─────────────────────────────────────────
const planIcons = [Dumbbell, Zap, Crown, Star, Shield]

export default function PlanGate() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const user = useSelector(s => s.auth?.user)

  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(true)
  const [purchasing, setPurchasing] = useState(null) // plan._id being purchased
  const [payMethod, setPayMethod] = useState('UPI')

  // Fetch plans from backend
  useEffect(() => {
    const load = async () => {
      try {
        const res = await plansAPI.getAll()
        if (res.data.success) setPlans(res.data.data)
      } catch {
        toast.error('Plans load nahi ho sake. Refresh karein.')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const handleBuyPlan = async (plan) => {
    setPurchasing(plan._id)
    try {
      // 1) Assign membership to user
      const memRes = await authAPI.subscribePlan({ planId: plan._id })
      if (!memRes.data.success) {
        toast.error(memRes.data.message || 'Plan assign nahi ho saka')
        return
      }

      // 2) Log payment record
      await paymentsAPI.create({
        planName: plan.name,
        amount: plan.price,
        paymentMethod: payMethod,
      })

      toast.success(`🎉 ${plan.name} plan successfully liya gaya! Welcome to FitElite!`)

      // 3) Refresh Redux auth state so userMembership loads
      await dispatch(checkAuth())

      // 4) Go to dashboard
      navigate('/dashboard')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Purchase fail ho gayi. Dobara try karein.')
    } finally {
      setPurchasing(null)
    }
  }

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  const PAY_METHODS = ['UPI', 'Card', 'Net Banking', 'Cash']

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0F172A 0%, #064E3B 50%, #0F172A 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '40px 20px',
      fontFamily: "'Inter', sans-serif",
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative blobs */}
      <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: '400px', height: '400px', borderRadius: '50%', background: 'rgba(16,185,129,0.12)', filter: 'blur(80px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '-60px', left: '-60px', width: '300px', height: '300px', borderRadius: '50%', background: 'rgba(99,102,241,0.1)', filter: 'blur(60px)', pointerEvents: 'none' }} />

      {/* Top bar */}
      <div style={{ width: '100%', maxWidth: '1100px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '48px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg,#10B981,#059669)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Dumbbell size={18} color="#fff" />
          </div>
          <span style={{ fontSize: '18px', fontWeight: 800, color: '#fff', letterSpacing: '-0.3px' }}>FitElite Pro</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)' }}>
            Logged in as <strong style={{ color: '#10B981' }}>{user?.name}</strong>
          </span>
          <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '8px', padding: '7px 14px', color: 'rgba(255,255,255,0.7)', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>
            <LogOut size={13} /> Logout
          </button>
        </div>
      </div>

      {/* Hero Text */}
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        style={{ textAlign: 'center', marginBottom: '40px', maxWidth: '620px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: '100px', padding: '6px 16px', marginBottom: '20px' }}>
          <Crown size={14} color="#10B981" />
          <span style={{ fontSize: '12px', fontWeight: 700, color: '#10B981', letterSpacing: '0.5px', textTransform: 'uppercase' }}>One Step Away</span>
        </div>
        <h1 style={{ fontSize: 'clamp(28px,5vw,42px)', fontWeight: 900, color: '#fff', margin: '0 0 14px', lineHeight: 1.15 }}>
          Apna Membership Plan{' '}
          <span style={{ background: 'linear-gradient(90deg,#10B981,#34D399)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Choose Karein
          </span>
        </h1>
        <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, margin: 0 }}>
          Namaskar <strong style={{ color: 'rgba(255,255,255,0.85)' }}>{user?.name?.split(' ')[0]}</strong>! Apna fitness journey shuru karne ke liye pehle ek plan select karein.
          Uske baad aapka poora dashboard unlock ho jayega.
        </p>
      </motion.div>

      {/* Payment Method selector */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '36px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', alignSelf: 'center', marginRight: '4px' }}>Payment Mode:</span>
        {PAY_METHODS.map(m => (
          <button key={m} onClick={() => setPayMethod(m)} style={{
            padding: '6px 16px', borderRadius: '100px', border: '1px solid',
            borderColor: payMethod === m ? '#10B981' : 'rgba(255,255,255,0.15)',
            background: payMethod === m ? 'rgba(16,185,129,0.2)' : 'rgba(255,255,255,0.05)',
            color: payMethod === m ? '#10B981' : 'rgba(255,255,255,0.55)',
            fontSize: '12px', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s'
          }}>{m}</button>
        ))}
      </div>

      {/* Plans Grid */}
      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', color: 'rgba(255,255,255,0.5)', marginTop: '60px' }}>
          <div style={{ width: '40px', height: '40px', border: '3px solid #10B981', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
          <p style={{ fontSize: '14px' }}>Plans load ho rahe hain...</p>
        </div>
      ) : plans.length === 0 ? (
        <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.4)', marginTop: '60px' }}>
          <Dumbbell size={48} style={{ marginBottom: '16px', opacity: 0.4 }} />
          <p>Koi plan available nahi hai. Admin se contact karein.</p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: `repeat(auto-fit, minmax(260px, 1fr))`,
          gap: '20px',
          width: '100%',
          maxWidth: '1100px',
        }}>
          {plans.map((plan, i) => {
            const Icon = planIcons[i % planIcons.length]
            const isPopular = plan.popular
            const isBuying = purchasing === plan._id
            const planColor = plan.color || '#10B981'
            const months = durationToMonths(plan.duration)
            const startDate = new Date()
            const endDate = new Date()
            endDate.setMonth(endDate.getMonth() + months)

            return (
              <motion.div
                key={plan._id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                style={{
                  background: isPopular
                    ? `linear-gradient(145deg, rgba(255,255,255,0.10), rgba(255,255,255,0.04))`
                    : 'rgba(255,255,255,0.05)',
                  border: `1px solid ${isPopular ? planColor : 'rgba(255,255,255,0.10)'}`,
                  borderRadius: '24px',
                  padding: '28px',
                  position: 'relative',
                  backdropFilter: 'blur(12px)',
                  boxShadow: isPopular ? `0 0 40px ${planColor}33` : 'none',
                  transition: 'transform 0.2s',
                  cursor: 'default',
                }}
                whileHover={{ y: -5 }}
              >
                {isPopular && (
                  <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: planColor, color: '#fff', fontSize: '10px', fontWeight: 800, padding: '4px 16px', borderRadius: '100px', letterSpacing: '1px', whiteSpace: 'nowrap', textTransform: 'uppercase' }}>
                    ⭐ Most Popular
                  </div>
                )}

                {/* Icon */}
                <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: `${planColor}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '18px' }}>
                  <Icon size={22} color={planColor} />
                </div>

                {/* Plan name & duration */}
                <div style={{ fontSize: '19px', fontWeight: 800, color: '#fff', marginBottom: '4px' }}>{plan.name}</div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.45)', marginBottom: '16px' }}>{plan.duration}</div>

                {/* Price */}
                <div style={{ marginBottom: '20px' }}>
                  <span style={{ fontSize: '36px', fontWeight: 900, color: '#fff' }}>₹{plan.price?.toLocaleString()}</span>
                  <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', marginLeft: '6px' }}>/ {plan.duration}</span>
                </div>

                {/* Preview dates */}
                <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
                  <div style={{ flex: 1, background: 'rgba(255,255,255,0.06)', borderRadius: '10px', padding: '8px 10px', textAlign: 'center' }}>
                    <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)', marginBottom: '2px' }}>Start</div>
                    <div style={{ fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.75)' }}>{startDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</div>
                  </div>
                  <div style={{ flex: 1, background: 'rgba(255,255,255,0.06)', borderRadius: '10px', padding: '8px 10px', textAlign: 'center' }}>
                    <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)', marginBottom: '2px' }}>Expires</div>
                    <div style={{ fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.75)' }}>{endDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</div>
                  </div>
                </div>

                {/* Features */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
                  {(plan.features || []).map((f, fi) => (
                    <div key={fi} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12.5px', color: 'rgba(255,255,255,0.65)' }}>
                      <div style={{ width: '18px', height: '18px', borderRadius: '50%', background: `${planColor}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Check size={10} color={planColor} strokeWidth={3} />
                      </div>
                      {f}
                    </div>
                  ))}
                </div>

                {/* Buy Button */}
                <button
                  onClick={() => handleBuyPlan(plan)}
                  disabled={!!purchasing}
                  style={{
                    width: '100%', padding: '13px', borderRadius: '12px', border: 'none',
                    background: isPopular ? `linear-gradient(135deg, ${planColor}, #059669)` : `${planColor}22`,
                    color: isPopular ? '#fff' : planColor,
                    fontSize: '14px', fontWeight: 700, cursor: purchasing ? 'not-allowed' : 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                    opacity: (purchasing && !isBuying) ? 0.6 : 1,
                    transition: 'all 0.2s',
                    boxShadow: isPopular ? `0 4px 20px ${planColor}44` : 'none',
                  }}
                >
                  {isBuying
                    ? <><Loader size={16} style={{ animation: 'spin 1s linear infinite' }} /> Processing...</>
                    : <>{isPopular ? <Crown size={16} /> : <ArrowRight size={16} />} Yeh Plan Lena Hai</>
                  }
                </button>
              </motion.div>
            )
          })}
        </div>
      )}

      {/* Trust badges */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
        style={{ display: 'flex', gap: '24px', marginTop: '48px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {[
          { emoji: '🔒', text: 'Secure Payment' },
          { emoji: '↩️', text: '7-Day Refund' },
          { emoji: '💪', text: '500+ Exercises' },
          { emoji: '🏆', text: 'Expert Trainers' },
        ].map(b => (
          <div key={b.text} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'rgba(255,255,255,0.35)' }}>
            <span>{b.emoji}</span> {b.text}
          </div>
        ))}
      </motion.div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
