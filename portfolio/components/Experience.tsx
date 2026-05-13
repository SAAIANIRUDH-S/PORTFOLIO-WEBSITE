'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Briefcase, ExternalLink } from 'lucide-react'

const experiences = [
  {
    role: 'Web Development Intern',
    company: 'Cognifyz Technologies',
    period: 'Jan 2026 – Present',
    type: 'Internship',
    color: '#00d4ff',
    points: [
      'Built responsive websites using HTML, CSS, JavaScript',
      'Developed UI components with cross-browser compatibility',
      'Implemented modern web design principles and best practices',
    ],
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    role: 'C++ Programming Intern',
    company: 'CodeAlpha',
    period: 'Jan 2026 – Present',
    type: 'Internship',
    color: '#7b5ea7',
    points: [
      'Strengthened C++ programming fundamentals',
      'Solved complex DSA problems and implemented algorithms',
      'Applied OOP concepts to build structured programs',
    ],
    tags: ['C++', 'DSA', 'OOP'],
  },
  {
    role: 'Android Developer Intern (Virtual)',
    company: 'EduSkills Academy',
    period: 'Oct 2025 – Dec 2025',
    type: 'Virtual Internship',
    color: '#00ff88',
    points: [
      'Worked on Android activities, layouts, and app workflows',
      'Developed UI components using XML and Kotlin',
      'Built and tested functional Android applications',
    ],
    tags: ['Android', 'Kotlin', 'XML'],
  },
  {
    role: 'Technical Team Member',
    company: 'Google Developers Group',
    period: 'Nov 2025 – Present',
    type: 'Community',
    color: '#ff6b6b',
    points: [
      'Active involvement in technical community and events',
      'Collaborated with developers on workshops and sessions',
      'Contributed to organizing and running tech events',
    ],
    tags: ['Community', 'Events', 'Collaboration'],
  },
]

export default function Experience() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="experience" className="py-24 px-6 relative bg-[#020409]" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-16"
        >
          <p className="section-tag mb-3">04 / Experience</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white">
            Work <span className="text-[#00d4ff]">History</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#00d4ff] via-[#7b5ea7] to-transparent transform md:-translate-x-1/2" />

          <div className="space-y-10">
            {experiences.map(({ role, company, period, type, color, points, tags }, i) => (
              <motion.div
                key={company}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.15 }}
                className={`relative flex ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 items-start`}
              >
                {/* Timeline dot */}
                <div
                  className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full border-2 transform -translate-x-1/2 mt-6 z-10"
                  style={{
                    borderColor: color,
                    backgroundColor: color,
                    boxShadow: `0 0 10px ${color}`,
                  }}
                />

                {/* Card */}
                <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="glass card-hover rounded-2xl border border-[#1a2740] p-5 relative overflow-hidden"
                  >
                    {/* Color strip */}
                    <div
                      className="absolute top-0 left-0 right-0 h-0.5"
                      style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
                    />

                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <div className="font-display text-sm font-bold text-white mb-0.5">{role}</div>
                        <div className="font-body text-xs text-[#4a6080]">{company}</div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div
                          className="font-mono text-[9px] tracking-widest px-2 py-1 rounded-full uppercase mb-1"
                          style={{ background: `${color}15`, color, border: `1px solid ${color}30` }}
                        >
                          {type}
                        </div>
                        <div className="font-mono text-[10px] text-[#4a6080]">{period}</div>
                      </div>
                    </div>

                    <ul className="space-y-1.5 mb-3">
                      {points.map((point) => (
                        <li key={point} className="flex gap-2 text-xs text-[#c8d8f0] font-body">
                          <span style={{ color }}>›</span>
                          {point}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5">
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[10px] px-2 py-0.5 rounded"
                          style={{ background: `${color}10`, color, border: `1px solid ${color}25` }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
