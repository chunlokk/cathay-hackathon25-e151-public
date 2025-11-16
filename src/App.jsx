import { useEffect, useState } from 'react'
import Dashboard from './pages/Dashboard.jsx'
import Reorganize from './pages/Reorganize.jsx'

const tabs = [
  { id: 'dashboard', label: 'Ops Dashboard' },
  { id: 'reorganize', label: 'Reorganize Cargo' },
]

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  useEffect(() => {
    document.documentElement.classList.add('dark')
    return () => document.documentElement.classList.remove('dark')
  }, [])

  return (
    <div className="min-h-screen bg-[#f6f7f8] dark:bg-[#101922] font-['Inter',_sans-serif]">
      <header className="flex flex-wrap items-center justify-between gap-4 px-6 py-5 border-b border-white/10 bg-white/80 dark:bg-[#1a2632]/80 backdrop-blur">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-[#137fec] font-semibold">
            CargoFlight Ops
          </p>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white">
            Cargo reroute
          </h1>
        </div>
        <div className="flex gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#137fec] text-white shadow-lg'
                  : 'bg-white/60 text-gray-700 dark:bg-[#233648] dark:text-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {activeTab === 'dashboard' ? <Dashboard /> : <Reorganize />}
    </div>
  )
}

export default App
