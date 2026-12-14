import { Icon } from './Icon'
import { card, colors, primaryButton } from '../_lib/theme'
import { mockUser } from '../_lib/mockData'

export function PremiumCard() {
  if (mockUser.isPremium) {
    return (
      <section style={{ ...card, padding: '18px 22px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Icon name="sparkles" size={18} color={colors.accent} />
        <span style={{ fontSize: '14px', fontWeight: 700 }}>Premium Active</span>
      </section>
    )
  }

  return (
    <section style={{ ...card, padding: 'clamp(20px, 5vw, 28px)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
        <Icon name="sparkles" size={18} color={colors.accent} />
        <h2 style={{ fontSize: '17px', fontWeight: 800 }}>iLEARN Premium</h2>
      </div>
      <p style={{ fontSize: '14px', color: colors.muted, marginBottom: '18px' }}>
        Unlock advanced learning tools, certifications, deeper analytics and more.
      </p>
      <a href="/courses" style={{ ...primaryButton, background: 'transparent', border: `1px solid ${colors.border}`, boxShadow: 'none' }}>
        Explore Premium
      </a>
    </section>
  )
}
