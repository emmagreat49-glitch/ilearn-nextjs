import { Icon } from './Icon'
import { card, colors, label } from '../_lib/theme'
import { mockAchievements } from '../_lib/mockData'

const icons = ['flame', 'trophy', 'book'] as const

export function Achievements() {
  return (
    <section style={{ ...card, padding: 'clamp(20px, 5vw, 28px)' }}>
      <p style={{ ...label, marginBottom: '16px' }}>Achievements</p>
      <div style={{ display: 'grid', gap: '12px' }}>
        {mockAchievements.map((a, i) => (
          <div key={a.title} style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: 'rgba(139, 92, 246, 0.15)',
                border: `1px solid ${colors.border}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: colors.accent,
              }}
            >
              <Icon name={icons[i]} size={18} />
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: '14px', fontWeight: 700 }}>{a.title}</div>
              <div style={{ fontSize: '12px', color: colors.muted }}>{a.detail}</div>
            </div>
          </div>
        ))}
      </div>
      <a
        href="/dashboard"
        style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginTop: '18px', fontSize: '13px', fontWeight: 600, color: colors.accent, textDecoration: 'none' }}
      >
        View all achievements
        <Icon name="arrow" size={14} />
      </a>
    </section>
  )
}
