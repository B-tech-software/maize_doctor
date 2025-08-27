// src/App.jsx
import { useState } from 'react'
import Navbar from './Components/Navbar'
import Sidebar from './Components/Sidebar'
import ImageUpload from './Components/ImageUpload'
import ResultDisplay from './Components/ResultDisplay'
import { predictDisease } from './services/api.jsx'


export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [history, setHistory] = useState([])
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [currentResult, setCurrentResult] = useState(null)
  const [uploading, setUploading] = useState(false)

  const onFileSelected = async (file) => {
    setUploading(true)
    const result = await predictDisease(file)
    setCurrentResult(result)
    setHistory(prev => [result, ...prev])
    setSelectedIndex(0)
    setUploading(false)
  }

  const onSelectHistory = (index) => {
    setSelectedIndex(index)
    setCurrentResult(history[index])
  }

  return (
    <>
      <Navbar onToggleSidebar={() => setSidebarOpen(open => !open)} />
      <div style={{ display: 'flex', height: 'calc(100vh - 56px)', marginTop: '56px' }}>
        <Sidebar history={history} onSelect={onSelectHistory} isOpen={sidebarOpen} />
        <main style={{
          flexGrow: 1,
          padding: '2rem',
          overflowY: 'auto',
          background: '#0f2027',
          display: 'flex',
          flexDirection: 'row',
          gap: '2rem',
          justifyContent: 'center',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
        }}>
          <div style={{ flexBasis: '350px', flexGrow: 1, maxWidth: 400 }}>
            <ImageUpload onFileSelected={onFileSelected} />
            {uploading && <p style={{ color: '#45a29e', marginTop: '0.5rem' }}>Uploading & analyzing...</p>}
          </div>
          <div style={{ flexBasis: '400px', flexGrow: 1, maxWidth: 600 }}>
            <ResultDisplay result={currentResult} />
          </div>
        </main>
      </div>
    </>
  )
}
