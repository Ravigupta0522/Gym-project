import { useEffect, useRef, useState, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Zap, TrendingUp, Award, Users, Clock, Star, ChevronRight,
  Play, ArrowRight, CheckCircle2, Dumbbell, Flame, Target,
  Heart, Leaf, Shield, BarChart3, Phone, Mail, MapPin, Send,
  ChevronDown, Download
} from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import HeroScene from '../components/3D/HeroScene'

gsap.registerPlugin(ScrollTrigger)

// ── Aurora Background ──────────────────────────────────────────
function AuroraBackground({ variant = 'default' }) {
  const blobs = {
    default: [
      { cls: 'aurora-blob-emerald', style: { width: 700, height: 700, top: '-20%', right: '-10%' }, anim: 'animate-aurora' },
      { cls: 'aurora-blob-sky', style: { width: 500, height: 500, bottom: '-10%', left: '-5%' }, anim: 'animate-aurora-slow' },
      { cls: 'aurora-blob-teal', style: { width: 400, height: 400, top: '40%', left: '40%' }, anim: 'animate-aurora' },
    ],
    reversed: [
      { cls: 'aurora-blob-sky', style: { width: 600, height: 600, top: '-15%', left: '-10%' }, anim: 'animate-aurora' },
      { cls: 'aurora-blob-emerald', style: { width: 500, height: 500, bottom: '-10%', right: '-5%' }, anim: 'animate-aurora-slow' },
    ],
    subtle: [
      { cls: 'aurora-blob-emerald', style: { width: 500, height: 500, top: '10%', right: '5%' }, anim: 'animate-aurora-slow', opacity: 0.25 },
      { cls: 'aurora-blob-sky', style: { width: 400, height: 400, bottom: '10%', left: '5%' }, anim: 'animate-aurora', opacity: 0.2 },
    ],
  }
  return (
    <div className="aurora-bg">
      {(blobs[variant] || blobs.default).map((b, i) => (
        <div key={i} className={`aurora-blob ${b.cls} ${b.anim} absolute`}
          style={{ width: b.style.width, height: b.style.height, top: b.style.top, right: b.style.right, bottom: b.style.bottom, left: b.style.left, opacity: b.opacity || 0.5 }} />
      ))}
    </div>
  )
}

// ── Section Header ────────────────────────────────────────────
function SectionHeader({ pill, title, highlight, subtitle, centered = true, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}
      className={`${centered ? 'text-center' : ''} ${className}`}>
      {pill && <div className={`pill-emerald mb-4 ${centered ? 'inline-flex' : 'inline-flex'}`}><span className="dot-emerald" />{pill}</div>}
      <h2 className="display-md text-gray-900 mb-4">
        {title}{' '}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {subtitle && <p className={`body-lg text-gray-500 ${centered ? 'max-w-2xl mx-auto' : 'max-w-xl'}`}>{subtitle}</p>}
    </motion.div>
  )
}

// ═══════════════════════════════════════════════════════════════
// 1. HERO SECTION
// ═══════════════════════════════════════════════════════════════
function HeroSection() {
  const stats = [
    { value: '15K+', label: 'Members', icon: Users },
    { value: '85+', label: 'Trainers', icon: Award },
    { value: '10K+', label: 'Success Stories', icon: TrendingUp },
    { value: '12', label: 'Years of Excellence', icon: Clock },
  ]

  useGSAP(() => {
    const tl = gsap.timeline({ delay: 2.6 })
    tl.fromTo('.hero-badge', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 })
    tl.fromTo('.hero-line', { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.18, ease: 'power3.out' }, '-=0.2')
    tl.fromTo('.hero-sub', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.3')
    tl.fromTo('.hero-btn', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 }, '-=0.3')
    tl.fromTo('.hero-stat', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.08 }, '-=0.2')
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-hero-gradient" id="hero">
      <AuroraBackground variant="default" />

      {/* 3D Canvas */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </div>

      {/* Subtle grid */}
      <div className="absolute inset-0 z-[1]" style={{
        backgroundImage: 'linear-gradient(rgba(16,185,129,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.04) 1px, transparent 1px)',
        backgroundSize: '48px 48px'
      }} />

      {/* Content */}
      <div className="relative z-10 container-xl pt-28 pb-16 lg:pt-36 lg:pb-24">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="hero-badge opacity-0 inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8 shadow-card border border-emerald-100">
            <div className="dot-emerald animate-pulse" />
            <span className="text-xs font-body font-semibold text-emerald-700 tracking-wide">India's #1 Premium Fitness Brand</span>
            <div className="w-1.5 h-1.5 rounded-full bg-sky-400" />
          </div>

          {/* Headline */}
          <div className="overflow-hidden mb-2">
            <h1 className="hero-line opacity-0 display-xl text-gray-900">Build Your</h1>
          </div>
          <div className="overflow-hidden mb-2">
            <h1 className="hero-line opacity-0 display-xl gradient-text">Strongest Self</h1>
          </div>

          {/* Sub */}
          <p className="hero-sub opacity-0 body-lg text-gray-500 max-w-xl mb-10 mt-6">
            Transform your body with expert training, personalized nutrition, and world-class fitness programs trusted by 15,000+ members.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 mb-16">
            <Link to="/membership" className="hero-btn opacity-0 btn-primary text-sm py-4 px-8" id="hero-join-btn">
              <Zap size={16} /> Join Now
            </Link>
            <Link to="/membership" className="hero-btn opacity-0 btn-glass text-sm py-4 px-8" id="hero-trial-btn">
              <Play size={14} /> Start Free Trial
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {stats.map(({ value, label, icon: Icon }) => (
              <div key={label} className="hero-stat opacity-0 glass-card p-4 hover:shadow-premium transition-all duration-300 group">
                <Icon size={16} className="text-emerald-500 mb-2" />
                <div className="font-heading text-2xl font-bold gradient-text-emerald">{value}</div>
                <div className="text-xs text-gray-500 mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating achievement badges */}
      <motion.div
        className="absolute right-12 top-1/3 hidden xl:block z-20"
        animate={{ y: [0, -12, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="floating-badge">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
              <Award size={18} className="text-white" />
            </div>
            <div>
              <div className="text-xs font-heading font-bold text-gray-900">ISO Certified</div>
              <div className="text-xs text-gray-500">Gold Standard Gym</div>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="absolute right-24 top-2/3 hidden xl:block z-20"
        animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
      >
        <div className="floating-badge">
          <div className="flex items-center gap-2">
            <div className="flex">
              {[1,2,3,4,5].map(s => <Star key={s} size={13} className="text-amber-400 fill-amber-400" />)}
            </div>
            <div>
              <div className="text-xs font-heading font-bold text-gray-900">4.9/5 Rating</div>
              <div className="text-xs text-gray-500">3,400+ Reviews</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5">
        <span className="text-xs text-gray-400 font-body tracking-widest uppercase">Scroll</span>
        <ChevronDown size={16} className="text-gray-400 animate-bounce" />
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════
// 2. ABOUT GYM
// ═══════════════════════════════════════════════════════════════
function AboutSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const features = [
    { icon: '🏋️', title: 'World-Class Equipment', desc: 'Technogym, Life Fitness & Matrix machines worth ₹5 Crore+' },
    { icon: '🧬', title: 'Science-Based Training', desc: 'Programs built on sports science, biomechanics & nutrition' },
    { icon: '💎', title: 'Luxury Amenities', desc: 'Steam room, sauna, juice bar, recovery lounge & premium lockers' },
    { icon: '📱', title: 'Smart Tracking', desc: 'AI-powered app monitors workouts, diet & body composition' },
  ]
  return (
    <section ref={ref} className="section-white section-padding" id="about">
      <AuroraBackground variant="reversed" />
      <div className="container-xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}>
            <div className="pill-emerald mb-5"><span className="dot-emerald" />About FitElite Pro</div>
            <h2 className="display-md text-gray-900 mb-6">
              Not Just a Gym —<br />
              <span className="gradient-text">A Transformation Hub</span>
            </h2>
            <p className="body-md text-gray-500 mb-8 leading-relaxed">
              Since 2012, FitElite Pro has been redefining fitness in India. Our 25,000 sq ft state-of-the-art facility combines luxury aesthetics with science-driven results — creating an experience that motivates you from day one.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {features.map(({ icon, title, desc }) => (
                <div key={title} className="feature-card p-5">
                  <div className="text-2xl mb-3">{icon}</div>
                  <div className="font-heading text-sm font-bold text-gray-900 mb-1.5">{title}</div>
                  <div className="text-xs text-gray-500 leading-relaxed">{desc}</div>
                </div>
              ))}
            </div>
            <Link to="/about" className="btn-outline-emerald text-sm">
              Our Full Story <ArrowRight size={14} />
            </Link>
          </motion.div>

          {/* Right: visual */}
          <motion.div initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.15 }} className="relative">
            <div className="relative rounded-4xl overflow-hidden glass-card aspect-[4/5] border border-white/90">
              <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.06), rgba(20,184,166,0.04), rgba(56,189,248,0.05))' }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center px-8">
                  <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mx-auto mb-8 shadow-emerald-lg">
                    <span className="text-5xl">🏆</span>
                  </div>
                  <div className="font-heading text-5xl font-extrabold gradient-text mb-2">12 Years</div>
                  <div className="text-gray-500 font-body text-sm mb-8">of Excellence</div>
                  <div className="grid grid-cols-2 gap-3">
                    {[['25K sq ft', 'Facility Size'], ['50+', 'Equipment Brands'], ['6', 'Training Zones'], ['24/7', 'Support']].map(([v, l]) => (
                      <div key={l} className="glass rounded-2xl p-3 border border-emerald-100/50">
                        <div className="font-heading text-xl font-bold gradient-text-emerald">{v}</div>
                        <div className="text-xs text-gray-500">{l}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {/* Floating badge */}
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute -top-5 -right-5 floating-badge">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                  <Shield size={16} className="text-white" />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-900">NSCA & ACE</div>
                  <div className="text-xs text-gray-500">Certified Facility</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════
// 3. WHY CHOOSE US
// ═══════════════════════════════════════════════════════════════
function WhyChooseUs() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const reasons = [
    { icon: Target, color: 'text-emerald-600', bg: 'bg-emerald-50', title: 'Personalized Programs', desc: 'Custom workout and diet plans tailored to your body type, goals, and lifestyle.' },
    { icon: Award, color: 'text-sky-600', bg: 'bg-sky-50', title: '85+ Expert Trainers', desc: 'International certifications from ACSM, NASM, ACE, and more.' },
    { icon: BarChart3, color: 'text-teal-600', bg: 'bg-teal-50', title: 'Scientific Approach', desc: 'VO2 max testing, body composition analysis, and science-backed programming.' },
    { icon: Users, color: 'text-purple-600', bg: 'bg-purple-50', title: 'Elite Community', desc: '15,000+ inspiring members who push each other to achieve extraordinary results.' },
    { icon: Shield, color: 'text-red-500', bg: 'bg-red-50', title: 'Safety First', desc: 'All trainers CPR certified. Equipment sanitized hourly. Updated every 2 years.' },
    { icon: Zap, color: 'text-amber-600', bg: 'bg-amber-50', title: 'Smart Technology', desc: 'AI fitness tracking, real-time form correction, and progress analytics.' },
  ]
  return (
    <section ref={ref} className="section-soft section-padding" id="why-us">
      <AuroraBackground variant="subtle" />
      <div className="container-xl relative z-10">
        <SectionHeader pill="Why Elite?" title="Why Choose" highlight="FitElite Pro?" subtitle="We're not just another gym. We're a complete fitness ecosystem engineered to deliver measurable, lasting transformation." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
          {reasons.map(({ icon: Icon, color, bg, title, desc }, i) => (
            <motion.div key={title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="feature-card group"
            >
              <div className={`w-12 h-12 rounded-2xl ${bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                <Icon size={22} className={color} />
              </div>
              <h3 className="font-heading text-base font-bold text-gray-900 mb-2">{title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              <div className="mt-5 w-8 h-0.5 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════
// 4. MEMBERSHIP PREVIEW
// ═══════════════════════════════════════════════════════════════
function MembershipSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [period, setPeriod] = useState('monthly')
  const plans = [
    {
      name: 'Warrior', period: { monthly: 1999, quarterly: 1799, halfyearly: 1599, yearly: 1399 },
      color: 'from-slate-400 to-slate-500', badge: '', popular: false,
      features: ['Full Gym Access', 'Locker & WiFi', '2 Group Classes/Week', 'Fitness Assessment', '24/7 Support']
    },
    {
      name: 'Champion', period: { monthly: 3499, quarterly: 3199, halfyearly: 2799, yearly: 2499 },
      color: 'from-emerald-500 to-teal-500', badge: 'Most Popular', popular: true,
      features: ['Everything in Warrior', '4 PT Sessions/Month', 'All Group Classes', 'Diet Consultation', 'Monthly Body Analysis', 'App Premium Access']
    },
    {
      name: 'Elite', period: { monthly: 5999, quarterly: 5499, halfyearly: 4799, yearly: 4199 },
      color: 'from-sky-500 to-blue-600', badge: 'Best Value', popular: false,
      features: ['Everything in Champion', 'Unlimited PT Sessions', 'Custom Meal Plans', 'Recovery Suite Access', 'Priority Booking', 'Personal Nutritionist']
    },
  ]
  const periods = [
    { key: 'monthly', label: 'Monthly' },
    { key: 'quarterly', label: 'Quarterly', save: '10%' },
    { key: 'halfyearly', label: '6 Months', save: '20%' },
    { key: 'yearly', label: 'Annual', save: '38%' },
  ]
  return (
    <section ref={ref} className="section-white section-padding" id="membership">
      <AuroraBackground variant="default" />
      <div className="container-xl relative z-10">
        <SectionHeader pill="Membership" title="Choose Your" highlight="Battle Plan" subtitle="Start with a 7-day free trial. No credit card required. Cancel anytime." />

        {/* Period Toggle */}
        <div className="flex justify-center mt-8 mb-12">
          <div className="glass-card flex rounded-2xl p-1.5 gap-1 shadow-card">
            {periods.map(({ key, label, save }) => (
              <button key={key} onClick={() => setPeriod(key)}
                className={`relative px-4 py-2 rounded-xl text-sm font-body font-medium transition-all ${period === key ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-emerald' : 'text-gray-500 hover:text-gray-900'}`}
                id={`plan-period-${key}`}
              >
                {label}
                {save && period !== key && (
                  <span className="absolute -top-2 -right-2 text-xs bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full font-semibold">-{save}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Plan cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {plans.map(({ name, period: prices, color, badge, popular, features }, i) => (
            <motion.div key={name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              className={`relative glass-card glass-card-hover p-7 ${popular ? 'ring-2 ring-emerald-500/30 shadow-emerald' : ''}`}
              style={popular ? { transform: 'scale(1.03)' } : {}}
            >
              {badge && (
                <div className={`absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold px-4 py-1 rounded-full text-white bg-gradient-to-r ${color}`}>
                  {badge}
                </div>
              )}
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mb-5 shadow-card`}>
                <span className="text-white font-heading font-extrabold text-lg">{name[0]}</span>
              </div>
              <h3 className="font-heading text-xl font-bold text-gray-900 mb-1">{name}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="font-heading text-4xl font-extrabold gradient-text-emerald">₹{prices[period].toLocaleString()}</span>
                <span className="text-gray-400 text-sm">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                {features.map(f => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-gray-600">
                    <CheckCircle2 size={15} className="text-emerald-500 flex-shrink-0" />{f}
                  </li>
                ))}
              </ul>
              <Link to="/membership" className={popular ? 'btn-primary w-full text-center block text-sm py-3' : 'btn-outline-emerald w-full text-center block text-sm py-3'}>
                Get Started
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="text-center">
          <Link to="/membership" className="inline-flex items-center gap-1.5 text-emerald-600 font-medium text-sm hover:gap-2.5 transition-all">
            See full plan comparison <ChevronRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════
// 5. TRAINERS PREVIEW
// ═══════════════════════════════════════════════════════════════
function TrainersSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const trainers = [
    { name: 'Arjun Sharma', role: 'Head Strength Coach', exp: '12 yrs', emoji: '💪', gradient: 'from-blue-500 to-cyan-400', spec: 'Powerlifting & Muscle Gain' },
    { name: 'Priya Kapoor', role: 'Yoga & Wellness Expert', exp: '9 yrs', emoji: '🧘', gradient: 'from-purple-500 to-pink-400', spec: 'Yoga, Flexibility & Mindfulness' },
    { name: 'Vikram Nair', role: 'CrossFit Specialist', exp: '11 yrs', emoji: '🔥', gradient: 'from-orange-500 to-red-400', spec: 'CrossFit, Endurance & Fat Loss' },
    { name: 'Sneha Reddy', role: 'Sports Nutritionist', exp: '8 yrs', emoji: '🥗', gradient: 'from-emerald-500 to-green-400', spec: 'Nutrition & Women\'s Fitness' },
  ]
  return (
    <section ref={ref} className="section-soft section-padding" id="trainers">
      <div className="container-xl">
        <SectionHeader pill="Expert Team" title="Meet Our" highlight="Elite Trainers" subtitle="85+ world-class coaches with international certifications, dedicated to your transformation." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
          {trainers.map(({ name, role, exp, emoji, gradient, spec }, i) => (
            <motion.div key={name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card glass-card-hover overflow-hidden"
            >
              <div className={`h-44 bg-gradient-to-br ${gradient} flex items-center justify-center text-6xl relative`}>
                <div className="absolute inset-0 opacity-20" style={{ background: 'radial-gradient(circle at 50% 30%, white, transparent 70%)' }} />
                {emoji}
                <div className="absolute top-3 right-3 glass rounded-full px-2.5 py-1 text-xs font-medium text-white">{exp}</div>
              </div>
              <div className="p-5">
                <h3 className="font-heading text-base font-bold text-gray-900">{name}</h3>
                <p className="text-xs text-emerald-600 font-medium mt-0.5 mb-2">{role}</p>
                <p className="text-xs text-gray-500 mb-4">{spec}</p>
                <Link to="/trainers" className="text-xs text-emerald-600 font-semibold hover:underline inline-flex items-center gap-1">
                  Book Consultation <ArrowRight size={11} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/trainers" className="btn-outline-emerald text-sm">
            Meet All 85+ Trainers <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════
// 6. CLASSES SECTION
// ═══════════════════════════════════════════════════════════════
function ClassesSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const classes = [
    { emoji: '🧘', name: 'Yoga & Mindfulness', time: '6:00 AM', level: 'All Levels', duration: '60 min', color: 'border-purple-200 bg-purple-50' },
    { emoji: '🔥', name: 'CrossFit WOD', time: '7:00 AM', level: 'Intermediate+', duration: '45 min', color: 'border-orange-200 bg-orange-50' },
    { emoji: '💃', name: 'Zumba Fusion', time: '5:00 PM', level: 'Beginner', duration: '60 min', color: 'border-pink-200 bg-pink-50' },
    { emoji: '🏃', name: 'HIIT Cardio', time: '6:30 PM', level: 'All Levels', duration: '30 min', color: 'border-red-200 bg-red-50' },
    { emoji: '🏋️', name: 'Strength Training', time: '8:00 PM', level: 'All Levels', duration: '60 min', color: 'border-emerald-200 bg-emerald-50' },
  ]
  return (
    <section ref={ref} className="section-white section-padding" id="classes">
      <AuroraBackground variant="subtle" />
      <div className="container-xl relative z-10">
        <SectionHeader pill="Classes" title="World-Class" highlight="Fitness Classes" subtitle="5 unique class formats, 20+ sessions weekly, taught by certified instructors." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mt-14">
          {classes.map(({ emoji, name, time, level, duration, color }, i) => (
            <motion.div key={name}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className={`glass-card glass-card-hover p-6 border ${color} text-center`}
            >
              <div className="text-5xl mb-4">{emoji}</div>
              <h3 className="font-heading text-sm font-bold text-gray-900 mb-3">{name}</h3>
              <div className="space-y-1.5 mb-4">
                <div className="text-xs text-gray-500 flex items-center justify-center gap-1"><Clock size={11} />{time}</div>
                <div className="text-xs text-gray-500">{duration}</div>
              </div>
              <span className="pill-emerald text-[10px]">{level}</span>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/classes" className="btn-outline-emerald text-sm">View Full Timetable <ArrowRight size={14} /></Link>
        </div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════
// 7. WORKOUT PROGRAMS
// ═══════════════════════════════════════════════════════════════
function WorkoutSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const programs = [
    { icon: Flame, color: '#F97316', bg: 'bg-orange-50', name: 'Fat Burn Extreme', level: 'Beginner–Advanced', duration: '12 weeks', desc: 'High-intensity metabolic training for maximum fat loss' },
    { icon: Dumbbell, color: '#10B981', bg: 'bg-emerald-50', name: 'Muscle Architecture', level: 'Intermediate', duration: '16 weeks', desc: 'Progressive overload science for lean muscle gain' },
    { icon: Heart, color: '#38BDF8', bg: 'bg-sky-50', name: 'Beginner Blueprint', level: 'Beginner', duration: '8 weeks', desc: 'Perfect foundation for new gym members' },
    { icon: Zap, color: '#8B5CF6', bg: 'bg-purple-50', name: 'Elite Performance', level: 'Advanced', duration: '20 weeks', desc: 'Athlete-grade programming for peak performance' },
  ]
  return (
    <section ref={ref} className="section-soft section-padding" id="workouts">
      <div className="container-xl">
        <SectionHeader pill="Programs" title="Science-Backed" highlight="Workout Programs" subtitle="Built by certified sports scientists for measurable, real results." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
          {programs.map(({ icon: Icon, color, bg, name, level, duration, desc }, i) => (
            <motion.div key={name}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="glass-card glass-card-hover p-6"
            >
              <div className={`w-12 h-12 ${bg} rounded-2xl flex items-center justify-center mb-5`}>
                <Icon size={22} style={{ color }} />
              </div>
              <h3 className="font-heading text-base font-bold text-gray-900 mb-1.5">{name}</h3>
              <div className="text-xs text-gray-400 mb-3">{level} · {duration}</div>
              <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              <div className="mt-5 h-1 rounded-full" style={{ background: `linear-gradient(90deg, ${color}, transparent)` }} />
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/workout-programs" className="btn-outline-emerald text-sm">Explore All Programs <ArrowRight size={14} /></Link>
        </div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════
// 8. DIET PLANS
// ═══════════════════════════════════════════════════════════════
function DietSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const plans = [
    { emoji: '🔥', name: 'Fat Loss Protocol', calories: '1,600–1,800', protein: '160g', desc: 'Strategic caloric deficit with high protein to preserve muscle while burning fat', tag: 'Fat Loss' },
    { emoji: '💪', name: 'Muscle Gain Plan', calories: '2,800–3,200', protein: '220g', desc: 'Clean caloric surplus with optimized protein timing for lean muscle gain', tag: 'Muscle Gain' },
    { emoji: '🥑', name: 'Ketogenic Plan', calories: '1,800–2,000', protein: '150g', desc: 'High-fat, low-carb approach for metabolic flexibility and rapid fat adaptation', tag: 'Keto' },
    { emoji: '🌿', name: 'Plant-Based Plan', calories: '2,000–2,400', protein: '140g', desc: 'Complete vegan nutrition with carefully selected plant proteins and supplements', tag: 'Vegetarian' },
  ]
  const tagColors = { 'Fat Loss': 'bg-red-50 text-red-600 border-red-200', 'Muscle Gain': 'bg-emerald-50 text-emerald-700 border-emerald-200', 'Keto': 'bg-amber-50 text-amber-700 border-amber-200', 'Vegetarian': 'bg-green-50 text-green-700 border-green-200' }
  return (
    <section ref={ref} className="section-white section-padding" id="diet">
      <AuroraBackground variant="reversed" />
      <div className="container-xl relative z-10">
        <SectionHeader pill="Nutrition" title="Precision" highlight="Diet Plans" subtitle="Crafted by sports nutritionists, calibrated to your body type and fitness goals." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
          {plans.map(({ emoji, name, calories, protein, desc, tag }, i) => (
            <motion.div key={name}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.09 }}
              className="glass-card glass-card-hover p-6"
            >
              <div className="text-5xl mb-4">{emoji}</div>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${tagColors[tag]}`}>{tag}</span>
              <h3 className="font-heading text-base font-bold text-gray-900 mt-3 mb-2">{name}</h3>
              <p className="text-xs text-gray-500 leading-relaxed mb-4">{desc}</p>
              <div className="space-y-1.5 border-t border-gray-100 pt-4">
                <div className="flex justify-between text-xs"><span className="text-gray-400">Daily Calories</span><span className="font-semibold text-gray-700">{calories}</span></div>
                <div className="flex justify-between text-xs"><span className="text-gray-400">Protein</span><span className="font-semibold text-emerald-600">{protein}</span></div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/diet-plans" className="btn-outline-emerald text-sm">View All Diet Plans <ArrowRight size={14} /></Link>
        </div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════
// 9. BMI CALCULATOR (INLINE)
// ═══════════════════════════════════════════════════════════════
function BMISection() {
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [bmi, setBmi] = useState(null)

  const getCategory = (b) => {
    if (b < 18.5) return { label: 'Underweight', color: '#38BDF8', tip: 'Focus on a high-calorie, nutrient-dense diet with strength training to build healthy mass.' }
    if (b < 25) return { label: 'Healthy Weight', color: '#10B981', tip: 'Great work! Maintain your current lifestyle with regular exercise and balanced nutrition.' }
    if (b < 30) return { label: 'Overweight', color: '#F59E0B', tip: 'A combination of cardio and strength training with a caloric deficit will get you to your ideal weight.' }
    return { label: 'Obese', color: '#EF4444', tip: 'Our trainers specialize in medically-guided weight management. Book a free consultation today.' }
  }

  const calculate = () => {
    if (height && weight) {
      const h = parseFloat(height) / 100
      const b = parseFloat(weight) / (h * h)
      setBmi(Math.round(b * 10) / 10)
    }
  }

  const bmiPct = bmi ? Math.min(((bmi - 10) / 30) * 100, 100) : 0
  const cat = bmi ? getCategory(bmi) : null

  return (
    <section className="section-soft section-padding" id="bmi">
      <AuroraBackground variant="subtle" />
      <div className="container-xl relative z-10">
        <SectionHeader pill="BMI Tool" title="Check Your" highlight="Body Mass Index" subtitle="Get instant insights about your health status and personalized recommendations." />
        <div className="max-w-2xl mx-auto mt-12">
          <div className="glass-card p-8 lg:p-10 shadow-premium">
            <div className="grid sm:grid-cols-2 gap-5 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Height (cm)</label>
                <input type="number" value={height} onChange={e => setHeight(e.target.value)} placeholder="e.g. 175" className="input-premium" id="bmi-height" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Weight (kg)</label>
                <input type="number" value={weight} onChange={e => setWeight(e.target.value)} placeholder="e.g. 75" className="input-premium" id="bmi-weight" />
              </div>
            </div>
            <button onClick={calculate} className="btn-primary w-full text-sm py-3.5" id="calculate-bmi">
              <BarChart3 size={16} /> Calculate My BMI
            </button>

            <AnimatePresence>
              {bmi && cat && (
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="mt-8">
                  <div className="text-center mb-6">
                    <div className="font-heading text-6xl font-extrabold mb-1" style={{ color: cat.color }}>{bmi}</div>
                    <div className="text-sm font-semibold" style={{ color: cat.color }}>{cat.label}</div>
                  </div>
                  {/* Gauge bar */}
                  <div className="mb-2 flex justify-between text-xs text-gray-400"><span>10</span><span>18.5</span><span>25</span><span>30</span><span>40</span></div>
                  <div className="h-3 rounded-full overflow-hidden mb-4" style={{ background: 'linear-gradient(90deg, #38BDF8 0%, #10B981 30%, #F59E0B 65%, #EF4444 100%)' }}>
                    <motion.div initial={{ left: 0 }} animate={{ left: `${bmiPct}%` }} className="absolute w-3 h-3 rounded-full bg-white border-2 shadow" style={{ borderColor: cat.color, position: 'relative', top: 0 }} />
                  </div>
                  <div className="glass-emerald rounded-2xl p-4 mt-4">
                    <p className="text-sm text-gray-700 leading-relaxed">{cat.tip}</p>
                  </div>
                  <div className="text-center mt-5">
                    <Link to="/bmi-calculator" className="btn-outline-emerald text-sm">Get Full Health Analysis <ArrowRight size={14} /></Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════
// 10. SUCCESS STORIES
// ═══════════════════════════════════════════════════════════════
function SuccessSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const stories = [
    { name: 'Rahul M.', role: 'Software Engineer', change: '-22 kg', duration: '6 months', gradient: 'from-blue-500 to-cyan-400', before: '98kg', after: '76kg', stars: 5, text: 'FitElite Pro changed my life completely. Lost 22kg in just 6 months!' },
    { name: 'Ananya S.', role: 'Marketing Manager', change: '+8 kg muscle', duration: '8 months', gradient: 'from-emerald-500 to-green-400', before: '52kg', after: '60kg', stars: 5, text: 'Gained 8kg of lean muscle. The trainers here are absolute wizards.' },
    { name: 'Karan D.', role: 'Entrepreneur', change: '-18 kg', duration: '5 months', gradient: 'from-orange-500 to-red-400', before: '94kg', after: '76kg', stars: 5, text: 'The personalized approach made all the difference. Highly recommend!' },
  ]
  return (
    <section ref={ref} className="section-white section-padding" id="stories">
      <AuroraBackground variant="default" />
      <div className="container-xl relative z-10">
        <SectionHeader pill="Proof" title="Real" highlight="Transformations" subtitle="These are real FitElite Pro members who transformed their lives. Not stock photos, real results." />
        <div className="grid md:grid-cols-3 gap-6 mt-14">
          {stories.map(({ name, role, change, duration, gradient, before, after, stars, text }, i) => (
            <motion.div key={name}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="glass-card overflow-hidden glass-card-hover"
            >
              <div className={`h-48 bg-gradient-to-br ${gradient} p-5 relative flex items-center justify-center`}>
                <div className="grid grid-cols-2 gap-4 w-full">
                  {[['Before', before], ['After', after]].map(([lbl, val]) => (
                    <div key={lbl} className="glass rounded-2xl p-3 text-center border border-white/30">
                      <div className="text-xs text-white/70 mb-0.5">{lbl}</div>
                      <div className="font-heading text-2xl font-extrabold text-white">{val}</div>
                    </div>
                  ))}
                </div>
                <div className="absolute top-3 right-3 bg-black/25 backdrop-blur-sm rounded-full px-2.5 py-1 text-xs text-white font-medium">{duration}</div>
              </div>
              <div className="p-6">
                <div className="flex mb-2">{[...Array(stars)].map((_, i) => <Star key={i} size={13} className="text-amber-400 fill-amber-400" />)}</div>
                <p className="text-sm text-gray-600 italic mb-4">"{text}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-heading text-sm font-bold text-gray-900">{name}</div>
                    <div className="text-xs text-gray-500">{role}</div>
                  </div>
                  <div className="font-heading text-xl font-extrabold gradient-text-emerald">{change}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/success-stories" className="btn-outline-emerald text-sm">View All Success Stories <ArrowRight size={14} /></Link>
        </div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════
// 11. GALLERY PREVIEW
// ═══════════════════════════════════════════════════════════════
function GallerySection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const items = [
    { emoji: '🏋️', label: 'Weight Floor', span: 'lg:col-span-2 lg:row-span-2', h: 'h-72', bg: 'from-emerald-400 to-teal-500' },
    { emoji: '🧘', label: 'Yoga Studio', span: '', h: 'h-36', bg: 'from-purple-400 to-pink-500' },
    { emoji: '🚴', label: 'Spin Studio', span: '', h: 'h-36', bg: 'from-sky-400 to-blue-500' },
    { emoji: '🥊', label: 'Boxing Ring', span: '', h: 'h-36', bg: 'from-red-400 to-orange-500' },
    { emoji: '🧴', label: 'Recovery Spa', span: '', h: 'h-36', bg: 'from-teal-400 to-cyan-500' },
    { emoji: '🍹', label: 'Juice Bar', span: '', h: 'h-36', bg: 'from-amber-400 to-yellow-400' },
  ]
  return (
    <section ref={ref} className="section-soft section-padding" id="gallery">
      <div className="container-xl">
        <SectionHeader pill="Gallery" title="World-Class" highlight="Facilities" subtitle="Step inside FitElite Pro and experience luxury fitness at its finest." />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-14">
          {items.map(({ emoji, label, span, h, bg }, i) => (
            <motion.div key={label}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className={`${span} relative ${h} rounded-3xl overflow-hidden glass-card-hover cursor-zoom-in group`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${bg} flex items-center justify-center text-6xl`}>
                {emoji}
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-all duration-300" />
                <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="glass rounded-xl px-3 py-1.5 text-sm font-medium text-white">{label}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/gallery" className="btn-outline-emerald text-sm">View Full Gallery <ArrowRight size={14} /></Link>
        </div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════
// 12. BLOG PREVIEW
// ═══════════════════════════════════════════════════════════════
function BlogSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const posts = [
    { emoji: '🏋️', category: 'Training', title: '10 Science-Backed Ways to Build Muscle Faster', read: '5 min read', date: 'Jun 3, 2025' },
    { emoji: '🥗', category: 'Nutrition', title: 'The Perfect Pre-Workout Meal: Timing & Nutrients', read: '4 min read', date: 'Jun 1, 2025' },
    { emoji: '🧘', category: 'Wellness', title: 'Why Recovery Days Are Just as Important as Training', read: '6 min read', date: 'May 28, 2025' },
  ]
  const catColors = { Training: 'bg-emerald-50 text-emerald-700', Nutrition: 'bg-sky-50 text-sky-700', Wellness: 'bg-purple-50 text-purple-700' }
  return (
    <section ref={ref} className="section-white section-padding" id="blog">
      <AuroraBackground variant="subtle" />
      <div className="container-xl relative z-10">
        <SectionHeader pill="Blog" title="Expert" highlight="Fitness Insights" subtitle="Weekly guides, tips, and science-backed content from our expert trainers and nutritionists." />
        <div className="grid md:grid-cols-3 gap-6 mt-14">
          {posts.map(({ emoji, category, title, read, date }, i) => (
            <motion.div key={title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="glass-card glass-card-hover overflow-hidden group cursor-pointer"
            >
              <div className="h-40 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center text-6xl border-b border-gray-100">
                {emoji}
              </div>
              <div className="p-6">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${catColors[category]}`}>{category}</span>
                <h3 className="font-heading text-base font-bold text-gray-900 mt-3 mb-3 group-hover:text-emerald-600 transition-colors line-clamp-2">{title}</h3>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <span>{date}</span><span>·</span><span>{read}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/blog" className="btn-outline-emerald text-sm">Read All Articles <ArrowRight size={14} /></Link>
        </div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════
// 13. CONTACT SECTION
// ═══════════════════════════════════════════════════════════════
function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    await new Promise(r => setTimeout(r, 1000))
    setSent(true)
  }

  return (
    <section className="section-soft section-padding" id="contact">
      <AuroraBackground variant="default" />
      <div className="container-xl relative z-10">
        <SectionHeader pill="Contact" title="Let's Start Your" highlight="Journey Together" subtitle="Get in touch with our team. We'll match you with the perfect trainer within 2 hours." />
        <div className="grid lg:grid-cols-2 gap-12 mt-14">
          {/* Form */}
          <div className="glass-card p-8 shadow-premium">
            {sent ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🎉</div>
                <div className="font-heading text-2xl font-bold gradient-text-emerald mb-2">Message Sent!</div>
                <p className="text-gray-500 text-sm">Our team will reach out within 2 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" id="contact-form">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Name</label>
                    <input value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} className="input-premium" placeholder="Your name" required id="contact-name" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone</label>
                    <input value={form.phone} onChange={e => setForm(f => ({...f, phone: e.target.value}))} className="input-premium" placeholder="+91 XXXXX XXXXX" id="contact-phone" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
                  <input type="email" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} className="input-premium" placeholder="your@email.com" required id="contact-email" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message</label>
                  <textarea value={form.message} onChange={e => setForm(f => ({...f, message: e.target.value}))} className="input-premium resize-none h-28" placeholder="Tell us your fitness goals..." id="contact-message" />
                </div>
                <button type="submit" className="btn-primary w-full py-4 text-sm" id="contact-submit">
                  <Send size={15} /> Send Message
                </button>
                <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3.5 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold rounded-full transition-all shadow-[0_4px_20px_rgba(34,197,94,0.3)] hover:shadow-[0_8px_30px_rgba(34,197,94,0.4)]"
                  id="whatsapp-btn">
                  <FaWhatsapp size={17} /> Chat on WhatsApp
                </a>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="space-y-5">
            {[
              { icon: Phone, label: 'Phone', value: '+91 98765 43210', color: 'bg-emerald-50', iconColor: 'text-emerald-600' },
              { icon: Mail, label: 'Email', value: 'hello@fitelitepro.in', color: 'bg-sky-50', iconColor: 'text-sky-600' },
              { icon: MapPin, label: 'Address', value: 'FitElite Pro, Bandra West, Mumbai, Maharashtra 400050', color: 'bg-teal-50', iconColor: 'text-teal-600' },
            ].map(({ icon: Icon, label, value, color, iconColor }) => (
              <div key={label} className="glass-card p-5 flex items-start gap-4">
                <div className={`w-11 h-11 ${color} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                  <Icon size={18} className={iconColor} />
                </div>
                <div>
                  <div className="font-heading text-sm font-bold text-gray-900">{label}</div>
                  <div className="text-sm text-gray-500 mt-0.5">{value}</div>
                </div>
              </div>
            ))}

            {/* Hours */}
            <div className="glass-card p-6">
              <div className="font-heading text-sm font-bold text-gray-900 mb-4">Opening Hours</div>
              <div className="space-y-2">
                {[
                  ['Monday – Friday', '5:30 AM – 11:00 PM'],
                  ['Saturday', '6:00 AM – 10:00 PM'],
                  ['Sunday', '7:00 AM – 9:00 PM'],
                ].map(([day, time]) => (
                  <div key={day} className="flex justify-between text-sm">
                    <span className="text-gray-500">{day}</span>
                    <span className="font-medium text-gray-900">{time}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-1.5">
                <div className="dot-emerald animate-pulse" />
                <span className="text-xs text-emerald-600 font-semibold">Currently Open</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════
// 14. CTA BANNER
// ═══════════════════════════════════════════════════════════════
function CTABanner() {
  return (
    <section className="section-white py-20 relative overflow-hidden" id="cta">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 via-teal-500 to-sky-500" />
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: 'radial-gradient(circle at 30% 50%, white, transparent 50%), radial-gradient(circle at 70% 50%, white, transparent 50%)'
      }} />
      <div className="relative z-10 container-xl text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <div className="text-5xl mb-6">🚀</div>
          <h2 className="display-md text-white mb-5">Ready to Transform Your Life?</h2>
          <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto">
            Get 7 days free access. No credit card required. Just results.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/membership" className="bg-white text-emerald-700 font-bold py-4 px-10 rounded-full text-sm hover:shadow-xl hover:-translate-y-1 transition-all" id="cta-join">
              <Zap size={15} className="inline mr-2" />Start Free Trial
            </Link>
            <Link to="/contact" className="bg-white/20 backdrop-blur text-white border border-white/30 font-semibold py-4 px-8 rounded-full text-sm hover:bg-white/30 transition-all" id="cta-contact">
              Talk to an Expert
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════
// HOME PAGE EXPORT
// ═══════════════════════════════════════════════════════════════
export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <WhyChooseUs />
      <MembershipSection />
      <TrainersSection />
      <ClassesSection />
      <WorkoutSection />
      <DietSection />
      <BMISection />
      <SuccessSection />
      <GallerySection />
      <BlogSection />
      <ContactSection />
      <CTABanner />
    </>
  )
}
