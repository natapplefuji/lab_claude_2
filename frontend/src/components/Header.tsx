import SearchBar from "./SearchBar";

interface HeaderProps {
  searchTerm: string;
  onSearch: (value: string) => void;
}

export default function Header({ searchTerm, onSearch }: HeaderProps) {
  return (
    <header className="site-header">
      <span className="site-title">Claude Code Playbook</span>
      <div className="header-search-group">
        <input
          className="search-bar"
          type="search"
          placeholder="ค้นหา chapter..."
          value={searchTerm}
          onChange={(e) => onSearch(e.target.value)}
          aria-label="ค้นหา chapter"
        />
        <SearchBar />
      </div>
    </header>
  );
}
