import { useEffect, useState } from 'react'

export default function Sidebar({ history, onSelect, isOpen }) {
  // Track window width for responsiveness
  const [windowWidth, setWindowWidth] = useState(window.innerWidth)

  useEffect(() => {
    function handleResize() {
      setWindowWidth(window.innerWidth)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Determine sidebar styles depending on screen size and isOpen prop
  const isDesktop = windowWidth >= 768

  return (
    <aside
      style={{
        width: isDesktop ? (isOpen ? 280 : 60) : 0,
        background: '#1f2833',
        color: '#66fcf1',
        height: '100vh',
        overflowY: 'auto',
        transition: 'width 0.3s ease',
        padding: isDesktop ? (isOpen ? '1rem' : '1rem 0') : 0,
        boxSizing: 'border-box',
        borderRight: isDesktop ? '2px solid #45a29e' : 'none',
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 90,
        overflow: 'hidden',
      }}
    >
      {isDesktop && isOpen ? (
        <>
          <h2 style={{ marginBottom: '1rem', fontWeight: '700' }}>History</h2>
          {history.length === 0 && <p>No previous scans yet</p>}
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {history.map((item, i) => (
              <li
                key={i}
                onClick={() => onSelect(i)}
                style={{
                  cursor: 'pointer',
                  padding: '0.5rem',
                  borderBottom: '1px solid #45a29e',
                }}
              >
                <strong>{item.disease}</strong>
                <br />
                <small>{item.cure}</small>
              </li>
            ))}
          </ul>
        </>
      ) : (
        isDesktop && (
          <div style={{ textAlign: 'center', marginTop: '1rem', fontSize: '1.5rem' }}>
            🌽
          </div>
        )
      )}
    </aside>
  )
}
