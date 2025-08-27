import React from 'react'

// Add a simple CSS-in-JS spinner
const spinnerStyle = {
  width: '50px',
  height: '50px',
  border: '6px solid rgba(69,162,158,0.2)',
  borderTop: '6px solid #45a29e',
  borderRadius: '50%',
  animation: 'spin 1s linear infinite',
  margin: '0 auto',
}

const spinnerKeyframes = `
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
`

export default function ResultDisplay({ result, analyzing }) {
  if (analyzing)
    return (
      <>
        <style>{spinnerKeyframes}</style>
        <div
          style={{
            color: '#45a29e',
            fontStyle: 'italic',
            padding: '2rem 1rem',
            textAlign: 'center',
            fontSize: '1rem',
            minHeight: 150,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 12,
            border: '1px dashed #45a29e',
            background: '#0b0c10',
          }}
        >
          <div style={spinnerStyle}></div>
          <p style={{ marginTop: '1rem' }}>Analyzing image...</p>
        </div>
      </>
    )

  if (!result)
    return (
      <div
        style={{
          color: '#45a29e',
          fontStyle: 'italic',
          padding: '2rem 1rem',
          textAlign: 'center',
          fontSize: '1rem',
          minHeight: 150,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: 12,
          border: '1px dashed #45a29e',
          background: '#0b0c10',
        }}
      >
        Upload an image to see results here
      </div>
    )

  return (
    <div
      style={{
        background: 'linear-gradient(135deg, rgba(69,162,158,0.2), rgba(20,30,40,0.5))',
        borderRadius: 20,
        padding: '2rem 1.5rem',
        color: '#d0f0c0',
        boxShadow: '0 8px 32px 0 rgba(69,162,158,0.37)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(69,162,158,0.3)',
        minHeight: 220,
        maxWidth: '100%',
        overflowWrap: 'break-word',
        fontSize: '1rem',
        lineHeight: 1.5,
        transition: 'transform 0.2s, box-shadow 0.2s',
      }}
      className="result-card"
    >
      <h3
        style={{
          marginTop: 0,
          marginBottom: '1rem',
          fontSize: '1.5rem',
          wordBreak: 'break-word',
          color: '#66fcf1',
        }}
      >
        🌽 Disease: {result.disease}
      </h3>
      <p style={{ marginBottom: '1rem', fontSize: '1rem' }}>{result.description}</p>
      <p style={{ fontWeight: 600, fontSize: '1rem', color: '#c5f0a4' }}>
        💊 Possible Cure: {result.cure}
      </p>
    </div>
  )
}
