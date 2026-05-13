'use client'
import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ChevronDown, Terminal } from 'lucide-react'

const roles = [
  'Aspiring Software Developer',
  'DSA Problem Solver',
  'Competitive Programmer',
  'Full Stack Learner',
  '600+ Challenges Solved',
]

function TypedText() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)
  const timeout = useRef<NodeJS.Timeout>()

  useEffect(() => {
    const current = roles[roleIdx]
    if (!deleting) {
      if (displayed.length < current.length) {
        timeout.current = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60)
      } else {
        timeout.current = setTimeout(() => setDeleting(true), 2000)
      }
    } else {
      if (displayed.length > 0) {
        timeout.current = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35)
      } else {
        setDeleting(false)
        setRoleIdx((i) => (i + 1) % roles.length)
      }
    }
    return () => clearTimeout(timeout.current)
  }, [displayed, deleting, roleIdx])

  return (
    <span className="text-[#00d4ff]">
      {displayed}
      <span className="typing-cursor text-[#00d4ff]">|</span>
    </span>
  )
}

// Animated floating particles
function Particles() {
  const particles = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 0.5,
    duration: Math.random() * 10 + 8,
    delay: Math.random() * 5,
  }))

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-[#00d4ff]"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            opacity: 0.3,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.1, 0.5, 0.1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg"
    >
      {/* Radial glow background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(0,212,255,0.06) 0%, rgba(123,94,167,0.04) 40%, transparent 70%)',
          }}
        />
        <div
          className="absolute top-0 right-0 w-[400px] h-[400px]"
          style={{
            background: 'radial-gradient(circle, rgba(0,255,136,0.04) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Scan line */}
      <div className="scan-line" />

      <Particles />

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Terminal tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 mb-8 glass px-4 py-2 rounded-full border border-[#1a2740]"
        >
          <Terminal size={12} className="text-[#00ff88]" />
          <span className="font-mono text-xs text-[#00ff88] tracking-widest">
            AVAILABLE FOR OPPORTUNITIES
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] animate-pulse" />
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-4 leading-none"
        >
          <span className="gradient-text-blue">SAAI</span>
          <span className="text-white">ANIRUDH</span>
          <br />
          <span className="text-[#1a2740] text-3xl md:text-4xl font-light tracking-[0.4em]">
            S
          </span>
        </motion.h1>

        {/* Typing role */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="font-body text-lg md:text-xl font-light mb-6 h-8 flex items-center justify-center"
        >
          <TypedText />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="font-mono text-xs md:text-sm text-[#4a6080] tracking-widest uppercase mb-10 max-w-md mx-auto"
        >
          "Consistency-driven problem solver with 600+ coding challenges solved"
        </motion.p>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="flex items-center justify-center gap-6 md:gap-12 mb-10 flex-wrap"
        >
          {[
            { value: '600+', label: 'Problems Solved', color: '#00d4ff' },
            { value: '1438', label: 'LeetCode Rating', color: '#7b5ea7' },
            { value: '100', label: 'Day Diamond Streak', color: '#00ff88' },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div
                className="font-display text-2xl md:text-3xl font-bold"
                style={{ color: s.color, textShadow: `0 0 20px ${s.color}60` }}
              >
                {s.value}
              </div>
              <div className="font-mono text-[10px] tracking-widest text-[#4a6080] uppercase mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0,212,255,0.4)' }}
            whileTap={{ scale: 0.95 }}
            className="font-display text-xs tracking-widest px-8 py-3.5 rounded border border-[#00d4ff] bg-[#00d4ff] text-black font-bold uppercase hover:bg-transparent hover:text-[#00d4ff] transition-all duration-300"
          >
            View Projects
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="font-display text-xs tracking-widest px-8 py-3.5 rounded border border-[#1a2740] text-[#c8d8f0] hover:border-[#00d4ff] hover:text-[#00d4ff] transition-all duration-300 uppercase"
          >
            Contact Me
          </motion.a>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="flex items-center justify-center gap-6"
        >
          {[
            { href: 'https://github.com/SAAIANIRUDH-S', icon: Github, label: 'GitHub' },
            { href: 'https://www.linkedin.com/in/saaianirudh-s/', icon: Linkedin, label: 'LinkedIn' },
            { href: 'mailto:saaianirudhs@gmail.com', icon: Mail, label: 'Email' },
          ].map(({ href, icon: Icon, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, color: '#00d4ff' }}
              className="text-[#4a6080] hover:text-[#00d4ff] transition-colors duration-200"
              aria-label={label}
            >
              <Icon size={20} />
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[10px] tracking-widest text-[#4a6080] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={16} className="text-[#00d4ff]" />
        </motion.div>
      </motion.div>
    </section>
  )
}
