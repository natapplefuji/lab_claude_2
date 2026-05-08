interface HeaderProps {
  searchQuery: string
  onSearchChange: (value: string) => void
}

export default function Header({ searchQuery, onSearchChange }: HeaderProps) {
  return (
    <header className="layout-header">
      <span className="layout-header-title">Claude Code Docs</span>
      <input
        className="layout-header-search"
        type="text"
        placeholder="ค้นหาบท..."
        value={searchQuery}
        onChange={e => onSearchChange(e.target.value)}
      />
    </header>
  )
}
