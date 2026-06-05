import { useState } from "react";

const App = () => {
  const [countryName, setCountryName] = useState("");

  return (
    <div>
      <input
        type="text"
        value={countryName}
        onChange={(e) => setCountryName(e.target.value)}
      />
      <p></p>
    </div>
  );
};

export default App;
