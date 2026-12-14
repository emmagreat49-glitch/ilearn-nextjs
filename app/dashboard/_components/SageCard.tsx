import { Icon } from './Icon'
import { card, colors, gradientBrand, label } from '../_lib/theme'

const actions = [
  { text: 'Explain a concept', icon: 'lightbulb' },
  { text: 'Quiz me', icon: 'help' },
  { text: 'Summarize lesson', icon: 'file' },
  { text: 'Create flashcards', icon: 'layers' },
] as const

export function SageCard() {
  return (
    <section
      style={{
        ...card,
        padding: 'clamp(20px, 5vw, 28px)',
        position: 'relative',
        overflow: 'hidden',
        borderColor: 'rgba(139, 92, 246, 0.35)',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-30px',
          right: '-30px',
          width: '140px',
          height: '140px',
          borderRadius: '50%',
          background: gradientBrand,
          opacity: 0.18,
          filter: 'blur(36px)',
        }}
      />
      <div style={{ position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
          <div
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '10px',
              background: gradientBrand,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon name="sparkles" size={18} color="#fff" />
          </div>
          <h2 style={{ fontSize: '20px', fontWeight: 800 }}>Sage</h2>
        </div>
        <p style={{ ...label, color: colors.accent, marginBottom: '14px', textTransform: 'none', letterSpacing: 0, fontSize: '13px' }}>
          Your AI learning companion
        </p>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '12px 14px',
            background: 'rgba(10, 14, 39, 0.6)',
            border: `1px solid ${colors.border}`,
            borderRadius: '10px',
            marginBottom: '16px',
          }}
        >
          <span style={{ flex: 1, fontSize: '14px', color: colors.dim }}>Ask Sage anything...</span>
          <Icon name="send" size={16} color={colors.accent} />
        </div>

        <div className="dash-chips">
          {actions.map((a) => (
            <button
              key={a.text}
              type="button"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 12px',
                background: 'rgba(139, 92, 246, 0.08)',
                border: `1px solid ${colors.border}`,
                borderRadius: '8px',
                color: colors.text,
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <span style={{ color: colors.accent }}>
                <Icon name={a.icon} size={15} />
              </span>
              {a.text}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
