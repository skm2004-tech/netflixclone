import { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import MovieCard from "../components/MovieCard.jsx";
import SkeletonCard from "../components/SkeletonCard.jsx";
import { searchMovies } from "../api/omdb.js";
import { useDebounce } from "../hooks/useDebounce.js";

function MovieRow({ title, items, isLoading }) {
  return (
    <section className="mt-8">
      <div className="mb-3 flex items-end justify-between">
        <h2 className="text-lg font-bold tracking-tight">{title}</h2>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-2">
        {isLoading
          ? Array.from({ length: 8 }).map((_, idx) => (
              <SkeletonCard key={idx} variant="row" />
            ))
          : items.map((m) => <MovieCard key={m.imdbID} movie={m} variant="row" />)}
      </div>
    </section>
  );
}

export default function Home() {
  const [query, setQuery] = useState("batman");
  const debouncedQuery = useDebounce(query, 450);

  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const heroMovie = useMemo(() => movies?.[0] || null, [movies]);

  useEffect(() => {
    let cancelled = false;

    async function run() {
      setIsLoading(true);
      setError("");

      try {
        const data = await searchMovies(debouncedQuery || "batman");

        if (cancelled) return;

        if (data?.Response === "False") {
          setMovies([]);
          setError(data?.Error || "No results found.");
          return;
        }

        setMovies(Array.isArray(data?.Search) ? data.Search : []);
      } catch (err) {
        if (!cancelled) {
          setMovies([]);
          setError(err?.message || "Failed to fetch movies.");
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, [debouncedQuery]);

  const topPicks = useMemo(() => movies.slice(0, 10), [movies]);
  const moreLikeThis = useMemo(() => movies.slice(10, 20), [movies]);

  return (
    <div className="min-h-screen bg-netflix-black">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 pb-16">
        <section className="relative mt-6 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 via-black to-black shadow-soft">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(229,9,20,0.35),transparent_45%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(255,255,255,0.10),transparent_40%)]" />
          </div>

          <div className="relative grid gap-8 p-6 md:grid-cols-2 md:p-10">
            <div className="space-y-4">
              <p className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80">
                Netflix-style demo • OMDB powered
              </p>
              <h1 className="text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
                Discover movies you’ll love.
              </h1>
              <p className="max-w-prose text-sm text-white/70">
                Search instantly with a smooth, debounced experience. Click any
                title to view full details.
              </p>

              <div className="mt-4">
                <label className="mb-2 block text-sm text-white/70">
                  Search
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    className="nf-input"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Try: batman, avengers, dune..."
                  />
                  <button
                    type="button"
                    className="nf-button sm:w-40"
                    onClick={() => setQuery((q) => q.trim())}
                  >
                    Search
                  </button>
                </div>
                <p className="mt-2 text-xs text-white/45">
                  Tip: results update automatically after you stop typing.
                </p>
              </div>

              {error && !isLoading ? (
                <div className="rounded-md border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70">
                  {error}
                </div>
              ) : null}
            </div>

            <div className="flex items-center justify-center md:justify-end">
              {isLoading ? (
                <div className="w-full max-w-xs">
                  <SkeletonCard />
                </div>
              ) : heroMovie ? (
                <div className="w-full max-w-xs">
                  <MovieCard movie={heroMovie} />
                </div>
              ) : (
                <div className="w-full max-w-xs rounded-xl border border-white/10 bg-white/5 p-6 text-sm text-white/60">
                  No hero title available.
                </div>
              )}
            </div>
          </div>
        </section>

        <MovieRow title="Top Picks" items={topPicks} isLoading={isLoading} />
        {moreLikeThis.length > 0 || isLoading ? (
          <MovieRow
            title="More Like This"
            items={moreLikeThis}
            isLoading={isLoading}
          />
        ) : null}

        <section className="mt-10">
          <div className="mb-4 flex items-end justify-between">
            <h2 className="text-lg font-bold tracking-tight">Browse</h2>
            <p className="text-xs text-white/50">
              {isLoading ? "Loading..." : `${movies.length} results`}
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {Array.from({ length: 15 }).map((_, idx) => (
                <SkeletonCard key={idx} />
              ))}
            </div>
          ) : movies.length === 0 ? (
            <div className="rounded-xl border border-white/10 bg-white/5 p-8 text-center">
              <p className="text-base font-semibold">No results found</p>
              <p className="mt-1 text-sm text-white/60">
                Try a different search term.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {movies.map((m) => (
                <MovieCard key={m.imdbID} movie={m} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

