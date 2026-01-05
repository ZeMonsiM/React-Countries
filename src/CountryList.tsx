import { CountryInfo } from "./CountryInfo"

export function CountryList(props: {countries: any[]}) {
  const { countries } = props

  return (
    <div className="flex flex-wrap justify-around gap-4">
      {countries.map((country) => (
        <CountryInfo country={country} key={country.name.common} />
      ))}
    </div>
  )
}