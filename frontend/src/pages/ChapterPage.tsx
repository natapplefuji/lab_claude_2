import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { marked } from 'marked'

export default function ChapterPage() {
  const { slug } = useParams<{ slug: string }>()
  const [html, setHtml] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!slug) return
    setLoading(true)
    setError('')
    fetch(`http://localhost:3001/api/chapters/${slug}/content`)
      .then(res => {
        if (!res.ok) throw new Error(`ไม่พบบทที่ ${slug}`)
        return res.json() as Promise<{ content: string }>
      })
      .then(({ content }) => {
        setHtml(marked(content) as string)
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) return <p>กำลังโหลด...</p>
  if (error) return <p style={{ color: 'red' }}>{error}</p>
  return <div className="chapter-content" dangerouslySetInnerHTML={{ __html: html }} />
}
