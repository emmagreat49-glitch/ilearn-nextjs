import { card, colors, label, progressFill, progressTrack, sectionTitle } from '../_lib/theme'
import { mockActiveCourses } from '../_lib/mockData'

export function YourCourses({ loaded }: { loaded: boolean }) {
  return (
    <section style={{ marginBottom: 'clamp(32px, 8vw, 48px)' }}>
      <h2 style={sectionTitle}>Active Learning</h2>
      <div style={{ display: 'grid', gap: '12px' }}>
        {mockActiveCourses.map((course, i) => (
          <div
            key={course.title}
            className="dash-card-hover"
            style={{ ...card, padding: 'clamp(16px, 4vw, 20px)' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', marginBottom: '12px' }}>
              <h3 style={{ fontSize: 'clamp(14px, 3.6vw, 16px)', fontWeight: 700 }}>{course.title}</h3>
              <span style={{ fontSize: '12px', color: colors.dim, whiteSpace: 'nowrap' }}>{course.lessons}</span>
            </div>
            <div style={{ ...progressTrack, marginBottom: '8px' }}>
              <div style={{ ...progressFill(course.progress, loaded), transitionDelay: `${0.2 + 0.1 * i}s` }} />
            </div>
            <div style={{ ...label, fontSize: '11px', color: colors.accent, textTransform: 'none', letterSpacing: 0 }}>
              {course.progress}% complete
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
