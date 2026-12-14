import { useEffect, useState } from 'react'
import { colors } from '../_lib/theme'
import { mockUser } from '../_lib/mockData'

// Greeting is set after mount so server and client HTML match (no hydration mismatch).
export function Greeting() {
  const [greeting, setGreeting] = useState('Welcome back')

  useEffect(() => {
    const hour = new Date().getHours()
    if (hour < 12) setGreeting('Good morning')
    else if (hour < 18) setGreeting('Good afternoon')
    else setGreeting('Good evening')
  }, [])

  return (
    <header style={{ marginBottom: 'clamp(24px, 6vw, 40px)' }}>
      <h1
        style={{
          fontSize: 'clamp(26px, 6.5vw, 40px)',
          fontWeight: 800,
          letterSpacing: '-1px',
          marginBottom: '6px',
          color: colors.text,
        }}
      >
        {greeting}, {mockUser.name}
      </h1>
      <p style={{ fontSize: 'clamp(14px, 3.2vw, 16px)', color: colors.muted }}>
        Ready to continue learning?
      </p>
    </header>
  )
}
