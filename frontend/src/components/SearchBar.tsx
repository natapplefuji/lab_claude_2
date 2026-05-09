import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

interface SearchResult {
  chapterId: string;
  chapterTitle: string;
  excerpt: string;
  matchLine: number;
}

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    if (!query.trim()) {
      setResults([]);
      setIsOpen(false);
      return;
    }

    debounceTimer.current = setTimeout(async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/api/search?q=${encodeURIComponent(query)}`
        );
        if (response.ok) {
          const data: SearchResult[] = await response.json();
          setResults(data);
          setIsOpen(data.length > 0);
        } else {
          setResults([]);
          setIsOpen(false);
        }
      } catch {
        setResults([]);
        setIsOpen(false);
      }
    }, 300);

    return () => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
    };
  }, [query]);

  const handleResultClick = (chapterId: string) => {
    navigate(`/chapters/${chapterId}`);
    setQuery("");
    setResults([]);
    setIsOpen(false);
  };

  return (
    <div style={{ position: "relative", flex: 1, minWidth: 0 }}>
      <input
        type="search"
        placeholder="ค้นหาเนื้อหา..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => query && results.length > 0 && setIsOpen(true)}
        onBlur={() => setTimeout(() => setIsOpen(false), 200)}
        aria-label="ค้นหาเนื้อหา"
        className="search-bar"
        style={{ width: "100%", maxWidth: "none" }}
      />
      {isOpen && results.length > 0 && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 6px)",
            left: 0,
            right: 0,
            backgroundColor: "var(--bg-elevated)",
            border: "1px solid var(--border-strong)",
            borderRadius: "8px",
            boxShadow: "var(--shadow)",
            maxHeight: "320px",
            overflowY: "auto",
            zIndex: 1000,
          }}
        >
          {results.map((result, idx) => (
            <div
              key={idx}
              onClick={() => handleResultClick(result.chapterId)}
              style={{
                padding: "12px 16px",
                borderBottom: idx < results.length - 1 ? "1px solid var(--border)" : "none",
                cursor: "pointer",
                transition: "background 0.12s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "var(--accent-dim)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "transparent")
              }
            >
              <div
                style={{
                  fontWeight: 500,
                  fontSize: "13px",
                  marginBottom: "3px",
                  color: "var(--text-h)",
                  fontFamily: "var(--sans)",
                }}
              >
                {result.chapterTitle}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "var(--text)",
                  lineHeight: "1.5",
                  overflow: "hidden",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  fontFamily: "var(--sans)",
                }}
              >
                {result.excerpt}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
