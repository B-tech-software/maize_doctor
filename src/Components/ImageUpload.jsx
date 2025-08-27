import React, { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'

export default function ImageUpload({ onFileSelected, analyzing }) {
  const [preview, setPreview] = useState(null)

  const onDrop = useCallback(
    acceptedFiles => {
      if (acceptedFiles.length === 0) return
      const file = acceptedFiles[0]
      setPreview(URL.createObjectURL(file))
      onFileSelected(file)
    },
    [onFileSelected]
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    multiple: false,
  })

  // Spinner for analyzing
  const spinnerStyle = {
    width: '50px',
    height: '50px',
    border: '6px solid rgba(69,162,158,0.2)',
    borderTop: '6px solid #45a29e',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
    margin: '1rem auto',
  }

  const spinnerKeyframes = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `

  return (
    <div
      {...getRootProps()}
      className="d-flex flex-column justify-content-center align-items-center p-4 rounded-3"
      style={{
        border: '2px dashed #45a29e',
        background: isDragActive ? '#66fcf1' : '#1f2833',
        color: isDragActive ? '#0b0c10' : '#66fcf1',
        cursor: 'pointer',
        userSelect: 'none',
        minHeight: 200,
        maxWidth: '100%',
        width: '100%',
        transition: 'background 0.3s',
        gap: '1rem',
      }}
    >
      <style>{spinnerKeyframes}</style>
      <input {...getInputProps()} />
      {preview ? (
        analyzing ? (
          <div className="text-center">
            <div style={spinnerStyle}></div>
            <p>Analyzing image...</p>
          </div>
        ) : (
          <img
            src={preview}
            alt="preview"
            className="img-fluid rounded"
            style={{ maxHeight: 140, margin: '0 auto', objectFit: 'contain' }}
          />
        )
      ) : (
        <>
          <p className="mb-0 text-center">Drag &amp; drop an image here, or click to select</p>
          <small className="text-muted">(Only images allowed)</small>
        </>
      )}
    </div>
  )
}
