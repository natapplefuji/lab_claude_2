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
    <div style={{ position: "relative", flex: 1, maxWidth: "400px" }}>
      <input
        type="search"
        placeholder="ค้นหาเนื้อหา..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => query && results.length > 0 && setIsOpen(true)}
        onBlur={() => setTimeout(() => setIsOpen(false), 200)}
        aria-label="ค้นหาเนื้อหา"
        style={{
          width: "100%",
          padding: "8px 12px",
          fontSize: "14px",
          border: "1px solid #ccc",
          borderRadius: "4px",
        }}
      />
      {isOpen && results.length > 0 && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            marginTop: "4px",
            backgroundColor: "white",
            border: "1px solid #ccc",
            borderRadius: "4px",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
            maxHeight: "300px",
            overflowY: "auto",
            zIndex: 1000,
          }}
        >
          {results.map((result, idx) => (
            <div
              key={idx}
              onClick={() => handleResultClick(result.chapterId)}
              style={{
                padding: "12px",
                borderBottom: "1px solid #eee",
                cursor: "pointer",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#f5f5f5")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "transparent")
              }
            >
              <div
                style={{
                  fontWeight: 600,
                  fontSize: "14px",
                  marginBottom: "4px",
                  color: "#222",
                }}
              >
                {result.chapterTitle}
              </div>
              <div
                style={{
                  fontSize: "13px",
                  color: "#666",
                  lineHeight: "1.4",
                  overflow: "hidden",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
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
