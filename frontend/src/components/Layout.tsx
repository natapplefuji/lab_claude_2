import { useState, useMemo } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import { chapters } from "../data/chapters";
import "./Layout.css";

export default function Layout() {
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = useMemo(
    () =>
      chapters.filter(
        (ch) =>
          ch.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          ch.id.includes(searchTerm)
      ),
    [searchTerm]
  );

  return (
    <div className="layout">
      <Header searchTerm={searchTerm} onSearch={setSearchTerm} />
      <div className="layout-body">
        <Sidebar chapters={filtered} />
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
