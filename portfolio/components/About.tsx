'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { MapPin, Calendar, GraduationCap, Target, Zap, BookOpen } from 'lucide-react'

const highlights = [
  { icon: Target, label: 'Problem Solver', desc: '600+ coding challenges across multiple platforms' },
  { icon: Zap, label: 'Fast Learner', desc: 'Consistent growth from fundamentals to advanced DSA' },
  { icon: BookOpen, label: 'Contest Active', desc: '26+ rated contests on LeetCode and CodeChef' },
]

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <section id="about" className="py-24 px-6 relative" ref={ref}>
      {/* Decorative lines */}
      <div className="absolute left-0 top-1/2 w-24 h-px bg-gradient-to-r from-[#00d4ff] to-transparent" />
      <div className="absolute right-0 top-1/2 w-24 h-px bg-gradient-to-l from-[#7b5ea7] to-transparent" />

      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="section-tag mb-3">01 / About</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white">
            Who I <span className="text-[#00d4ff]">Am</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="space-y-5 text-[#c8d8f0] font-body text-base leading-relaxed">
              <p>
                I'm <span className="text-white font-semibold">SAAIANIRUDH S</span>, an aspiring software developer 
                pursuing B.E. Computer Science at <span className="text-[#00d4ff]">Chennai Institute of Technology</span>. 
                My journey in coding is defined by one thing: relentless consistency.
              </p>
              <p>
                With over <span className="text-[#00ff88] font-semibold">600+ problems solved</span> across LeetCode, 
                CodeChef, and HackerRank, I've developed a strong intuition for Data Structures & Algorithms — the 
                backbone of every great software system.
              </p>
              <p>
                I believe that discipline is what separates dreamers from builders. Whether it's a 100-day streak 
                on CodeChef, showing up for coding contests, or shipping real projects — I'm in it for the long game.
              </p>
              <p>
                Currently gaining hands-on experience through internships at 
                <span className="text-[#00d4ff]"> Cognifyz Technologies</span> and 
                <span className="text-[#7b5ea7]"> CodeAlpha</span>, while actively contributing to the 
                <span className="text-[#00ff88]"> Google Developers Group</span> community.
              </p>
            </div>

            {/* Location / Education pills */}
            <div className="mt-8 flex flex-wrap gap-3">
              <div className="flex items-center gap-2 glass px-3 py-2 rounded-full text-xs font-mono text-[#4a6080]">
                <MapPin size={12} className="text-[#00d4ff]" />
                Chennai, Tamil Nadu
              </div>
              <div className="flex items-center gap-2 glass px-3 py-2 rounded-full text-xs font-mono text-[#4a6080]">
                <GraduationCap size={12} className="text-[#00d4ff]" />
                B.E. CSE 2025–2029
              </div>
              <div className="flex items-center gap-2 glass px-3 py-2 rounded-full text-xs font-mono text-[#00ff88]">
                <Calendar size={12} />
                CGPA: 7.96
              </div>
            </div>
          </motion.div>

          {/* Highlights column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="space-y-4"
          >
            {highlights.map(({ icon: Icon, label, desc }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                className="glass card-hover p-5 rounded-xl border border-[#1a2740] flex gap-4 items-start"
              >
                <div className="w-10 h-10 rounded-lg bg-[#00d4ff]/10 border border-[#00d4ff]/30 flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-[#00d4ff]" />
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-white mb-1">{label}</div>
                  <div className="font-body text-sm text-[#4a6080]">{desc}</div>
                </div>
              </motion.div>
            ))}

            {/* Education card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="glass-strong p-5 rounded-xl border border-[#00d4ff]/20 animated-border mt-2"
            >
              <div className="flex items-center gap-3 mb-3">
                <GraduationCap size={16} className="text-[#00d4ff]" />
                <span className="font-mono text-xs tracking-widest text-[#00d4ff] uppercase">Education</span>
              </div>
              <div className="font-display text-sm font-bold text-white">
                Chennai Institute of Technology
              </div>
              <div className="font-body text-xs text-[#4a6080] mt-1">
                Bachelor of Engineering — Computer Science
              </div>
              <div className="flex items-center justify-between mt-3">
                <span className="font-mono text-xs text-[#4a6080]">2025 → 2029</span>
                <span className="font-display text-sm font-bold text-[#00ff88]">CGPA: 7.96</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
