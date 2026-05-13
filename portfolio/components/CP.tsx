'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useEffect, useState, useRef } from 'react'
import { Trophy, Flame, Star, Code, Award, TrendingUp } from 'lucide-react'

function Counter({ target, suffix = '', duration = 2000 }: { target: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0)
  const [ref, inView] = useInView({ triggerOnce: true })
  const startedRef = useRef(false)

  useEffect(() => {
    if (!inView || startedRef.current) return
    startedRef.current = true
    const steps = 60
    const increment = target / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)
    return () => clearInterval(timer)
  }, [inView, target, duration])

  return <span ref={ref}>{count}{suffix}</span>
}

const platforms = [
  {
    name: 'LeetCode',
    icon: Code,
    color: '#ffa500',
    glow: 'rgba(255,165,0,0.3)',
    stats: [
      { label: 'Problems Solved', value: 300, suffix: '+' },
      { label: 'Rating', value: 1438, suffix: '' },
      { label: 'Contests', value: 26, suffix: '+' },
    ],
    badge: 'Rated Competitor',
    badgeColor: '#ffa500',
  },
  {
    name: 'CodeChef',
    icon: Flame,
    color: '#00d4ff',
    glow: 'rgba(0,212,255,0.3)',
    stats: [
      { label: 'Streak', value: 100, suffix: ' Days' },
      { label: 'Badge', value: 0, suffix: '', special: '💎 Diamond' },
    ],
    badge: 'Diamond Streak',
    badgeColor: '#00d4ff',
  },
  {
    name: 'HackerRank',
    icon: Star,
    color: '#00ff88',
    glow: 'rgba(0,255,136,0.3)',
    stats: [
      { label: 'C Rating', value: 3, suffix: '★' },
      { label: 'C++ Rating', value: 3, suffix: '★' },
    ],
    badge: '3★ Certified',
    badgeColor: '#00ff88',
  },
]

const milestones = [
  { icon: Trophy, label: 'First 100 Problems', date: 'Early 2025', color: '#ffa500' },
  { icon: TrendingUp, label: '300+ on LeetCode', date: 'Mid 2025', color: '#00d4ff' },
  { icon: Flame, label: '100-Day Streak', date: 'Late 2025', color: '#ff6b6b' },
  { icon: Award, label: '600+ Total Solved', date: '2026', color: '#00ff88' },
]

export default function CP() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="cp" className="py-24 px-6 relative" ref={ref}>
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32"
          style={{ background: 'linear-gradient(to bottom, transparent, #00d4ff, transparent)' }}
        />
      </div>

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-6"
        >
          <p className="section-tag mb-3">03 / Competitive Programming</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white">
            Coding <span className="text-[#00d4ff]">Stats</span>
          </h2>
        </motion.div>

        {/* Big number hero */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="glass-strong rounded-2xl border border-[#00d4ff]/30 p-8 mb-10 text-center relative overflow-hidden"
        >
          <div
            className="absolute inset-0 opacity-20"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(0,212,255,0.2) 0%, transparent 70%)',
            }}
          />
          <div className="relative z-10">
            <div className="font-display text-7xl md:text-9xl font-black text-[#00d4ff] glow-text">
              <Counter target={600} suffix="+" />
            </div>
            <div className="font-mono text-xs tracking-[0.4em] text-[#4a6080] uppercase mt-2">
              Problems Solved Across All Platforms
            </div>
            <div className="flex items-center justify-center gap-2 mt-4">
              <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#00d4ff]" />
              <Trophy size={14} className="text-[#ffa500]" />
              <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#00d4ff]" />
            </div>
          </div>
        </motion.div>

        {/* Platform cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {platforms.map(({ name, icon: Icon, color, glow, stats, badge, badgeColor }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.15 }}
              whileHover={{ y: -6, boxShadow: `0 20px 60px ${glow}` }}
              className="glass card-hover rounded-2xl border border-[#1a2740] p-6 relative overflow-hidden"
            >
              {/* Corner glow */}
              <div
                className="absolute top-0 right-0 w-24 h-24 rounded-full"
                style={{
                  background: `radial-gradient(circle, ${color}20 0%, transparent 70%)`,
                  transform: 'translate(30%, -30%)',
                }}
              />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ background: `${color}15`, border: `1px solid ${color}40` }}
                    >
                      <Icon size={18} style={{ color }} />
                    </div>
                    <span className="font-display text-sm font-bold text-white">{name}</span>
                  </div>
                  <span
                    className="font-mono text-[9px] tracking-widest px-2 py-1 rounded-full uppercase"
                    style={{ background: `${badgeColor}15`, color: badgeColor, border: `1px solid ${badgeColor}30` }}
                  >
                    {badge}
                  </span>
                </div>

                <div className="space-y-3">
                  {stats.map(({ label, value, suffix, special }) => (
                    <div key={label} className="flex justify-between items-center">
                      <span className="font-mono text-xs text-[#4a6080]">{label}</span>
                      <span
                        className="font-display text-base font-bold stat-number"
                        style={{ color }}
                      >
                        {special || <><Counter target={value} suffix={suffix} /></>}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Milestones */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          className="glass rounded-2xl border border-[#1a2740] p-6"
        >
          <h3 className="font-mono text-xs tracking-widest text-[#4a6080] uppercase mb-6">
            Growth Milestones
          </h3>
          <div className="flex flex-wrap gap-4">
            {milestones.map(({ icon: Icon, label, date, color }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="flex items-center gap-3 glass px-4 py-3 rounded-xl border border-[#1a2740]"
              >
                <Icon size={14} style={{ color }} />
                <div>
                  <div className="font-display text-xs font-bold text-white">{label}</div>
                  <div className="font-mono text-[10px] text-[#4a6080]">{date}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
