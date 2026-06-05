import { useEffect, useState } from "react";
import CountryAPI from "./services/CountryAPI";
import CountryDetail from "./components/CountryDetail";

const App = () => {
  const [countryName, setCountryName] = useState("");
  const [countries, setCountries] = useState(null);
  const [countriesMatching, setCountriesMatching] = useState(null);
  const [countryDetails, setCountryDetails] = useState(null);

  useEffect(() => {
    CountryAPI.getAllCountry().then((allCountries) => {
      const names = allCountries.map((c) => c.name.common);
      setCountries(names);
      setCountryDetails(allCountries);
    });
  }, []);

  const handleCountrySearch = (e) => {
    const search = e.target.value;
    search.trim() === ""
      ? setCountriesMatching(null)
      : setCountriesMatching(
          countries.filter((c) =>
            c.toLowerCase().includes(search.toLowerCase()),
          ),
        );
    setCountryName(search);
  };

  if (!countries) {
    return <p>Loading Countries...</p>;
  }

  if (countriesMatching === null) {
    return (
      <div>
        <input type="text" value={countryName} onChange={handleCountrySearch} />
        {countriesMatching === null && (
          <p>Type on the Search bar to Search for Countries</p>
        )}
      </div>
    );
  }

  if (countriesMatching.length !== 1) {
    return (
      <div>
        <input type="text" value={countryName} onChange={handleCountrySearch} />
        {countriesMatching.length === 0 && (
          <p>Enter a valid country name from the list</p>
        )}
        {countriesMatching.length > 10 && (
          <p>Too many matches, specify another filter </p>
        )}
        {countriesMatching.length <= 10 &&
          countriesMatching.map((c) => (
            <div key={c}>
              {c}
              <button
                onClick={() => handleCountrySearch({ target: { value: c } })}
              >
                show
              </button>
            </div>
          ))}
      </div>
    );
  }

  const searchedCountryIndex = countries.findIndex(
    (c) => c === countriesMatching[0],
  );
  const searchedCountryDetail = countryDetails[searchedCountryIndex];

  return (
    <div>
      <input type="text" value={countryName} onChange={handleCountrySearch} />
      <CountryDetail country={searchedCountryDetail} />
    </div>
  );
};

export default App;
