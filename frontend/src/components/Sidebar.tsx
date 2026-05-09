import { NavLink } from "react-router-dom";
import type { Chapter } from "../data/chapters";

interface SidebarProps {
  chapters: Chapter[];
}

export default function Sidebar({ chapters }: SidebarProps) {
  return (
    <nav className="sidebar" aria-label="บท">
      <div className="sidebar-section-label">บทเรียน</div>
      <ul className="chapter-list">
        {chapters.map((ch) => (
          <li key={ch.id}>
            <NavLink
              to={ch.path}
              className={({ isActive }) =>
                isActive ? "chapter-link chapter-link--active" : "chapter-link"
              }
            >
              <span className="chapter-num">{ch.id}</span>
              <span className="chapter-title">{ch.title}</span>
            </NavLink>
          </li>
        ))}
      </ul>
      {chapters.length === 0 && (
        <p className="sidebar-empty">ไม่พบ chapter ที่ตรงกัน</p>
      )}
      <div className="sidebar-divider" />
      <div className="sidebar-section-label">เพิ่มเติม</div>
      <NavLink
        to="/references"
        className={({ isActive }) =>
          isActive ? "chapter-link chapter-link--active" : "chapter-link"
        }
      >
        <span className="chapter-title">อ้างอิง</span>
      </NavLink>
    </nav>
  );
}
