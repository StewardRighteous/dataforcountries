import WeatherAPI from "../services/WeatherAPI";
import { useEffect, useState } from "react";

const CountryDetail = ({ country }) => {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    WeatherAPI.getWeather(country.name.common).then((weatherData) =>
      setWeather(weatherData),
    );
  }, [country.name.common]);

  return (
    <div>
      <h1>{country.name.common}</h1>
      <p>Capital {country.capital[0]}</p>
      <p>Area {country.area}</p>
      <h2>Languages</h2>
      <ul>
        {Object.values(country.languages).map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
      <img src={country.flags.png} alt={country.flags.alt} />
      {weather !== null && (
        <>
          <h2>Weather in {country.name.common}</h2>
          <p>
            Temperature {Math.trunc((weather.main.temp - 273.15) * 100) / 100}{" "}
            celsius
          </p>
          <img
            src={`https://openweathermap.org/payload/api/media/file/${weather.weather[0].icon}.png`}
          />
          <p>Wind {weather.wind.speed} m/s</p>
        </>
      )}
    </div>
  );
};
export default CountryDetail;
