'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Github, ExternalLink, FolderOpen } from 'lucide-react'

const projects = [
  {
    number: '01',
    title: 'Student Management System',
    description:
      'A comprehensive student records management system built with OOP principles. Supports full CRUD operations — add, delete, update, and display student records with clean menu-driven interface.',
    tech: ['C++', 'OOP', 'File I/O', 'Data Structures'],
    github: 'https://github.com/SAAIANIRUDH-S',
    color: '#00d4ff',
    highlight: 'OOP Focused',
  },
  {
    number: '02',
    title: 'Library Management System',
    description:
      'A feature-rich library management application managing books, members, and transactions. Implements book issuing and returning workflows with record tracking using object-oriented C++.',
    tech: ['C++', 'OOP', 'Linked Lists', 'File Handling'],
    github: 'https://github.com/SAAIANIRUDH-S',
    color: '#7b5ea7',
    highlight: 'Data Flow Design',
  },
  {
    number: '03',
    title: 'Retail Frontend Website',
    description:
      'A fully responsive retail product listing frontend with modern UI/UX. Features dynamic product cards, category filters, and mobile-first design for seamless multi-device experience.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
    github: 'https://github.com/SAAIANIRUDH-S',
    color: '#00ff88',
    highlight: 'Full Responsive',
  },
]

export default function Projects() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="projects" className="py-24 px-6 relative" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-16"
        >
          <p className="section-tag mb-3">05 / Projects</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white">
            Built <span className="text-[#00d4ff]">Projects</span>
          </h2>
          <p className="font-body text-sm text-[#4a6080] mt-3 max-w-xl">
            Real-world applications demonstrating problem decomposition, clean architecture, and applied algorithms.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {projects.map(({ number, title, description, tech, github, color, highlight }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15 }}
              whileHover={{ y: -8 }}
              className="group relative glass rounded-2xl border border-[#1a2740] overflow-hidden flex flex-col"
              style={{
                transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
              }}
            >
              {/* Top border accent */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
              />

              {/* Glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: `radial-gradient(ellipse at top right, ${color}08 0%, transparent 60%)`,
                }}
              />

              <div className="p-6 flex flex-col flex-1 relative z-10">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <FolderOpen size={18} style={{ color }} />
                    <span
                      className="font-display text-xs font-bold"
                      style={{ color }}
                    >
                      {number}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className="font-mono text-[9px] tracking-widest px-2 py-1 rounded-full uppercase"
                      style={{ background: `${color}15`, color, border: `1px solid ${color}30` }}
                    >
                      {highlight}
                    </span>
                    <a
                      href={github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#4a6080] hover:text-white transition-colors duration-200"
                    >
                      <Github size={16} />
                    </a>
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-display text-base font-bold text-white mb-3 leading-tight">
                  {title}
                </h3>

                {/* Description */}
                <p className="font-body text-xs text-[#4a6080] leading-relaxed mb-5 flex-1">
                  {description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-1.5">
                  {tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[10px] px-2 py-0.5 rounded"
                      style={{
                        background: `${color}08`,
                        border: `1px solid ${color}25`,
                        color,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View all button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          className="flex justify-center"
        >
          <motion.a
            href="https://github.com/SAAIANIRUDH-S"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0,212,255,0.2)' }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 font-display text-xs tracking-widest px-8 py-3.5 rounded border border-[#1a2740] text-[#c8d8f0] hover:border-[#00d4ff] hover:text-[#00d4ff] transition-all duration-300 uppercase"
          >
            <Github size={16} />
            View All Projects on GitHub
            <ExternalLink size={12} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
