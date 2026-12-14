'use client'

import { useEffect, useState } from 'react'
import { DashboardStyles } from './_components/DashboardStyles'
import { Greeting } from './_components/Greeting'
import { ContinueLearning } from './_components/ContinueLearning'
import { StatsRow } from './_components/StatsRow'
import { SageCard } from './_components/SageCard'
import { YourCourses } from './_components/YourCourses'
import { UpNextCard } from './_components/UpNextCard'
import { ActivityChart } from './_components/ActivityChart'
import { Achievements } from './_components/Achievements'
import { PremiumCard } from './_components/PremiumCard'
import { colors, gradientBrand } from './_lib/theme'

export default function DashboardPage() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
  }, [])

  return (
    <div style={{ background: colors.bg, color: colors.text, minHeight: '100vh', fontFamily: '"Inter", -apple-system, sans-serif' }}>
      <DashboardStyles />

      {/* Ambient background glow (same palette as landing) */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          background:
            'radial-gradient(circle at 20% 50%, rgba(139, 92, 246, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(59, 130, 246, 0.08) 0%, transparent 50%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Top navigation (unchanged from the existing dashboard) */}
      <nav
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          background: 'rgba(10, 14, 39, 0.6)',
          backdropFilter: 'blur(40px)',
          borderBottom: '1px solid rgba(139, 92, 246, 0.1)',
          padding: '14px 20px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto' }}>
          <a href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: colors.text }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                background: gradientBrand,
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '18px',
              }}
            >
              i
            </div>
            <span style={{ fontSize: 'clamp(14px, 3.5vw, 16px)', fontWeight: 800 }}>iLEARN</span>
          </a>
          <a
            href="/courses"
            style={{
              padding: '8px 18px',
              background: 'rgba(139, 92, 246, 0.15)',
              border: '1px solid rgba(139, 92, 246, 0.3)',
              borderRadius: '8px',
              color: colors.accent,
              fontWeight: 600,
              fontSize: '13px',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            Courses
          </a>
        </div>
      </nav>

      <main
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: '1200px',
          margin: '0 auto',
          padding: 'clamp(24px, 6vw, 48px) clamp(16px, 4vw, 24px) 64px',
        }}
      >
        <Greeting />
        <ContinueLearning loaded={loaded} />
        <StatsRow loaded={loaded} />

        <div className="dash-two" style={{ marginBottom: 'clamp(32px, 8vw, 48px)' }}>
          <SageCard />
          <UpNextCard />
        </div>

        <YourCourses loaded={loaded} />

        <div className="dash-two" style={{ marginBottom: 'clamp(32px, 8vw, 48px)' }}>
          <ActivityChart loaded={loaded} />
          <Achievements />
        </div>

        <PremiumCard />
      </main>
    </div>
  )
}
