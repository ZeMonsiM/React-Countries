import { useEffect, useState } from 'react'
import './App.css'
import { CountryList } from './CountryList'
import { Searchbar } from './Searchbar'
import { ThemeContext } from './ThemeContext'

function App() {
  const API_URL = "https://restcountries.com/v3.1"

  
  const [theme, setTheme] = useState('light')

  const [query, setQuery] = useState("")
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`${API_URL}/all?fields=name,capital,flags,area,population,continents`).then(res => {
      if (!res.ok) {
        throw new Error('Network response was not ok')
      }

      return res.json()
    }).then(data => {
      setCountries(data)
      setLoading(false)
    }).catch(error => {
      console.error('Could not fetch data: ', error)
      setLoading(false)
    })
  }, [])

  function handleSearch() {
    if (loading) return
    
    console.log("Searching for:", query)
    setLoading(true)

    const endpoint = query.trim() === "" ? "/all" : `/name/${encodeURIComponent(query)}`
    fetch(`${API_URL}${endpoint}?fields=name,capital,flags,area,population,continents`).then(res => {
      if (!res.ok) {
        throw new Error('Network response was not ok')
      }

      return res.json()
    }).then(data => {
      setCountries(data)
      setLoading(false)
    }).catch(error => {
      console.error('Could not fetch data: ', error)
      setCountries([])
      setLoading(false)
    })
  }

  return (
    <ThemeContext.Provider value={theme}>
      <div className={`w-full h-full ${theme === 'dark' ? 'bg-gray-800':''}`}>
        <Searchbar query={query} setQuery={(newQuery) => setQuery(newQuery)} onSearch={handleSearch} />

        {loading ? (
          <p>Loading the world...</p>
        ) : (
          <>
            <p className={theme === 'dark' ? 'text-white':''}>{countries.length} countries found</p>
            <CountryList countries={countries} />
          </>
        )}

        <label className={theme === 'dark' ? 'text-white':''}>
          <input type='checkbox' checked={theme === 'dark'} onChange={(e) => setTheme(e.target.checked ? 'dark' : 'light')} />
          Enable dark mode
        </label>
      </div>
    </ThemeContext.Provider>
  )
}

export default App
