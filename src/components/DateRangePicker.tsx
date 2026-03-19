import { useState } from 'react'

type Props = {
  from: string
  to: string
  onChange: (from: string, to: string) => void
}

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']
const DAYS = ['Mo','Tu','We','Th','Fr','Sa','Su']

function pad(n: number) { return String(n).padStart(2, '0') }
function toStr(d: Date) { return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}` }
function parseLocal(s: string) { const [y,m,d] = s.split('-').map(Number); return new Date(y, m-1, d) }

export default function DateRangePicker({ from, to, onChange }: Props) {
  const today = new Date(); today.setHours(0,0,0,0)
  const [viewYear, setViewYear] = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth())
  const [hovered, setHovered] = useState<string>('')

  const firstDay = new Date(viewYear, viewMonth, 1)
  const lastDay  = new Date(viewYear, viewMonth + 1, 0)
  const startPad = (firstDay.getDay() + 6) % 7   // Mon-first offset

  const cells: (Date | null)[] = []
  const totalCells = Math.ceil((startPad + lastDay.getDate()) / 7) * 7
  for (let i = 0; i < totalCells; i++) {
    const n = i - startPad + 1
    cells.push(n < 1 || n > lastDay.getDate() ? null : new Date(viewYear, viewMonth, n))
  }

  const prevMonth = () => viewMonth === 0 ? (setViewYear(y=>y-1), setViewMonth(11)) : setViewMonth(m=>m-1)
  const nextMonth = () => viewMonth === 11 ? (setViewYear(y=>y+1), setViewMonth(0)) : setViewMonth(m=>m+1)

  const handleDay = (d: Date) => {
    const s = toStr(d)
    if (!from || (from && to)) {
      onChange(s, ''); return
    }
    if (s <= from) { onChange(s, ''); return }
    onChange(from, s)
  }

  const isFrom    = (d: Date) => from && toStr(d) === from
  const isTo      = (d: Date) => to   && toStr(d) === to
  const previewTo = from && !to && hovered && hovered > from ? hovered : to

  const isInRange = (d: Date) => {
    if (!from) return false
    const s = toStr(d)
    const end = previewTo
    return end ? s > from && s < end : false
  }
  const isPast = (d: Date) => d < today
  const isToday = (d: Date) => toStr(d) === toStr(today)

  const btn = (onClick: () => void, children: React.ReactNode) => (
    <button onClick={onClick} style={{
      background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)',
      borderRadius: '8px', width: '28px', height: '28px', display: 'flex', alignItems: 'center',
      justifyContent: 'center', cursor: 'pointer', color: 'rgba(255,255,255,0.7)', flexShrink: 0,
    }}>
      {children}
    </button>
  )

  return (
    <div>
      {/* Month nav */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        {btn(prevMonth, (
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        ))}
        <span style={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 700, fontSize: '16px', color: '#fff', letterSpacing: '0.02em' }}>
          {MONTHS[viewMonth]} {viewYear}
        </span>
        {btn(nextMonth, (
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        ))}
      </div>

      {/* Day-of-week headers */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', marginBottom: '4px' }}>
        {DAYS.map(d => (
          <div key={d} style={{ textAlign: 'center', fontFamily: 'Inter, sans-serif', fontSize: '9px', color: 'rgba(255,255,255,0.22)', padding: '3px 0', letterSpacing: '0.08em' }}>
            {d}
          </div>
        ))}
      </div>

      {/* Day grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '2px' }}>
        {cells.map((d, i) => {
          if (!d) return <div key={i} />
          const past    = isPast(d)
          const start   = isFrom(d)
          const end     = isTo(d)
          const inRange = isInRange(d)
          const tod     = isToday(d)
          const str     = toStr(d)

          const isEndPreview = previewTo && str === previewTo && !to

          let bg = 'transparent'
          if (start || end) bg = '#ffffff'
          else if (isEndPreview) bg = 'rgba(255,255,255,0.22)'
          else if (inRange) bg = 'rgba(255,255,255,0.08)'

          let color = 'rgba(255,255,255,0.75)'
          if (start || end) color = '#0f0f0f'
          else if (past) color = 'rgba(255,255,255,0.14)'
          else if (isEndPreview) color = 'rgba(255,255,255,0.9)'

          return (
            <button
              key={i}
              disabled={past}
              onClick={() => !past && handleDay(d)}
              onMouseEnter={() => setHovered(str)}
              onMouseLeave={() => setHovered('')}
              style={{
                position: 'relative',
                height: '34px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                borderRadius: start || end ? '8px' : inRange || isEndPreview ? '0' : '8px',
                borderTopLeftRadius:  (start || (!from && inRange)) ? '8px' : inRange ? '0' : '8px',
                borderBottomLeftRadius: (start || (!from && inRange)) ? '8px' : inRange ? '0' : '8px',
                borderTopRightRadius:  (end || isEndPreview) ? '8px' : inRange ? '0' : '8px',
                borderBottomRightRadius: (end || isEndPreview) ? '8px' : inRange ? '0' : '8px',
                background: bg,
                color,
                fontFamily: 'Inter, sans-serif',
                fontSize: '12px',
                fontWeight: start || end ? 700 : 400,
                border: tod && !start && !end ? '1px solid rgba(255,255,255,0.22)' : '1px solid transparent',
                cursor: past ? 'default' : 'pointer',
                transition: 'background 0.1s',
              }}
            >
              {d.getDate()}
            </button>
          )
        })}
      </div>

      {/* Selected range summary */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '14px', paddingTop: '14px', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
        <div style={{ flex: 1 }}>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '8px', textTransform: 'uppercase', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.28)', marginBottom: '3px' }}>Pick-up</p>
          <p style={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 700, fontSize: '15px', color: from ? '#fff' : 'rgba(255,255,255,0.22)', letterSpacing: '-0.01em' }}>
            {from ? parseLocal(from).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Select date'}
          </p>
        </div>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.20)" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6-6m6 6l-6 6" />
        </svg>
        <div style={{ flex: 1, textAlign: 'right' }}>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '8px', textTransform: 'uppercase', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.28)', marginBottom: '3px' }}>Return</p>
          <p style={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 700, fontSize: '15px', color: to ? '#fff' : 'rgba(255,255,255,0.22)', letterSpacing: '-0.01em' }}>
            {to ? parseLocal(to).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Select date'}
          </p>
        </div>
      </div>
    </div>
  )
}
