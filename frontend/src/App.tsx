import { BrowserRouter, Routes, Route } from 'react-router-dom'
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
      </Routes>
    </BrowserRouter>
  )
}

export default App
