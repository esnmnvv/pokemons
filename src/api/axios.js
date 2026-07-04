import axios from "axios";

const createAxios = () =>
  axios.create({
    baseURL: "https://pokeapi.co/api/v2/",
    headers: { "Content-Type": "application/json" },
  });

const mainApi = createAxios();

export { mainApi };
