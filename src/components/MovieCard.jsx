import { Link } from "react-router-dom";

const FALLBACK_POSTER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='600'%3E%3Crect width='100%25' height='100%25' fill='%23111111'/%3E%3Ctext x='50%25' y='50%25' fill='%23ffffff' opacity='0.4' font-family='Arial' font-size='22' text-anchor='middle'%3ENo Poster%3C/text%3E%3C/svg%3E";

export default function MovieCard({ movie, variant = "grid" }) {
  const poster =
    movie?.Poster && movie.Poster !== "N/A" ? movie.Poster : FALLBACK_POSTER;

  const cardClasses =
    variant === "row"
      ? "w-[160px] sm:w-[180px] md:w-[200px]"
      : "w-full";

  return (
    <Link
      to={`/movie/${movie?.imdbID}`}
      className={[
        "group relative block overflow-hidden rounded-lg bg-white/5 shadow-soft ring-1 ring-white/10 transition",
        "hover:-translate-y-1 hover:scale-[1.02] hover:bg-white/10 hover:ring-white/20",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-netflix-red",
        cardClasses
      ].join(" ")}
    >
      <div className="aspect-[2/3] w-full overflow-hidden bg-netflix-black">
        <img
          src={poster}
          alt={movie?.Title || "Movie poster"}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      <div className="space-y-1 p-3">
        <h3 className="line-clamp-1 text-sm font-semibold text-white">
          {movie?.Title}
        </h3>
        <p className="text-xs text-white/60">{movie?.Year}</p>
      </div>
    </Link>
  );
}

