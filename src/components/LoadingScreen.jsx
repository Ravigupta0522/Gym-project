import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'

export default function LoadingScreen() {
  const progressRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline()
    tl.to(progressRef.current, { width: '100%', duration: 2.2, ease: 'power2.inOut' })
    tl.to(ringRef.current, { rotation: 360 * 3, duration: 2.2, ease: 'power2.inOut' }, 0)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white"
    >
      {/* Aurora blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 aurora-blob aurora-blob-emerald animate-aurora opacity-40" />
        <div className="absolute -bottom-32 -left-32 w-80 h-80 aurora-blob aurora-blob-sky animate-aurora-slow opacity-30" />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Logo mark */}
        <div className="relative">
          {/* Spinning ring */}
          <div ref={ringRef} className="absolute inset-0 m-auto w-24 h-24">
            <svg viewBox="0 0 96 96" className="w-full h-full">
              <circle
                cx="48" cy="48" r="44"
                fill="none"
                stroke="url(#ringGrad)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="138 138"
                strokeDashoffset="0"
              />
              <defs>
                <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10B981" />
                  <stop offset="100%" stopColor="#38BDF8" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Center icon */}
          <div className="relative w-24 h-24 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-emerald">
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <path d="M6 18h4.5l3-9 6 18 3-9H30" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        {/* Brand name */}
        <div className="text-center">
          <div className="font-heading text-3xl font-bold gradient-text-emerald tracking-tight">FitElite Pro</div>
          <div className="text-xs text-gray-400 font-body mt-1 tracking-widest uppercase">Building Champions</div>
        </div>

        {/* Progress bar */}
        <div className="w-64 h-1 bg-gray-100 rounded-full overflow-hidden">
          <div
            ref={progressRef}
            className="h-full w-0 rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-400"
            style={{ boxShadow: '0 0 12px rgba(16,185,129,0.5)' }}
          />
        </div>
      </div>
    </motion.div>
  )
}
