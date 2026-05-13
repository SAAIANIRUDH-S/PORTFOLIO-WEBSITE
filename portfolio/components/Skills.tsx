'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const languages = [
  { name: 'C++', level: 88 },
  { name: 'C', level: 82 },
  { name: 'Java', level: 70 },
  { name: 'Python', level: 72 },
  { name: 'JavaScript', level: 68 },
]

const categories = [
  {
    title: 'Languages',
    color: '#00d4ff',
    items: ['C', 'C++', 'Java', 'Python'],
  },
  {
    title: 'Web Development',
    color: '#7b5ea7',
    items: ['HTML', 'CSS', 'JavaScript', 'Node.js'],
  },
  {
    title: 'Database',
    color: '#00ff88',
    items: ['MySQL'],
  },
  {
    title: 'Core CS Concepts',
    color: '#ff6b6b',
    items: ['Data Structures & Algorithms', 'OOP', 'DBMS'],
  },
  {
    title: 'Tools & Platforms',
    color: '#ffd166',
    items: ['Git', 'GitHub', 'VS Code'],
  },
  {
    title: 'Additional',
    color: '#a8dadc',
    items: ['Android Dev (Basic)', 'Kotlin'],
  },
]

export default function Skills() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="skills" className="py-24 px-6 relative bg-[#020409]" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-16"
        >
          <p className="section-tag mb-3">02 / Skills</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white">
            Tech <span className="text-[#00d4ff]">Arsenal</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Proficiency bars */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <h3 className="font-mono text-xs tracking-widest text-[#4a6080] uppercase mb-6">
              Language Proficiency
            </h3>
            <div className="space-y-5">
              {languages.map(({ name, level }, i) => (
                <div key={name}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-mono text-sm text-[#c8d8f0]">{name}</span>
                    <span className="font-mono text-xs text-[#00d4ff]">{level}%</span>
                  </div>
                  <div className="h-1.5 bg-[#1a2740] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${level}%` } : {}}
                      transition={{ duration: 1.2, delay: 0.3 + i * 0.1, ease: 'easeOut' }}
                      className="skill-bar-inner"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Skill categories */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 gap-4"
          >
            {categories.map(({ title, color, items }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 15 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.08 }}
                className="glass card-hover p-4 rounded-xl border border-[#1a2740]"
              >
                <div
                  className="font-mono text-[10px] tracking-widest uppercase mb-3"
                  style={{ color }}
                >
                  {title}
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-xs px-2 py-1 rounded text-[#c8d8f0]"
                      style={{
                        background: `${color}10`,
                        border: `1px solid ${color}30`,
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
