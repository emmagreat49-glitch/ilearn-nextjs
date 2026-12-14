import { card, colors, gradientBrand, label } from '../_lib/theme'
import { mockWeekdays, mockWeeklyMinutes } from '../_lib/mockData'

export function ActivityChart({ loaded }: { loaded: boolean }) {
  const max = Math.max(...mockWeeklyMinutes, 1)

  return (
    <section style={{ ...card, padding: 'clamp(20px, 5vw, 28px)' }}>
      <p style={{ ...label, marginBottom: '20px' }}>Learning Activity</p>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '8px', height: '140px' }}>
        {mockWeeklyMinutes.map((minutes, i) => {
          const pct = (minutes / max) * 100
          return (
            <div key={mockWeekdays[i]} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}>
              <div
                title={`${minutes} min`}
                style={{
                  width: '100%',
                  maxWidth: '28px',
                  height: loaded ? `${Math.max(pct, minutes > 0 ? 6 : 0)}%` : '0%',
                  background: minutes > 0 ? gradientBrand : colors.track,
                  borderRadius: '6px 6px 2px 2px',
                  transition: `height 0.8s ease ${0.1 * i}s`,
                }}
              />
              <span style={{ marginTop: '8px', fontSize: '11px', color: colors.dim }}>{mockWeekdays[i]}</span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
