import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { Award, Shield, Users, TrendingUp, ArrowRight, CheckCircle2, Star, Heart, Target, Zap } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'

function AuroraBackground() {
  return (
    <div className="aurora-bg">
      <div className="aurora-blob aurora-blob-emerald animate-aurora absolute" style={{ width: 600, height: 600, top: '-10%', right: '-5%', opacity: 0.35 }} />
      <div className="aurora-blob aurora-blob-sky animate-aurora-slow absolute" style={{ width: 400, height: 400, bottom: '10%', left: '-5%', opacity: 0.25 }} />
    </div>
  )
}

const milestones = [
  { year: '2012', title: 'Founded in Mumbai', desc: 'Opened our first 5,000 sq ft facility in Bandra with a vision to democratize premium fitness.' },
  { year: '2015', title: 'Expanded to 25K sq ft', desc: 'Moved to our flagship location with world-class equipment and 6 specialized training zones.' },
  { year: '2018', title: '5,000 Members Milestone', desc: 'Reached our first 5,000-member landmark and launched our mobile app for smart tracking.' },
  { year: '2020', title: 'ISO 9001 Certified', desc: 'Became India\'s first ISO-certified premium gym chain, setting the gold standard for fitness excellence.' },
  { year: '2022', title: '10,000+ Success Stories', desc: 'Celebrated 10,000 documented member transformations across weight loss, muscle gain, and athletic performance.' },
  { year: '2025', title: '15,000+ Strong & Growing', desc: 'FitElite Pro now hosts 15,000+ active members with 85+ certified trainers and expanding nationwide.' },
]

const certs = [
  { name: 'ISO 9001:2015', body: 'International Standard', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { name: 'NSCA Certified', body: 'National Strength & Conditioning Assoc.', color: 'bg-sky-50 text-sky-700 border-sky-200' },
  { name: 'ACE Facility', body: 'American Council on Exercise', color: 'bg-teal-50 text-teal-700 border-teal-200' },
  { name: 'ACSM Accredited', body: 'American College of Sports Medicine', color: 'bg-purple-50 text-purple-700 border-purple-200' },
]

const facilities = [
  { emoji: '🏋️', name: 'Weight Floor', desc: '200+ premium machines and free weights' },
  { emoji: '🧘', name: 'Yoga Studio', desc: 'Dedicated 2,000 sq ft tranquil space' },
  { emoji: '🥊', name: 'Boxing Ring', desc: 'Professional-grade combat sports area' },
  { emoji: '🚴', name: 'Cycle Studio', desc: '50-bike premium spin studio' },
  { emoji: '♨️', name: 'Steam & Sauna', desc: 'Finnish sauna + eucalyptus steam room' },
  { emoji: '🍹', name: 'Juice Bar', desc: '30+ cold-pressed recovery drinks' },
]

export default function About() {
  const ref1 = useRef(null); const inView1 = useInView(ref1, { once: true, margin: '-60px' })
  const ref2 = useRef(null); const inView2 = useInView(ref2, { once: true, margin: '-60px' })
  const ref3 = useRef(null); const inView3 = useInView(ref3, { once: true, margin: '-60px' })

  return (
    <PageWrapper>
      {/* Hero */}
      <section className="section-white pt-36 pb-20 relative overflow-hidden" id="about-hero">
        <AuroraBackground />
        <div className="container-xl relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl">
            <div className="pill-emerald mb-6"><span className="dot-emerald" />Our Story</div>
            <h1 className="display-lg text-gray-900 mb-6">We Exist to Build <span className="gradient-text">Champions</span></h1>
            <p className="body-lg text-gray-500 max-w-xl">
              Since 2012, FitElite Pro has been India's most trusted premium fitness brand — combining science-driven programming with luxury facilities to create extraordinary human beings.
            </p>
          </motion.div>
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-14">
            {[
              { val: '15K+', lbl: 'Active Members', icon: Users, color: 'text-emerald-600' },
              { val: '85+', lbl: 'Expert Trainers', icon: Award, color: 'text-sky-600' },
              { val: '12', lbl: 'Years Experience', icon: TrendingUp, color: 'text-teal-600' },
              { val: '4.9/5', lbl: 'Member Rating', icon: Star, color: 'text-amber-500' },
            ].map(({ val, lbl, icon: Icon, color }, i) => (
              <motion.div key={lbl} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i + 0.4 }} className="glass-card p-5 glass-card-hover">
                <Icon size={20} className={`${color} mb-3`} />
                <div className="font-heading text-3xl font-extrabold gradient-text-emerald">{val}</div>
                <div className="text-sm text-gray-500 mt-1">{lbl}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section ref={ref1} className="section-soft section-padding" id="mission">
        <div className="container-xl">
          <div className="grid lg:grid-cols-2 gap-8">
            {[
              { icon: Target, color: 'from-emerald-500 to-teal-500', title: 'Our Mission', text: 'To make world-class fitness accessible to every ambitious individual — delivering science-backed programs, expert coaching, and luxury facilities that produce measurable, life-changing results.' },
              { icon: Zap, color: 'from-sky-500 to-blue-600', title: 'Our Vision', text: 'To become South Asia\'s most trusted premium fitness brand, with 100,000+ transformed members by 2030 — proving that the right environment and guidance can unlock the extraordinary in every human body.' },
            ].map(({ icon: Icon, color, title, text }, i) => (
              <motion.div key={title} initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }} animate={inView1 ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: i * 0.1 }} className="glass-card p-8 shadow-premium">
                <div className={`w-14 h-14 rounded-3xl bg-gradient-to-br ${color} flex items-center justify-center mb-6 shadow-card`}>
                  <Icon size={24} className="text-white" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-gray-900 mb-4">{title}</h2>
                <p className="body-md text-gray-500 leading-relaxed">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section ref={ref2} className="section-white section-padding" id="timeline">
        <div className="aurora-bg">
          <div className="aurora-blob aurora-blob-teal animate-aurora-slow absolute" style={{ width: 400, height: 400, top: '20%', right: '-5%', opacity: 0.2 }} />
        </div>
        <div className="container-xl relative z-10">
          <div className="pill-emerald mb-5 inline-flex"><span className="dot-emerald" />Our Journey</div>
          <h2 className="display-md text-gray-900 mb-14">12 Years of <span className="gradient-text">Excellence</span></h2>
          <div className="relative">
            <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-emerald-500 to-teal-500 opacity-30" />
            {milestones.map(({ year, title, desc }, i) => (
              <motion.div key={year} initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }} animate={inView2 ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.55, delay: i * 0.1 }}
                className={`relative flex items-start gap-6 mb-10 lg:mb-12 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} pl-12 lg:pl-0`}
              >
                {/* Dot */}
                <div className="absolute left-2.5 lg:left-1/2 lg:-translate-x-1/2 top-1.5 w-4 h-4 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 border-4 border-white shadow-emerald flex-shrink-0" />
                {/* Year */}
                <div className={`hidden lg:block w-[calc(50%-2rem)] ${i % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                  <span className="font-heading text-3xl font-extrabold gradient-text-emerald">{year}</span>
                </div>
                {/* Content */}
                <div className={`lg:w-[calc(50%-2rem)] ${i % 2 === 0 ? 'lg:pl-8' : 'lg:pr-8'}`}>
                  <div className="glass-card p-5">
                    <div className="font-heading text-sm font-bold gradient-text-emerald mb-0.5 lg:hidden">{year}</div>
                    <div className="font-heading text-base font-bold text-gray-900">{title}</div>
                    <p className="text-sm text-gray-500 mt-2 leading-relaxed">{desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section ref={ref3} className="section-soft section-padding" id="certifications">
        <div className="container-xl">
          <div className="text-center mb-12">
            <div className="pill-emerald mb-4 inline-flex"><span className="dot-emerald" />Certifications</div>
            <h2 className="display-md text-gray-900">Certified by the <span className="gradient-text">Best in the World</span></h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
            {certs.map(({ name, body, color }, i) => (
              <motion.div key={name} initial={{ opacity: 0, y: 20 }} animate={inView3 ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.09 }} className={`glass-card p-5 text-center border ${color}`}>
                <div className="text-4xl mb-3">🏅</div>
                <div className={`font-heading text-base font-bold mb-1 ${color.split(' ')[1]}`}>{name}</div>
                <div className="text-xs text-gray-500">{body}</div>
              </motion.div>
            ))}
          </div>

          {/* Facilities */}
          <div className="text-center mb-10">
            <h2 className="display-md text-gray-900">World-Class <span className="gradient-text">Facilities</span></h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {facilities.map(({ emoji, name, desc }, i) => (
              <motion.div key={name} initial={{ opacity: 0, y: 20 }} animate={inView3 ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.4 + i * 0.08 }} className="feature-card p-6 flex items-start gap-4">
                <div className="text-3xl flex-shrink-0">{emoji}</div>
                <div>
                  <div className="font-heading text-sm font-bold text-gray-900">{name}</div>
                  <div className="text-xs text-gray-500 mt-1">{desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}
