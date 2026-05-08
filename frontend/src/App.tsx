import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import HowItWorks from './pages/HowItWorks'
import ChapterDetail from './pages/ChapterDetail'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/chapters/:slug" element={<ChapterDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
