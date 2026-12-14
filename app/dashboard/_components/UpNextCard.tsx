import { Icon } from './Icon'
import { card, colors, label, primaryButton } from '../_lib/theme'
import { mockUpNext } from '../_lib/mockData'

export function UpNextCard() {
  return (
    <section style={{ ...card, padding: 'clamp(20px, 5vw, 28px)' }}>
      <p style={{ ...label, marginBottom: '12px' }}>Up Next</p>
      <p style={{ fontSize: '13px', color: colors.accent, marginBottom: '8px' }}>{mockUpNext.when}</p>
      <h2 style={{ fontSize: 'clamp(17px, 4.5vw, 20px)', fontWeight: 800, marginBottom: '4px' }}>
        {mockUpNext.courseTitle}
      </h2>
      <p style={{ fontSize: '14px', color: colors.muted, marginBottom: '6px' }}>{mockUpNext.lessonTitle}</p>
      <p
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '13px',
          color: colors.dim,
          marginBottom: '20px',
        }}
      >
        <Icon name="clock" size={14} />
        {mockUpNext.minutes} minutes
      </p>
      <button
        type="button"
        style={{ ...primaryButton, width: '100%', fontFamily: 'inherit' }}
      >
        <Icon name="play" size={15} />
        Start Session
      </button>
    </section>
  )
}
