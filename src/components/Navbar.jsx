import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import { Menu, X, ChevronDown, Zap, User, LogIn, Dumbbell, Sun, Moon } from 'lucide-react'
import { logout } from '../store/authSlice'
import { toggleTheme } from '../store/themeSlice'
import toast from 'react-hot-toast'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  {
    label: 'Programs', path: '/workout-programs',
    dropdown: [
      { label: '🏋️ Workout Programs', path: '/workout-programs' },
      { label: '🥗 Diet Plans', path: '/diet-plans' },
      { label: '📊 BMI Calculator', path: '/bmi-calculator' },
    ]
  },
  {
    label: 'Classes', path: '/classes',
    dropdown: [
      { label: '🧘 Yoga & Wellness', path: '/classes' },
      { label: '🔥 CrossFit & HIIT', path: '/classes' },
      { label: '💃 Zumba & Dance', path: '/classes' },
    ]
  },
  { label: 'Trainers', path: '/trainers' },
  { label: 'Membership', path: '/membership' },
  {
    label: 'More', path: '/success-stories',
    dropdown: [
      { label: '🏆 Success Stories', path: '/success-stories' },
      { label: '🖼️ Gallery', path: '/gallery' },
      { label: '📝 Blog', path: '/blog' },
    ]
  },
  { label: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const dispatch = useDispatch()
  const isAuthenticated = useSelector(s => s.auth?.isAuthenticated)
  const authUser = useSelector(s => s.auth?.user)
  const isDark = useSelector(s => s.theme?.isDark)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setOpenDropdown(null)
  }, [location.pathname])

  const handleLogout = () => {
    dispatch(logout())
    toast.success('Logged out. See you soon! 💪')
  }

  const handleThemeToggle = () => {
    dispatch(toggleTheme())
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-[900] transition-all duration-500 ${
          scrolled
            ? isDark
              ? 'bg-[rgba(15,23,42,0.95)] shadow-[0_4px_30px_rgba(0,0,0,0.3)] border-b border-white/10 backdrop-blur-xl'
              : 'glass-strong shadow-[0_4px_30px_rgba(0,0,0,0.06)] border-b border-white/80'
            : 'bg-transparent'
        }`}
      >
        <div className="container-xl">
          <div className="flex items-center justify-between h-16 lg:h-20">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-emerald group-hover:shadow-emerald-lg transition-shadow">
                <Dumbbell size={18} className="text-white" strokeWidth={2.5} />
              </div>
              <div className="flex items-baseline gap-0.5">
                <span className={`font-heading text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>FitElite</span>
                <span className="font-heading text-xl font-bold gradient-text-emerald"> Pro</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div
                  key={link.path + link.label}
                  className="relative"
                  onMouseEnter={() => link.dropdown && setOpenDropdown(link.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    to={link.path}
                    className={`flex items-center gap-1 px-3.5 py-2 text-sm font-body font-medium rounded-xl transition-all duration-200 ${
                      location.pathname === link.path
                        ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30'
                        : isDark
                          ? 'text-slate-300 hover:text-white hover:bg-white/10'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    {link.label}
                    {link.dropdown && <ChevronDown size={13} className={`transition-transform ${openDropdown === link.label ? 'rotate-180' : ''}`} />}
                  </Link>

                  <AnimatePresence>
                    {link.dropdown && openDropdown === link.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.97 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 mt-2 w-56 glass-strong rounded-2xl overflow-hidden shadow-premium border border-white/90 py-1.5"
                      >
                        {link.dropdown.map((item) => (
                          <Link
                            key={item.path + item.label}
                            to={item.path}
                            className="flex items-center gap-2 px-4 py-2.5 text-sm font-body text-gray-600 hover:text-emerald-600 hover:bg-emerald-50/60 transition-all"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2">

              {/* ☀️🌙 Theme Toggle Button */}
              <motion.button
                id="theme-toggle-btn"
                onClick={handleThemeToggle}
                whileTap={{ scale: 0.9 }}
                className={`relative flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-300 ${
                  isDark
                    ? 'bg-slate-700/70 hover:bg-slate-600/80 border border-slate-600/50'
                    : 'bg-amber-50 hover:bg-amber-100 border border-amber-200/60'
                }`}
                title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                <AnimatePresence mode="wait">
                  {isDark ? (
                    <motion.div
                      key="sun"
                      initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                      transition={{ duration: 0.25 }}
                    >
                      <Sun size={17} className="text-amber-400" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="moon"
                      initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
                      transition={{ duration: 0.25 }}
                    >
                      <Moon size={17} className="text-slate-600" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>

              {isAuthenticated ? (
                <>
                  <Link
                    to="/dashboard"
                    className="hidden md:flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-emerald-600 bg-emerald-50 rounded-xl hover:bg-emerald-100 transition-all"
                    id="nav-dashboard-btn"
                  >
                    <User size={14} /> {authUser?.name?.split(' ')[0] || 'Dashboard'}
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="hidden md:flex text-sm text-gray-500 hover:text-red-500 transition-colors px-2 py-2"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="hidden md:flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                  id="nav-login-btn"
                >
                  <LogIn size={14} /> Sign In
                </Link>
              )}

              <Link
                to="/membership"
                className="btn-primary text-sm py-2.5 px-5 hidden md:flex"
                id="nav-join-btn"
              >
                <Zap size={14} /> Join Now
              </Link>

              {/* Mobile toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 rounded-xl text-gray-600 hover:bg-gray-100 transition-colors"
                id="mobile-menu-btn"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[850] lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
              className="fixed top-0 right-0 bottom-0 w-72 z-[860] glass-strong border-l border-white/80 flex flex-col lg:hidden shadow-premium-lg"
            >
              <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-white/10">
                <span className="font-heading font-bold gradient-text-emerald">FitElite Pro</span>
                <button onClick={() => setMobileOpen(false)} className="p-1.5 text-gray-400 hover:text-gray-700 dark:hover:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                  <X size={20} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto py-3">
                {navLinks.map((link) => (
                  <div key={link.path + link.label}>
                    <Link
                      to={link.path}
                      className={`block px-5 py-3 font-body font-medium text-sm transition-all ${
                        location.pathname === link.path
                          ? 'text-emerald-600 bg-emerald-50'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      {link.label}
                    </Link>
                    {link.dropdown && link.dropdown.map(item => (
                      <Link key={item.label} to={item.path}
                        className="block px-8 py-2 text-sm text-gray-500 hover:text-emerald-600 hover:bg-emerald-50/50 transition-all"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
              <div className="p-5 border-t border-gray-100 dark:border-white/10 space-y-2">
                {/* Mobile Theme Toggle */}
                <button
                  onClick={handleThemeToggle}
                  className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isDark
                      ? 'bg-slate-700/80 text-amber-400 border border-slate-600/50'
                      : 'bg-amber-50 text-slate-700 border border-amber-200'
                  }`}
                >
                  {isDark ? <Sun size={15} /> : <Moon size={15} />}
                  {isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                </button>
                {isAuthenticated ? (
                  <Link to="/dashboard" className="btn-primary w-full text-center text-sm py-3">
                    My Dashboard
                  </Link>
                ) : (
                  <>
                    <Link to="/login" className="block text-center py-2.5 text-sm text-gray-600 hover:text-emerald-600 transition-colors">
                      Sign In
                    </Link>
                    <Link to="/membership" className="btn-primary w-full text-center text-sm py-3 block">
                      <Zap size={14} className="inline mr-1" /> Join Now — Free Trial
                    </Link>
                  </>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
