import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { site } from '../data/site'

export function Preloader() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()
  const [done, setDone] = useState(reduce)

  useEffect(() => {
    if (reduce) return
    const timer = window.setTimeout(() => setDone(true), 950)
    return () => window.clearTimeout(timer)
  }, [reduce])

  if (done) return null

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#202020]"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="display text-5xl font-bold tracking-tighter"
      >
        {site.initials}
        <span className="accent">.</span>
      </motion.div>
      <div className="mt-6 h-px w-40 overflow-hidden bg-white/15">
        <motion.div
          className="h-full bg-accent"
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
        />
      </div>
      <p className="eyebrow mt-5">{t.common.loading}</p>
    </motion.div>
  )
}
