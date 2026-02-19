import axios from "axios";

const OMDB_BASE_URL = "https://www.omdbapi.com/";

function getApiKey() {
  const key = import.meta.env.VITE_OMDB_API_KEY;
  if (!key) {
    // Fail fast during development; consumers can show the message in UI.
    throw new Error(
      "Missing OMDB API key. Add VITE_OMDB_API_KEY to your .env file."
    );
  }
  return key;
}

export const omdbClient = axios.create({
  baseURL: OMDB_BASE_URL,
  timeout: 15000
});

export async function searchMovies(query) {
  const q = String(query ?? "").trim();
  if (!q) return { Search: [], totalResults: "0", Response: "True" };

  const { data } = await omdbClient.get("/", {
    params: {
      s: q,
      apikey: getApiKey()
    }
  });

  return data;
}

export async function getMovieById(imdbId) {
  const id = String(imdbId ?? "").trim();
  if (!id) throw new Error("Missing imdb id.");

  const { data } = await omdbClient.get("/", {
    params: {
      i: id,
      apikey: getApiKey(),
      plot: "full"
    }
  });

  return data;
}

