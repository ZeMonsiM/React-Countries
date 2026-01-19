import { useContext } from "react"
import { ThemeContext } from "./ThemeContext"

export function CountryInfo(props: {country: any}) {
  const { country } = props
  const theme = useContext(ThemeContext)
  const className = `border rounded-2xl p-4 w-64 flex flex-col items-center gap-2 ${theme === 'dark' ? 'text-white border-white':''}`

  return (
    <div className={className}>
      <h2 className="font-bold text-xl">{country.name.common}</h2>
      <p>Capital: {country.capital ? country.capital[0] : 'N/A'}</p>
      <img src={country.flags.png} alt={country.name.common} width="100" />
      <div>
        <p>Area: {country.area.toLocaleString()} km²</p>
        <p>Population: {country.population.toLocaleString()}</p>
        <p>Continent: {country.continents[0]}</p>
      </div>
    </div>
  )
}