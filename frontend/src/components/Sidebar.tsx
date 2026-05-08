import { NavLink } from 'react-router-dom'

interface Chapter {
  id: number
  slug: string
  title: string
  description?: string
}

interface SidebarProps {
  chapters: Chapter[]
}

export default function Sidebar({ chapters }: SidebarProps) {
  return (
    <nav className="layout-sidebar">
      {chapters.map(ch => (
        <NavLink key={ch.id} to={`/chapters/${ch.slug}`}>
          {ch.title}
        </NavLink>
      ))}
    </nav>
  )
}
