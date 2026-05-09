import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import HowItWorks from "./pages/HowItWorks";

function Home() {
  return (
    <div>
      <h1>Claude Code Playbook</h1>
      <p>เลือก chapter จากแถบด้านซ้ายเพื่อเริ่มเรียนรู้</p>
    </div>
  );
}

function ChapterPlaceholder() {
  return (
    <p style={{ color: "var(--color-text-muted, #888)" }}>
      เนื้อหา chapter กำลังจะมาเร็ว ๆ นี้
    </p>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="how-it-works" element={<HowItWorks />} />
          <Route path="chapters/:id" element={<ChapterPlaceholder />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
