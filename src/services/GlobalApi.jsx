import axios from "axios";

// API_KEY
const key = import.meta.env.VITE_API_KEY;

// base URL
const axiosCreate = axios.create({
  baseURL: "https://api.rawg.io/api",
});

// Endpoint
const getGenreList = axiosCreate.get(`/genres?key=${key}`);
const getAllGames = axiosCreate.get(`/games?key=${key}`);

export default {
  getGenreList,
  getAllGames,
};

