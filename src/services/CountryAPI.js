import axios from "axios";
const baseURL = "https://studies.cs.helsinki.fi/restcountries/";

const getAllCountry = () => {
  const req = axios.get(`${baseURL}/api/all`);
  return req.then((resp) => resp.data);
};

const getCountry = (name) => {
  const req = axios.get(`${baseURL}/api/name/${name}`);
  return req.then((resp) => resp.data);
};

export default { getCountry, getAllCountry };
