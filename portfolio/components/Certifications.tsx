'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, CheckCircle } from 'lucide-react'

const certifications = [
  {
    title: 'Java Programming',
    issuer: 'CodeGalatta',
    color: '#ffa500',
    icon: '☕',
  },
  {
    title: 'C++ Programming',
    issuer: 'CodeGalatta',
    color: '#00d4ff',
    icon: '⚡',
  },
  {
    title: 'Python Programming',
    issuer: 'CodeGalatta',
    color: '#7b5ea7',
    icon: '🐍',
  },
  {
    title: 'C Programming',
    issuer: 'CodeGalatta',
    color: '#00ff88',
    icon: '🔧',
  },
  {
    title: 'Python Essentials I',
    issuer: 'Cisco',
    color: '#ff6b6b',
    icon: '🌐',
  },
]

export default function Certifications() {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true })

  return (
    <section id="certifications" className="py-24 px-6 relative bg-[#020409]" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-16"
        >
          <p className="section-tag mb-3">06 / Certifications</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white">
            Verified <span className="text-[#00d4ff]">Skills</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map(({ title, issuer, color, icon }, i) => (
            <motion.div
              key={title + issuer}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.1 }}
              whileHover={{ y: -4, boxShadow: `0 15px 40px ${color}20` }}
              className="glass card-hover rounded-xl border border-[#1a2740] p-5 relative overflow-hidden"
            >
              <div
                className="absolute top-0 left-0 w-full h-0.5"
                style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
              />
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: `${color}10`, border: `1px solid ${color}30` }}
                >
                  {icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="font-display text-sm font-bold text-white">{title}</div>
                    <CheckCircle size={14} style={{ color }} className="flex-shrink-0" />
                  </div>
                  <div
                    className="font-mono text-[10px] tracking-widest uppercase"
                    style={{ color }}
                  >
                    {issuer}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
