import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Dumbbell, Mail, Phone, MapPin, ArrowRight, CheckCircle, Loader2 } from 'lucide-react'
import { FaInstagram, FaYoutube, FaTwitter, FaFacebook } from 'react-icons/fa'
import { useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import { subscribeAPI } from '../services/api'

const footerLinks = {
  Programs: [
    { label: 'Workout Programs', path: '/workout-programs' },
    { label: 'Diet Plans', path: '/diet-plans' },
    { label: 'BMI Calculator', path: '/bmi-calculator' },
    { label: 'Classes', path: '/classes' },
  ],
  Company: [
    { label: 'About Us', path: '/about' },
    { label: 'Our Trainers', path: '/trainers' },
    { label: 'Success Stories', path: '/success-stories' },
    { label: 'Blog', path: '/blog' },
  ],
  Membership: [
    { label: 'Join Now', path: '/membership' },
    { label: 'Free Trial', path: '/membership' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Contact', path: '/contact' },
  ],
}

const socialLinks = [
  { icon: FaInstagram, href: '#', label: 'Instagram', color: '#E1306C' },
  { icon: FaYoutube, href: '#', label: 'YouTube', color: '#FF0000' },
  { icon: FaTwitter, href: '#', label: 'Twitter', color: '#1DA1F2' },
  { icon: FaFacebook, href: '#', label: 'Facebook', color: '#1877F2' },
]

export default function Footer() {
  const isDark = useSelector(s => s.theme?.isDark)
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  const handleSubscribe = async () => {
    if (!email || !email.includes('@')) {
      toast.error('Please enter a valid email address')
      return
    }
    setStatus('loading')
    try {
      await subscribeAPI.subscribe(email)
      setStatus('success')
      toast.success('🎉 Subscribed! Check your email for confirmation.')
      setEmail('')
      setTimeout(() => setStatus('idle'), 4000)
    } catch (err) {
      setStatus('error')
      toast.error('Subscription failed. Please try again.')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubscribe()
  }

  return (
    <footer className={`border-t transition-colors duration-300 ${
      isDark ? 'bg-[#0F172A] border-white/10' : 'bg-gray-50 border-gray-100'
    }`}>

      {/* Top section */}
      <div className="container-xl py-16">
        <div className="grid lg:grid-cols-5 gap-12">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                <Dumbbell size={18} className="text-white" strokeWidth={2.5} />
              </div>
              <span className="font-heading text-xl font-bold">
                <span className={isDark ? 'text-white' : 'text-gray-900'}>FitElite</span>
                <span className="gradient-text-emerald"> Pro</span>
              </span>
            </Link>
            <p className={`text-sm leading-relaxed mb-6 max-w-xs ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>
              India's most premium fitness destination. Transforming bodies, building champions, and creating extraordinary human beings since 2012.
            </p>

            {/* Contact */}
            <div className="space-y-3">
              {[
                { icon: Phone, text: '+91 98765 43210' },
                { icon: Mail, text: 'hello@fitelitepro.in' },
                { icon: MapPin, text: 'Bandra West, Mumbai 400050' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className={`flex items-center gap-3 text-sm ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${isDark ? 'bg-emerald-900/40' : 'bg-emerald-50'}`}>
                    <Icon size={13} className="text-emerald-600" />
                  </div>
                  {text}
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="flex gap-2 mt-6">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:-translate-y-0.5 ${
                    isDark
                      ? 'bg-white/10 border border-white/10 text-slate-400 hover:bg-white/20'
                      : 'bg-white border border-gray-200 text-gray-400 hover:border-gray-300 hover:shadow-card'
                  }`}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className={`font-heading text-sm font-bold mb-4 uppercase tracking-wider ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map(({ label, path }) => (
                  <li key={label}>
                    <Link to={path} className={`text-sm transition-colors flex items-center gap-1 group ${isDark ? 'text-slate-400 hover:text-emerald-400' : 'text-gray-500 hover:text-emerald-600'}`}>
                      <ArrowRight size={11} className="opacity-0 -ml-3 group-hover:opacity-100 group-hover:ml-0 transition-all text-emerald-500" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter Subscribe Box */}
      <div className={`border-t ${isDark ? 'border-white/10' : 'border-gray-100'}`}>
        <div className="container-xl py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className={`font-heading text-base font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                📬 Get fitness tips in your inbox
              </div>
              <div className={`text-sm mt-0.5 ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>
                Weekly workout guides and nutrition advice
              </div>
            </div>

            {/* Input + Button */}
            <div className="flex gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="your@email.com"
                  disabled={status === 'loading' || status === 'success'}
                  className={`w-full py-2.5 text-sm rounded-xl px-4 outline-none border transition-all duration-200 ${
                    isDark
                      ? 'bg-slate-800 border-white/10 text-white placeholder-slate-500 focus:border-emerald-500 focus:bg-slate-700'
                      : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:border-emerald-400'
                  } ${status === 'success' ? 'border-emerald-500' : ''}`}
                  id="newsletter-email-input"
                />
              </div>

              <motion.button
                id="newsletter-subscribe-btn"
                onClick={handleSubscribe}
                whileTap={{ scale: 0.95 }}
                disabled={status === 'loading' || status === 'success'}
                className={`btn-primary text-sm py-2.5 px-5 whitespace-nowrap flex items-center gap-2 min-w-[110px] justify-center transition-all ${
                  status === 'success' ? 'bg-emerald-600 cursor-default' : ''
                }`}
              >
                <AnimatePresence mode="wait">
                  {status === 'loading' && (
                    <motion.span key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      className="flex items-center gap-2">
                      <Loader2 size={14} className="animate-spin" /> Sending...
                    </motion.span>
                  )}
                  {status === 'success' && (
                    <motion.span key="success" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                      className="flex items-center gap-2">
                      <CheckCircle size={14} /> Done! ✓
                    </motion.span>
                  )}
                  {(status === 'idle' || status === 'error') && (
                    <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      Subscribe
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className={`border-t ${isDark ? 'border-white/10' : 'border-gray-100'}`}>
        <div className="container-xl py-5">
          <div className={`flex flex-col sm:flex-row items-center justify-between gap-3 text-xs ${isDark ? 'text-slate-500' : 'text-gray-400'}`}>
            <div>© 2025 FitElite Pro. All rights reserved. Built with 💚 in Mumbai.</div>
            <div className="flex gap-4">
              <button className={`transition-colors ${isDark ? 'hover:text-emerald-400' : 'hover:text-emerald-600'}`}>Privacy Policy</button>
              <button className={`transition-colors ${isDark ? 'hover:text-emerald-400' : 'hover:text-emerald-600'}`}>Terms of Service</button>
              <button className={`transition-colors ${isDark ? 'hover:text-emerald-400' : 'hover:text-emerald-600'}`}>Refund Policy</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
