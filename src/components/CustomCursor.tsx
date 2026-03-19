import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    // Hide default cursor globally
    document.documentElement.style.cursor = 'none'

    let mouseX = 0
    let mouseY = 0
    let ringX = 0
    let ringY = 0
    let raf: number

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouseX}px, ${mouseY}px)`
      }
    }

    // Smooth lag for the ring
    const animate = () => {
      ringX += (mouseX - ringX) * 0.12
      ringY += (mouseY - ringY) * 0.12
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX}px, ${ringY}px)`
      }
      raf = requestAnimationFrame(animate)
    }

    const onEnter = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      if (t.closest('button, a, [role="button"]')) setHovering(true)
    }
    const onLeave = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      if (t.closest('button, a, [role="button"]')) setHovering(false)
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onEnter)
    window.addEventListener('mouseout', onLeave)
    raf = requestAnimationFrame(animate)

    return () => {
      document.documentElement.style.cursor = ''
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onEnter)
      window.removeEventListener('mouseout', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      {/* Inner dot — snaps instantly to cursor */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[999999]"
        style={{
          width: hovering ? '10px' : '6px',
          height: hovering ? '10px' : '6px',
          marginLeft: hovering ? '-5px' : '-3px',
          marginTop: hovering ? '-5px' : '-3px',
          background: '#ffffff',
          borderRadius: '50%',
          transition: 'width 0.2s, height 0.2s, margin 0.2s',
          willChange: 'transform',
        }}
      />

      {/* Outer ring — follows with lag */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[999998]"
        style={{
          width: hovering ? '48px' : '32px',
          height: hovering ? '48px' : '32px',
          marginLeft: hovering ? '-24px' : '-16px',
          marginTop: hovering ? '-24px' : '-16px',
          border: hovering ? '1px solid rgba(255,255,255,0.9)' : '1px solid rgba(255,255,255,0.45)',
          borderRadius: '50%',
          transition: 'width 0.25s, height 0.25s, margin 0.25s, border-color 0.25s',
          willChange: 'transform',
        }}
      />
    </>
  )
}
