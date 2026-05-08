import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HowItWorks from './pages/HowItWorks'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <main>
              <h1>Claude Code Playbook</h1>
            </main>
          }
        />
        <Route path="/how-it-works" element={<HowItWorks />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
