import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        [
          "rounded-md px-3 py-2 text-sm font-medium transition",
          isActive ? "bg-white/10 text-white" : "text-white/80 hover:text-white"
        ].join(" ")
      }
    >
      {children}
    </NavLink>
  );
}

export default function Navbar() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/home" className="flex items-center gap-2">
          <div className="h-7 w-7 rounded bg-netflix-red" />
          <span className="text-lg font-extrabold tracking-wide">NETFLIX</span>
        </Link>

        <nav className="flex items-center gap-2">
          <NavItem to="/home">Home</NavItem>
          <button
            type="button"
            onClick={onLogout}
            className="rounded-md px-3 py-2 text-sm font-medium text-white/80 transition hover:bg-white/10 hover:text-white"
          >
            Logout
          </button>
        </nav>
      </div>

      {user?.email ? (
        <div className="mx-auto max-w-6xl px-4 pb-3">
          <p className="text-xs text-white/50">Signed in as {user.email}</p>
        </div>
      ) : null}
    </header>
  );
}

