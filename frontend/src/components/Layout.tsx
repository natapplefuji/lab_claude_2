import { useState, useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import Header from './Header'
import Sidebar from './Sidebar'

interface Chapter {
  id: number
  slug: string
  title: string
  description?: string
}

export default function Layout() {
  const [chapters, setChapters] = useState<Chapter[]>([])
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    fetch('http://localhost:3001/api/chapters')
      .then(res => res.json())
      .then(data => setChapters(data))
      .catch(() => {})
  }, [])

  const filtered = chapters.filter(ch =>
    ch.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <>
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <Sidebar chapters={filtered} />
      <main className="layout-main">
        <Outlet />
      </main>
    </>
  )
}
