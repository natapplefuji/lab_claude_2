import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import HowItWorks from './pages/HowItWorks'
import ChapterPage from './pages/ChapterPage'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/chapters/:slug" element={<ChapterPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
