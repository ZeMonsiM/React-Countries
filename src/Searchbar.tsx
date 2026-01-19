import { useContext } from "react"
import { ThemeContext } from "./ThemeContext"

export function Searchbar(props: { query: string, setQuery: (query: string) => void, onSearch: () => void }) {
  const { query, setQuery, onSearch } = props
  
  const theme = useContext(ThemeContext)

  return (
    <div className="flex justify-center">
      <div className={`flex border rounded-2xl w-full mb-4 max-w-3xl ${theme === 'dark' ? 'text-white border-white':''}`}>
        <input
          type="text"
          placeholder="Search by country name"
          className="w-full outline-none px-8 py-2"
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') onSearch() }}
          value={query}
        />
        <button className="bg-purple-800 text-white px-8 py-2 rounded-2xl" onClick={onSearch}>Search</button>
      </div>
    </div>
  )
}