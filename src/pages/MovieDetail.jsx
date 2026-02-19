import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import { getMovieById } from "../api/omdb.js";

const FALLBACK_POSTER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='600'%3E%3Crect width='100%25' height='100%25' fill='%23111111'/%3E%3Ctext x='50%25' y='50%25' fill='%23ffffff' opacity='0.4' font-family='Arial' font-size='22' text-anchor='middle'%3ENo Poster%3C/text%3E%3C/svg%3E";

function DetailItem({ label, value }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/5 p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-white/50">
        {label}
      </p>
      <p className="mt-1 text-sm text-white/85">{value || "—"}</p>
    </div>
  );
}

export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function run() {
      setIsLoading(true);
      setError("");
      try {
        const data = await getMovieById(id);
        if (cancelled) return;

        if (data?.Response === "False") {
          setMovie(null);
          setError(data?.Error || "Movie not found.");
          return;
        }

        setMovie(data);
      } catch (err) {
        if (!cancelled) setError(err?.message || "Failed to load movie.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    run();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const poster = useMemo(() => {
    if (!movie?.Poster || movie.Poster === "N/A") return FALLBACK_POSTER;
    return movie.Poster;
  }, [movie]);

  return (
    <div className="min-h-screen bg-netflix-black">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/home"
            className="rounded-md px-3 py-2 text-sm font-medium text-white/80 transition hover:bg-white/10 hover:text-white"
          >
            ← Back to Home
          </Link>
        </div>

        {isLoading ? (
          <div className="grid gap-8 md:grid-cols-[320px_1fr]">
            <div className="aspect-[2/3] w-full animate-pulse rounded-xl bg-white/10" />
            <div className="space-y-4">
              <div className="h-8 w-2/3 animate-pulse rounded bg-white/10" />
              <div className="h-4 w-full animate-pulse rounded bg-white/10" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-white/10" />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-16 animate-pulse rounded-lg bg-white/10"
                  />
                ))}
              </div>
            </div>
          </div>
        ) : error ? (
          <div className="rounded-xl border border-white/10 bg-white/5 p-8 text-center">
            <p className="text-base font-semibold">{error}</p>
            <p className="mt-1 text-sm text-white/60">
              Please go back and try another title.
            </p>
          </div>
        ) : movie ? (
          <div className="grid gap-8 md:grid-cols-[320px_1fr]">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-white/5 shadow-soft">
              <img
                src={poster}
                alt={movie?.Title || "Movie poster"}
                className="h-full w-full object-cover"
              />
            </div>

            <div>
              <h1 className="text-3xl font-extrabold tracking-tight">
                {movie.Title}
              </h1>
              <p className="mt-2 text-sm text-white/70">{movie.Plot}</p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <DetailItem label="Genre" value={movie.Genre} />
                <DetailItem label="Director" value={movie.Director} />
                <DetailItem label="IMDB Rating" value={movie.imdbRating} />
                <DetailItem label="Runtime" value={movie.Runtime} />
                <DetailItem label="Year" value={movie.Year} />
                <DetailItem label="Rated" value={movie.Rated} />
              </div>
            </div>
          </div>
        ) : null}
      </main>
    </div>
  );
}

