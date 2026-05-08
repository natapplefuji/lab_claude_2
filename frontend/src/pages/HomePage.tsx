import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

interface Chapter {
  id: number
  slug: string
  title: string
  description: string
  learn: string[]
}

export default function HomePage() {
  const [chapters, setChapters] = useState<Chapter[]>([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    fetch('http://localhost:3001/api/chapters')
      .then(res => res.json())
      .then(data => { setChapters(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  return (
    <div className="home">
      <h1 className="home-title">Claude Code Playbook</h1>
      <p className="home-subtitle">เรียนรู้ Claude Code ทีละ chapter ผ่านการลงมือทำจริง</p>

      {loading ? (
        <p>กำลังโหลด...</p>
      ) : (
        <div className="chapter-grid">
          {chapters.map(ch => (
            <div
              key={ch.id}
              className="chapter-card"
              onClick={() => navigate(`/chapters/${ch.slug}`)}
            >
              <span className="chapter-number">{String(ch.id).padStart(2, '0')}</span>
              <h2 className="chapter-title">{ch.title}</h2>
              {ch.description && (
                <p className="chapter-description">{ch.description}</p>
              )}
              {ch.learn.length > 0 && (
                <ul className="chapter-learn">
                  {ch.learn.slice(0, 3).map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
