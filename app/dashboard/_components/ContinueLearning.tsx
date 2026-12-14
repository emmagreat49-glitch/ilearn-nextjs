import { Icon } from './Icon'
import { card, colors, gradientBrand, label, primaryButton, progressFill, progressTrack } from '../_lib/theme'
import { mockContinueLearning as c } from '../_lib/mockData'

export function ContinueLearning({ loaded }: { loaded: boolean }) {
  return (
    <section
      style={{
        ...card,
        padding: 'clamp(20px, 5vw, 32px)',
        marginBottom: 'clamp(24px, 6vw, 40px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-40px',
          right: '-40px',
          width: '180px',
          height: '180px',
          borderRadius: '50%',
          background: gradientBrand,
          opacity: 0.12,
          filter: 'blur(40px)',
        }}
      />
      <div style={{ position: 'relative' }}>
        <p style={{ ...label, marginBottom: '10px' }}>Continue Learning</p>
        <h2 style={{ fontSize: 'clamp(20px, 5vw, 26px)', fontWeight: 800, marginBottom: '6px' }}>
          {c.courseTitle}
        </h2>
        <p style={{ fontSize: '14px', color: colors.muted, marginBottom: '20px' }}>
          Lesson {c.currentLesson} of {c.totalLessons} · {c.lessonTitle}
        </p>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: colors.muted, marginBottom: '8px' }}>
          <span>{c.progress}% complete</span>
          <span>{c.minutesLeft} min left</span>
        </div>
        <div style={{ ...progressTrack, height: '8px', marginBottom: '22px' }}>
          <div style={{ ...progressFill(c.progress, loaded), transitionDelay: '0.3s' }} />
        </div>

        <a href="/courses" style={primaryButton}>
          Continue Learning
          <Icon name="arrow" size={16} />
        </a>
      </div>
    </section>
  )
}
