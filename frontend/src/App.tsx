import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Layout from "./components/Layout";
import HowItWorks from "./pages/HowItWorks";
import ChapterPage from "./pages/ChapterPage";
import References from "./pages/References";
import { chapters } from "./data/chapters";
import "./App.css";

function Home() {
  return (
    <div className="home">
      <div className="home-hero">
        <div className="home-hero-label">คู่มือเรียนรู้ Claude Code</div>
        <h1 className="home-title">
          Claude Code<br />Playbook
        </h1>
        <p className="home-subtitle">
          เรียนรู้การใช้งาน Claude Code แบบ hands-on<br />
          ผ่าน 13 บทที่ออกแบบมาเพื่อนักพัฒนา
        </p>
        <Link to="/chapters/01-what-is-claude-code" className="home-cta">
          เริ่มต้นจาก Chapter 01 →
        </Link>
      </div>
      <div className="chapter-grid-section">
        <div className="chapter-grid-header">13 บทเรียน</div>
        <div className="chapter-grid">
          {chapters.map((ch) => (
            <Link key={ch.id} to={ch.path} className="chapter-card">
              <span className="card-num">{ch.id}</span>
              <span className="card-title">{ch.title}</span>
              <span className="card-arrow">→</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="how-it-works" element={<HowItWorks />} />
          <Route path="chapters/:slug" element={<ChapterPage />} />
          <Route path="references" element={<References />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
