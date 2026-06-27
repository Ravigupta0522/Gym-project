import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, EyeOff, ShieldCheck, ArrowRight, Mail, Lock } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { loginAdmin, logout } from '../../store/authSlice'
import toast from 'react-hot-toast'

export default function AdminLogin() {
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ email: '', password: '' })
  
  const dispatch = useDispatch()
  const navigate = useNavigate()
  
  const { isAuthenticated, user } = useSelector(s => s.auth)

  // Redirect if already logged in as admin
  useEffect(() => {
    if (isAuthenticated && user?.role === 'admin') {
      navigate('/admin')
    }
  }, [isAuthenticated, user, navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.email || !form.password) {
      toast.error('Please enter both email and password.')
      return
    }

    setLoading(true)
    try {
      const resultAction = await dispatch(loginAdmin({ email: form.email, password: form.password }))
      
      if (loginAdmin.fulfilled.match(resultAction)) {
        const loggedUser = resultAction.payload
        if (loggedUser.role === 'admin') {
          toast.success('Welcome back, Admin!')
          navigate('/admin')
        } else {
          // Logged in user is NOT an admin
          toast.error('Access Denied: Admin role required.')
          dispatch(logout()) // Logout to clear the non-admin session
        }
      }
    } catch (error) {
      toast.error('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4 bg-slate-950">
      {/* Dynamic Aurora Gradient Mesh */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[30%] -right-[20%] w-[800px] h-[800px] rounded-full bg-emerald-500/10 blur-[150px] animate-aurora" />
        <div className="absolute -bottom-[20%] -left-[10%] w-[600px] h-[600px] rounded-full bg-teal-500/10 blur-[130px] animate-aurora-slow" />
      </div>

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
        style={{
          backgroundImage: 'linear-gradient(to right, rgba(16, 185, 129, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(16, 185, 129, 0.1) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} 
      />

      <div className="relative z-10 w-full max-w-md">
        {/* Logo/Branding */}
        <div className="flex flex-col items-center mb-8">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-emerald mb-4 border border-emerald-400/20"
          >
            <ShieldCheck size={32} className="text-white" strokeWidth={2} />
          </motion.div>
          
          <motion.div
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-center"
          >
            <h1 className="font-heading text-2xl font-bold tracking-tight text-white">
              FitPro <span className="gradient-text-emerald">Admin Control</span>
            </h1>
            <p className="text-sm text-slate-400 mt-1">Please sign in to access the administrator panel</p>
          </motion.div>
        </div>

        {/* Login Box */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 shadow-2xl"
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email field */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Admin Email Address
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                  <Mail size={18} />
                </span>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="w-full bg-slate-950/60 border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 text-white rounded-xl py-3.5 pl-11 pr-4 text-sm outline-none transition-all placeholder:text-slate-600"
                  placeholder="admin@gym.com"
                  required
                />
              </div>
            </div>

            {/* Password field */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                  Password
                </label>
              </div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                  <Lock size={18} />
                </span>
                <input
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  className="w-full bg-slate-950/60 border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 text-white rounded-xl py-3.5 pl-11 pr-12 text-sm outline-none transition-all placeholder:text-slate-600"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full relative group overflow-hidden bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-semibold py-3.5 px-4 rounded-xl text-sm transition-all duration-300 shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Sign In to Panel <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Helper credentials */}
          <div className="mt-6 border-t border-slate-800/60 pt-5">
            <div className="bg-emerald-950/20 border border-emerald-500/20 rounded-xl p-3.5 text-center">
              <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block mb-1">🔑 Demo Admin Credentials</span>
              <span className="text-xs text-slate-400 font-mono block">
                Email: <strong className="text-slate-200">admin@gym.com</strong>
              </span>
              <span className="text-xs text-slate-400 font-mono block">
                Password: <strong className="text-slate-200">password123</strong>
              </span>
            </div>
          </div>
        </motion.div>

        {/* Back to main website link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-6"
        >
          <Link 
            to="/" 
            className="text-xs text-slate-500 hover:text-emerald-400 transition-colors inline-flex items-center gap-1.5 font-medium"
          >
            ← Back to Main Website
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
