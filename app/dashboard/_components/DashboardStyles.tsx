// Responsive rules that inline styles cannot express (media queries).
export function DashboardStyles() {
  return (
    <style>{`
      .dash-stats { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
      .dash-two { display: grid; grid-template-columns: 1fr; gap: 16px; }
      .dash-chips { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
      .dash-card-hover { transition: transform 0.25s ease, border-color 0.25s ease; }
      .dash-card-hover:hover { transform: translateY(-3px); border-color: rgba(139, 92, 246, 0.5); }
      @media (min-width: 800px) {
        .dash-stats { grid-template-columns: repeat(4, 1fr); gap: 16px; }
        .dash-two { grid-template-columns: 1fr 1fr; }
        .dash-chips { grid-template-columns: repeat(4, 1fr); }
      }
    `}</style>
  )
}
