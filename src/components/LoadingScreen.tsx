import { useEffect, useState } from 'react'

export default function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    // Animate progress bar to 100% over ~2s
    const start = performance.now()
    const duration = 2000

    const tick = (now: number) => {
      const elapsed = now - start
      const p = Math.min((elapsed / duration) * 100, 100)
      setProgress(p)

      if (p < 100) {
        requestAnimationFrame(tick)
      } else {
        // Hold briefly, then fade out
        setTimeout(() => {
          setFading(true)
          setTimeout(onDone, 700)
        }, 200)
      }
    }

    requestAnimationFrame(tick)
  }, [onDone])

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        background: '#080808',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: fading ? 0 : 1,
        transition: 'opacity 0.7s ease',
        pointerEvents: fading ? 'none' : 'all',
      }}
    >
      {/* Logo mark */}
      <div style={{ marginBottom: '40px' }}>
        <svg width="42" height="32" viewBox="0 0 36 28" fill="none">
          <path d="M2 14L10 4H18L10 14L18 24H10L2 14Z" fill="#ffffff" />
          <path d="M18 4H26L34 14L26 24H18L26 14L18 4Z" fill="#ffffff" fillOpacity="0.30" />
        </svg>
      </div>

      {/* Brand name */}
      <div
        style={{
          fontFamily: '"Barlow Condensed", sans-serif',
          fontWeight: 900,
          fontSize: '13px',
          textTransform: 'uppercase',
          letterSpacing: '0.38em',
          color: 'rgba(255,255,255,0.85)',
          marginBottom: '52px',
        }}
      >
        Luxury Rentals
      </div>

      {/* Progress track */}
      <div
        style={{
          width: '160px',
          height: '1px',
          background: 'rgba(255,255,255,0.10)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: '#ffffff',
            transformOrigin: 'left',
            transform: `scaleX(${progress / 100})`,
            transition: 'transform 0.05s linear',
          }}
        />
      </div>

      {/* Percentage */}
      <div
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '9px',
          letterSpacing: '0.18em',
          color: 'rgba(255,255,255,0.25)',
          marginTop: '14px',
        }}
      >
        {Math.round(progress)}%
      </div>
    </div>
  )
}
