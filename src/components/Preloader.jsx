import { useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const hexagons = [
  { size: 210, color: '#a879ff', duration: 28, delay: 0 },
  { size: 164, color: '#8f5cff', duration: 22, delay: 0.18 },
  { size: 118, color: '#c4a4ff', duration: 17, delay: 0.36 },
  { size: 72, color: '#e1d0ff', duration: 12, delay: 0.54 },
]

export default function Preloader({ onComplete }) {
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const timer = window.setTimeout(onComplete, reduceMotion ? 350 : 2400)
    return () => window.clearTimeout(timer)
  }, [onComplete, reduceMotion])

  return (
    <motion.div className="preloader" initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.65, ease: 'easeInOut' } }}>
      <div className="preloader-grid" />
      <div className="preloader-content">
        <div className="hex-stage" aria-hidden="true">
          {hexagons.map((hex) => (
            <motion.svg
              key={hex.size}
              width={hex.size}
              height={hex.size}
              viewBox="0 0 100 100"
              className="loader-hex"
              initial={{ opacity: 0, scale: 0.7, rotate: -24 }}
              animate={{ opacity: 1, scale: 1, rotate: reduceMotion ? 0 : 360 }}
              transition={{ opacity: { duration: 0.5, delay: hex.delay }, scale: { duration: 0.7, delay: hex.delay }, rotate: { duration: hex.duration, repeat: Infinity, ease: 'linear' } }}
            >
              <motion.polygon points="50,4 90,27 90,73 50,96 10,73 10,27" fill="none" stroke={hex.color} strokeWidth="0.8" strokeDasharray="230" initial={{ strokeDashoffset: 230 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: reduceMotion ? 0.01 : 1.15, delay: hex.delay, ease: 'easeInOut' }} />
            </motion.svg>
          ))}
          <motion.div className="loader-core" animate={reduceMotion ? {} : { scale: [0.86, 1.08, 0.86], opacity: [0.55, 1, 0.55] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }} />
          {[0, 1, 2, 3, 4, 5].map((dot) => (
            <motion.i key={dot} className={`loader-particle particle-${dot}`} animate={reduceMotion ? {} : { opacity: [0.2, 1, 0.2], scale: [0.7, 1.4, 0.7] }} transition={{ duration: 1.6, delay: dot * 0.18, repeat: Infinity }} />
          ))}
        </div>
        <motion.p className="loader-name" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>SHREYA KUMARI</motion.p>
        <p className="loader-subtitle">UI/UX DESIGNER <span>✦</span> CREATIVE DEVELOPER</p>
        <div className="loader-track"><motion.div initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: reduceMotion ? 0.35 : 1.8, ease: 'easeInOut' }} /></div>
        <span className="loader-caption">A CREATIVE EXPERIENCE IS UNFOLDING</span>
      </div>
    </motion.div>
  )
}
