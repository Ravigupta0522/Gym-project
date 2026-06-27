import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, EyeOff, Dumbbell, ArrowRight, CheckCircle2 } from 'lucide-react'
import { useDispatch } from 'react-redux'
import { loginUser, registerUser, checkAuth } from '../store/authSlice'
import toast from 'react-hot-toast'

const DEMO_CREDS = { email: 'user@gym.com', password: 'password123' }

const benefits = [
  'Track workouts & progress daily',
  'Personalized meal plans',
  'Book classes & trainers',
  'Access premium content',
]

export default function Login() {
  const [mode, setMode] = useState('login')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    if (mode === 'login') {
      const resultAction = await dispatch(loginUser({ email: form.email, password: form.password }))
      if (loginUser.fulfilled.match(resultAction)) {
        // Successful login — now fetch full profile (userMembership etc.)
        await dispatch(checkAuth())
        // Check if admin is logged in
        if (resultAction.payload.role === 'admin') {
          navigate('/admin')
        } else {
          navigate('/dashboard')
        }
      }
    } else {
      if (!form.name || !form.email || form.password.length < 6) {
        toast.error('Please fill all fields. Password must be 6+ characters.')
        setLoading(false)
        return
      }
      const resultAction = await dispatch(registerUser({ name: form.name, email: form.email, password: form.password }))
      if (registerUser.fulfilled.match(resultAction)) {
        // After registration, fetch full profile too
        await dispatch(checkAuth())
        navigate('/choose-plan')
      }
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-hero-gradient relative overflow-hidden flex items-center justify-center p-4">
      {/* Aurora */}
      <div className="aurora-bg">
        <div className="aurora-blob aurora-blob-emerald animate-aurora absolute" style={{ width: 700, height: 700, top: '-20%', right: '-10%', opacity: 0.4 }} />
        <div className="aurora-blob aurora-blob-sky animate-aurora-slow absolute" style={{ width: 500, height: 500, bottom: '-10%', left: '-5%', opacity: 0.3 }} />
        <div className="aurora-blob aurora-blob-teal animate-aurora absolute" style={{ width: 400, height: 400, top: '40%', left: '30%', opacity: 0.2 }} />
      </div>

      {/* Grid */}
      <div className="absolute inset-0" style={{
        backgroundImage: 'linear-gradient(rgba(16,185,129,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.04) 1px, transparent 1px)',
        backgroundSize: '48px 48px'
      }} />

      <div className="relative z-10 w-full max-w-4xl grid lg:grid-cols-2 gap-8 items-center">
        {/* Left — branding */}
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="hidden lg:block">
          <Link to="/" className="flex items-center gap-3 mb-10">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-emerald">
              <Dumbbell size={22} className="text-white" strokeWidth={2.5} />
            </div>
            <div className="font-heading text-2xl font-bold">
              <span className="text-gray-900">FitElite</span>
              <span className="gradient-text-emerald"> Pro</span>
            </div>
          </Link>
          <h1 className="display-md text-gray-900 mb-5">
            Join 15,000+ <span className="gradient-text">Champions</span>
          </h1>
          <p className="body-md text-gray-500 mb-8">Get unlimited access to workouts, nutrition plans, class bookings, and personal trainer sessions.</p>
          <ul className="space-y-3">
            {benefits.map(b => (
              <li key={b} className="flex items-center gap-3 text-sm text-gray-600">
                <CheckCircle2 size={17} className="text-emerald-500 flex-shrink-0" />{b}
              </li>
            ))}
          </ul>
          <div className="mt-10 glass-card p-5">
            <div className="flex gap-1 mb-2">{[1,2,3,4,5].map(s => <span key={s} className="text-amber-400">⭐</span>)}</div>
            <p className="text-sm text-gray-600 italic">"FitElite Pro's app makes tracking so easy. Lost 12kg in 4 months!"</p>
            <div className="text-xs text-gray-500 mt-2">— Rahul M., Champion Member</div>
          </div>
        </motion.div>

        {/* Right — form */}
        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
          <div className="glass-strong rounded-4xl p-8 shadow-premium-lg">
            {/* Logo mobile */}
            <div className="flex items-center gap-2 mb-6 lg:hidden">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                <Dumbbell size={16} className="text-white" />
              </div>
              <span className="font-heading text-lg font-bold gradient-text-emerald">FitElite Pro</span>
            </div>

            {/* Toggle */}
            <div className="flex rounded-2xl bg-gray-100 p-1 mb-8">
              {['login', 'signup'].map(m => (
                <button key={m} onClick={() => setMode(m)} id={`auth-mode-${m}`}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-semibold capitalize transition-all ${mode === m ? 'bg-white text-gray-900 shadow-card' : 'text-gray-500'}`}>
                  {m === 'login' ? 'Sign In' : 'Create Account'}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" id="auth-form">
              <AnimatePresence mode="wait">
                {mode === 'signup' && (
                  <motion.div key="name" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">Full Name</label>
                    <input value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} className="input-premium" placeholder="Your full name" id="auth-name" />
                  </motion.div>
                )}
              </AnimatePresence>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">Email</label>
                <input type="email" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} className="input-premium" placeholder="your@email.com" required id="auth-email" />
              </div>
              <div>
                <div className="flex justify-between mb-1.5">
                  <label className="text-sm font-bold text-gray-700">Password</label>
                  {mode === 'login' && <button type="button" className="text-xs text-emerald-600 hover:underline">Forgot password?</button>}
                </div>
                <div className="relative">
                  <input type={showPass ? 'text' : 'password'} value={form.password} onChange={e => setForm(f => ({...f, password: e.target.value}))} className="input-premium pr-12" placeholder="••••••••" required id="auth-password" />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700">
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full py-4 text-sm mt-2" id="auth-submit">
                {loading
                  ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto" />
                  : <>{mode === 'login' ? 'Sign In' : 'Create Account — 7 Days Free'} <ArrowRight size={15} /></>}
              </button>
            </form>

            {/* Demo creds */}
            {mode === 'login' && (
              <div className="mt-5 glass-emerald rounded-2xl p-4 text-center">
                <div className="text-xs text-emerald-700 font-semibold mb-1">🔑 Seeded Demo Credentials</div>
                <div className="text-xs text-gray-600">User: <span className="font-mono font-bold">user@gym.com</span> / <span className="font-mono font-bold">password123</span></div>
                <div className="text-xs text-gray-600">Admin: <span className="font-mono font-bold">admin@gym.com</span> / <span className="font-mono font-bold">password123</span></div>
              </div>
            )}

            <p className="text-xs text-gray-400 text-center mt-5">
              {mode === 'login' ? "Don't have an account? " : "Already a member? "}
              <button onClick={() => setMode(mode === 'login' ? 'signup' : 'login')} className="text-emerald-600 font-semibold hover:underline">
                {mode === 'login' ? 'Sign up free' : 'Sign in'}
              </button>
            </p>

            <p className="text-xs text-gray-400 text-center mt-3">
              By continuing you agree to our{' '}
              <button className="text-emerald-600 hover:underline">Terms</button> &{' '}
              <button className="text-emerald-600 hover:underline">Privacy Policy</button>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
