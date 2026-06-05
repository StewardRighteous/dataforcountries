import axios from "axios";
const baseURL = "https://api.openweathermap.org/data/2.5/weather";
const apiURL = import.meta.env.VITE_API_KEY;

const getWeather = (name) => {
  const req = axios.get(`${baseURL}?q=${name}&appid=${apiURL}`);
  return req.then((resp) => resp.data);
};

export default { getWeather };
