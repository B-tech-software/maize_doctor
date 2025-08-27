import React from 'react'

export default function ClearButton({ onClear }) {
  return (
    <button
      onClick={onClear}
      style={{
        padding: '0.5rem 1rem',
        background: 'linear-gradient(135deg, #45a29e, #66fcf1)',
        border: 'none',
        borderRadius: '8px',
        color: '#0b0c10',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s',
        marginTop: '1rem',
      }}
      onMouseEnter={e => {
        e.target.style.transform = 'scale(1.05)'
        e.target.style.boxShadow = '0 4px 20px rgba(69,162,158,0.5)'
      }}
      onMouseLeave={e => {
        e.target.style.transform = 'scale(1)'
        e.target.style.boxShadow = 'none'
      }}
    >
      Clear
    </button>
  )
}
