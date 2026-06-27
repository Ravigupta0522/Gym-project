import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import toast from 'react-hot-toast'
import PageWrapper from '../components/PageWrapper'
import { contactAPI } from '../services/api'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await contactAPI.submit(form)
      setSent(true)
      toast.success('Message sent! We\'ll respond within 2 hours. 💬')
      setForm({ name: '', email: '', phone: '', subject: '', message: '' })
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to send. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <PageWrapper>
      <section className="section-white pt-36 pb-12 relative overflow-hidden">
        <div className="aurora-bg">
          <div className="aurora-blob aurora-blob-emerald animate-aurora absolute" style={{ width: 600, height: 600, top: '-10%', right: '-5%', opacity: 0.3 }} />
          <div className="aurora-blob aurora-blob-sky animate-aurora-slow absolute" style={{ width: 400, height: 400, bottom: '5%', left: '-5%', opacity: 0.2 }} />
        </div>
        <div className="container-xl relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <div className="pill-emerald mb-5"><span className="dot-emerald" />Get in Touch</div>
            <h1 className="display-lg text-gray-900 mb-5">Start Your <span className="gradient-text">Journey Today</span></h1>
            <p className="body-lg text-gray-500 max-w-xl">Our team responds within 2 hours on weekdays. We'll match you with the perfect trainer and plan.</p>
          </motion.div>
        </div>
      </section>

      <section className="section-soft section-padding" id="contact-main">
        <div className="container-xl">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="glass-card p-8 lg:p-10 shadow-premium">
              {sent ? (
                <div className="text-center py-16">
                  <div className="text-7xl mb-5">🎉</div>
                  <h2 className="font-heading text-2xl font-bold gradient-text-emerald mb-3">Message Received!</h2>
                  <p className="text-gray-500 text-sm mb-6">Our team will reach out within 2 hours to schedule your free consultation.</p>
                  <button onClick={() => setSent(false)} className="btn-outline-emerald text-sm">Send Another Message</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" id="contact-form">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5">Full Name *</label>
                      <input value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} className="input-premium" placeholder="Your full name" required id="contact-name" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5">Phone</label>
                      <input value={form.phone} onChange={e => setForm(f => ({...f, phone: e.target.value}))} className="input-premium" placeholder="+91 XXXXX XXXXX" id="contact-phone" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">Email *</label>
                    <input type="email" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} className="input-premium" placeholder="your@email.com" required id="contact-email" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">I'm interested in…</label>
                    <select value={form.subject} onChange={e => setForm(f => ({...f, subject: e.target.value}))} className="input-premium" id="contact-subject">
                      <option value="">Select a topic</option>
                      <option value="membership">Membership Plans</option>
                      <option value="trainer">Personal Training</option>
                      <option value="classes">Group Classes</option>
                      <option value="nutrition">Nutrition Consultation</option>
                      <option value="trial">Free Trial</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">Message</label>
                    <textarea value={form.message} onChange={e => setForm(f => ({...f, message: e.target.value}))} className="input-premium resize-none h-28" placeholder="Tell us your goals, current fitness level, and any questions..." id="contact-message" />
                  </div>
                  <button type="submit" disabled={loading} className="btn-primary w-full py-4 text-sm" id="contact-submit">
                    {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><Send size={15} />Send Message</>}
                  </button>
                  <a href="https://wa.me/919876543210?text=Hi! I'm interested in joining FitElite Pro."
                    target="_blank" rel="noreferrer" id="whatsapp-btn"
                    className="flex items-center justify-center gap-2 w-full py-4 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold rounded-full transition-all shadow-[0_4px_20px_rgba(34,197,94,0.3)] hover:shadow-[0_8px_30px_rgba(34,197,94,0.4)]">
                    <FaWhatsapp size={18} /> Chat on WhatsApp — Instant Reply
                  </a>
                </form>
              )}
            </div>

            {/* Contact info */}
            <div className="space-y-4">
              {[
                { icon: Phone, label: 'Phone', value: '+91 98765 43210', sub: 'Mon–Sat, 6AM–10PM', bg: 'bg-emerald-50', iconColor: 'text-emerald-600' },
                { icon: Mail, label: 'Email', value: 'hello@fitelitepro.in', sub: 'We reply within 2 hours', bg: 'bg-sky-50', iconColor: 'text-sky-600' },
                { icon: MapPin, label: 'Address', value: 'FitElite Pro, 402 Linking Road, Bandra West, Mumbai 400050', sub: 'Next to Lilavati Hospital', bg: 'bg-teal-50', iconColor: 'text-teal-600' },
              ].map(({ icon: Icon, label, value, sub, bg, iconColor }) => (
                <div key={label} className="glass-card p-5 flex items-start gap-4">
                  <div className={`w-12 h-12 ${bg} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                    <Icon size={20} className={iconColor} />
                  </div>
                  <div>
                    <div className="font-heading text-sm font-bold text-gray-900">{label}</div>
                    <div className="text-sm text-gray-700 mt-0.5">{value}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{sub}</div>
                  </div>
                </div>
              ))}

              <div className="glass-card p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Clock size={16} className="text-emerald-600" />
                  <div className="font-heading text-sm font-bold text-gray-900">Opening Hours</div>
                </div>
                <div className="space-y-2.5">
                  {[
                    ['Monday – Friday', '5:30 AM – 11:00 PM'],
                    ['Saturday', '6:00 AM – 10:00 PM'],
                    ['Sunday & Holidays', '7:00 AM – 9:00 PM'],
                  ].map(([day, time]) => (
                    <div key={day} className="flex justify-between text-sm border-b border-gray-50 pb-2 last:border-0">
                      <span className="text-gray-500">{day}</span>
                      <span className="font-semibold text-gray-900">{time}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-1.5 py-2 px-3 glass-emerald rounded-xl">
                  <div className="dot-emerald animate-pulse" />
                  <span className="text-xs text-emerald-700 font-semibold">Currently Open — Walk-ins welcome!</span>
                </div>
              </div>

              {/* Map placeholder */}
              <div className="glass-card overflow-hidden h-48">
                <div className="h-full bg-gradient-to-br from-emerald-50 to-teal-50 flex flex-col items-center justify-center gap-3">
                  <div className="text-5xl">📍</div>
                  <div className="font-heading text-sm font-bold text-gray-700">Bandra West, Mumbai</div>
                  <a href="https://maps.google.com" target="_blank" rel="noreferrer"
                    className="text-xs text-emerald-600 font-semibold hover:underline">Open in Google Maps →</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}
