'use client'
import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-[#1a2740]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-mono text-xs text-[#4a6080]">
          © 2026 <span className="text-[#00d4ff]">SAAIANIRUDH S</span> — Built with Next.js & Framer Motion
        </div>
        <div className="font-mono text-xs text-[#4a6080]">
          Chennai, Tamil Nadu, India
        </div>
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] animate-pulse" />
          <span className="font-mono text-[10px] text-[#00ff88] tracking-widest">
            OPEN TO OPPORTUNITIES
          </span>
        </div>
      </div>
    </footer>
  )
}
