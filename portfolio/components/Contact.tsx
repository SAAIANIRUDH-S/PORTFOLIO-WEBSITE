'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'
import { Mail, Github, Linkedin, Send, MapPin, Check } from 'lucide-react'

export default function Contact() {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true })
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, integrate with EmailJS or similar
    setSent(true)
    setTimeout(() => setSent(false), 4000)
    setForm({ name: '', email: '', message: '' })
  }

  const contacts = [
    {
      icon: Mail,
      label: 'Email',
      value: 'saaianirudhs@gmail.com',
      href: 'mailto:saaianirudhs@gmail.com',
      color: '#00d4ff',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'SAAIANIRUDH-S',
      href: 'https://github.com/SAAIANIRUDH-S',
      color: '#c8d8f0',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'saaianirudh-s',
      href: 'https://www.linkedin.com/in/saaianirudh-s/',
      color: '#0077b5',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Chennai, Tamil Nadu, India',
      href: '#',
      color: '#7b5ea7',
    },
  ]

  return (
    <section id="contact" className="py-24 px-6 relative" ref={ref}>
      {/* Glowing bottom accent */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-[#00d4ff] to-transparent" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-16"
        >
          <p className="section-tag mb-3">07 / Contact</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white">
            Get In <span className="text-[#00d4ff]">Touch</span>
          </h2>
          <p className="font-body text-sm text-[#4a6080] mt-3 max-w-md">
            Open to internship opportunities, collaborative projects, and conversations about tech. Let's connect!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            {contacts.map(({ icon: Icon, label, value, href, color }, i) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                whileHover={{ x: 6 }}
                className="flex items-center gap-4 glass p-4 rounded-xl border border-[#1a2740] hover:border-[#1a2740] group transition-all duration-200"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${color}15`, border: `1px solid ${color}40` }}
                >
                  <Icon size={16} style={{ color }} />
                </div>
                <div>
                  <div className="font-mono text-[10px] tracking-widest text-[#4a6080] uppercase">{label}</div>
                  <div
                    className="font-body text-sm group-hover:text-white transition-colors"
                    style={{ color }}
                  >
                    {value}
                  </div>
                </div>
              </motion.a>
            ))}

            {/* Resume download */}
            <motion.a
              href="/resume.pdf"
              download
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.7 }}
              whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(0,212,255,0.3)' }}
              className="flex items-center justify-center gap-3 w-full py-4 rounded-xl border border-[#00d4ff] text-[#00d4ff] font-display text-xs tracking-widest uppercase hover:bg-[#00d4ff] hover:text-black transition-all duration-300 mt-4"
            >
              <Send size={14} />
              Download Resume
            </motion.a>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="glass-strong rounded-2xl border border-[#1a2740] p-6"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="font-mono text-[10px] tracking-widest text-[#4a6080] uppercase block mb-2">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full bg-[#020409] border border-[#1a2740] rounded-lg px-4 py-3 text-sm text-[#c8d8f0] font-body placeholder-[#4a6080] focus:outline-none focus:border-[#00d4ff] transition-colors duration-200"
                />
              </div>
              <div>
                <label className="font-mono text-[10px] tracking-widest text-[#4a6080] uppercase block mb-2">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="your@email.com"
                  className="w-full bg-[#020409] border border-[#1a2740] rounded-lg px-4 py-3 text-sm text-[#c8d8f0] font-body placeholder-[#4a6080] focus:outline-none focus:border-[#00d4ff] transition-colors duration-200"
                />
              </div>
              <div>
                <label className="font-mono text-[10px] tracking-widest text-[#4a6080] uppercase block mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Your message..."
                  className="w-full bg-[#020409] border border-[#1a2740] rounded-lg px-4 py-3 text-sm text-[#c8d8f0] font-body placeholder-[#4a6080] focus:outline-none focus:border-[#00d4ff] transition-colors duration-200 resize-none"
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(0,212,255,0.3)' }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3.5 rounded-lg font-display text-xs tracking-widest uppercase flex items-center justify-center gap-2 transition-all duration-300"
                style={{
                  background: sent ? '#00ff88' : 'linear-gradient(135deg, #00d4ff, #7b5ea7)',
                  color: sent ? '#020409' : '#020409',
                }}
              >
                {sent ? (
                  <>
                    <Check size={14} />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
