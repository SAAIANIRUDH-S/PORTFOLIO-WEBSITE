'use client'
import { useEffect, useState } from 'react'

export default function Cursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [ringPos, setRingPos] = useState({ x: 0, y: 0 })
  const [clicking, setClicking] = useState(false)

  useEffect(() => {
    let ringX = 0, ringY = 0
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY })
    }
    const animate = () => {
      setRingPos(prev => {
        ringX += (pos.x - ringX) * 0.12
        ringY += (pos.y - ringY) * 0.12
        return { x: ringX, y: ringY }
      })
      requestAnimationFrame(animate)
    }
    window.addEventListener('mousemove', move)
    window.addEventListener('mousedown', () => setClicking(true))
    window.addEventListener('mouseup', () => setClicking(false))
    animate()
    return () => window.removeEventListener('mousemove', move)
  }, [pos.x, pos.y])

  return (
    <>
      <div
        className="cursor"
        style={{
          left: pos.x,
          top: pos.y,
          width: clicking ? '8px' : '12px',
          height: clicking ? '8px' : '12px',
        }}
      />
      <div
        className="cursor-ring"
        style={{
          left: ringPos.x,
          top: ringPos.y,
          width: clicking ? '24px' : '36px',
          height: clicking ? '24px' : '36px',
        }}
      />
    </>
  )
}
