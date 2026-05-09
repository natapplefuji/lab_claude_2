import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { marked } from "marked";

type State =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ok"; html: string };

export default function ChapterPage() {
  const { slug } = useParams<{ slug: string }>();
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    if (!slug) return;
    setState({ status: "loading" });

    fetch(`http://localhost:3001/api/chapters/${slug}/content`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<{ content: string }>;
      })
      .then(({ content }) => {
        const html = marked.parse(content) as string;
        setState({ status: "ok", html });
      })
      .catch((err: Error) => {
        setState({ status: "error", message: err.message });
      });
  }, [slug]);

  if (state.status === "loading") return <p>กำลังโหลด...</p>;
  if (state.status === "error") return <p>เกิดข้อผิดพลาด: {state.message}</p>;

  return (
    <div
      className="chapter-content"
      dangerouslySetInnerHTML={{ __html: state.html }}
    />
  );
}
