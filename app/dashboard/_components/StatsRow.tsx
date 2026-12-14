import { Icon } from './Icon'
import { card, colors, gradientText, label } from '../_lib/theme'
import { mockStats } from '../_lib/mockData'

const icons = ['zap', 'book', 'award', 'flame'] as const

export function StatsRow({ loaded }: { loaded: boolean }) {
  return (
    <div className="dash-stats" style={{ marginBottom: 'clamp(32px, 8vw, 48px)' }}>
      {mockStats.map((stat, i) => (
        <div
          key={stat.label}
          className="dash-card-hover"
          style={{
            ...card,
            padding: 'clamp(14px, 4vw, 22px)',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(12px)',
            transition: `opacity 0.6s ease ${0.1 * i}s, transform 0.6s ease ${0.1 * i}s`,
          }}
        >
          <div style={{ color: colors.accent, marginBottom: '10px' }}>
            <Icon name={icons[i]} size={18} />
          </div>
          <div style={{ ...label, fontSize: '10px', marginBottom: '6px' }}>{stat.label}</div>
          <div style={{ fontSize: 'clamp(18px, 5vw, 24px)', fontWeight: 800, ...gradientText }}>
            {stat.value}
          </div>
        </div>
      ))}
    </div>
  )
}
