import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import HowItWorks from "./pages/HowItWorks";
import ChapterPage from "./pages/ChapterPage";
import References from "./pages/References";

function Home() {
  return (
    <div>
      <h1>Claude Code Playbook</h1>
      <p>เลือก chapter จากแถบด้านซ้ายเพื่อเริ่มเรียนรู้</p>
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
