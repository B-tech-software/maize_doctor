import React from 'react';

// src/components/ResultAnalyzer.jsx
export default function ResultAnalyzer() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '1rem',
      minHeight: 150,
      color: '#66fcf1',
      fontWeight: 500,
      textAlign: 'center',
    }}>
      {/* Inline style animation */}
      <style>
        {`
          @keyframes pulse {
            0% { transform: scale(0.7); opacity: 0.7; }
            50% { transform: scale(1); opacity: 0.3; }
            100% { transform: scale(0.7); opacity: 0.7; }
          }
        `}
      </style>

      <div style={{
        position: 'relative',
        width: 120,
        height: 120,
      }}>
        {[0, 0.3, 0.6].map((delay, i) => (
          <div key={i} style={{
            position: 'absolute',
            border: '2px solid #45a29e',
            borderRadius: '50%',
            width: '100%',
            height: '100%',
            animation: `pulse 1.5s ${delay}s infinite`,
          }} />
        ))}
      </div>

      <p style={{
        fontSize: '1rem',
        fontWeight: 600,
        color: '#c5f0a4',
      }}>
        Analyzing image...
      </p>
    </div>
  );
}
