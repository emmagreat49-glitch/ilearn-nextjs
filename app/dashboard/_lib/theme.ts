import type { CSSProperties } from 'react'

// Design tokens taken from the existing dashboard so new sections match it.
export const colors = {
  bg: '#0a0e27',
  text: '#ffffff',
  muted: '#9ca3af',
  dim: '#6b7280',
  accent: '#a78bfa',
  purple: '#8b5cf6',
  blue: '#3b82f6',
  border: 'rgba(139, 92, 246, 0.2)',
  borderHover: 'rgba(139, 92, 246, 0.5)',
  track: 'rgba(139, 92, 246, 0.1)',
}

export const gradientBrand = 'linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)'

export const card: CSSProperties = {
  background:
    'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(59, 130, 246, 0.05) 100%)',
  border: `1px solid ${colors.border}`,
  borderRadius: '12px',
  backdropFilter: 'blur(20px)',
}

export const primaryButton: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  padding: '12px 22px',
  background: gradientBrand,
  border: 'none',
  borderRadius: '8px',
  color: colors.text,
  fontWeight: 700,
  fontSize: '14px',
  textDecoration: 'none',
  cursor: 'pointer',
  boxShadow: '0 8px 24px rgba(139, 92, 246, 0.2)',
}

export const sectionTitle: CSSProperties = {
  fontSize: 'clamp(18px, 4.5vw, 22px)',
  fontWeight: 800,
  letterSpacing: '-0.5px',
  marginBottom: '16px',
}

export const label: CSSProperties = {
  fontSize: '11px',
  fontWeight: 700,
  color: colors.muted,
  textTransform: 'uppercase',
  letterSpacing: '0.8px',
}

export const gradientText: CSSProperties = {
  background: 'linear-gradient(135deg, #a78bfa 0%, #60a5fa 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
}

export const progressTrack: CSSProperties = {
  height: '6px',
  background: colors.track,
  borderRadius: '3px',
  overflow: 'hidden',
}

export const progressFill = (percent: number, loaded: boolean): CSSProperties => ({
  height: '100%',
  width: loaded ? `${percent}%` : '0%',
  background: 'linear-gradient(90deg, #8b5cf6 0%, #3b82f6 100%)',
  transition: 'width 0.8s ease-out',
})
