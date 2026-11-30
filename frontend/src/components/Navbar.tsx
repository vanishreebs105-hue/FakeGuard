import { Link, NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Shield, LogOut, User } from "lucide-react";
import { getHealth } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import { cn } from "../lib/cn";

const links = [
  { to: "/", label: "Home", exact: true },
  { to: "/analyze", label: "Analyze" },
  { to: "/technology", label: "Technology" },
  { to: "/model", label: "Model" },
  { to: "/insights", label: "Insights" },
  { to: "/about", label: "About" },
];

export function Navbar() {
  const [online, setOnline] = useState<boolean | null>(null);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;
    const ping = async () => {
      try {
        const h = await getHealth();
        if (!cancelled) setOnline(h.model_loaded);
      } catch {
        if (!cancelled) setOnline(false);
      }
    };
    ping();
    const id = setInterval(ping, 25000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg-base/85 backdrop-blur-md">
      <div className="container-content h-16 flex items-center justify-between gap-6">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-7 h-7 rounded-md bg-accent flex items-center justify-center">
            <Shield size={14} className="text-white" strokeWidth={2.2} />
          </div>
          <div className="leading-none">
            <div className="text-[15px] font-semibold text-text-primary tracking-tight">
              FakeGuard
            </div>
            <div className="text-2xs text-text-muted mt-0.5">
              Account Intelligence
            </div>
          </div>
        </Link>

        {/* Center nav */}
        <nav className="hidden lg:flex items-center gap-0.5">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.exact}
              className={({ isActive }) =>
                cn(
                  "px-3 py-2 text-[13px] font-medium rounded-md transition-colors duration-100",
                  isActive
                    ? "text-text-primary bg-bg-muted"
                    : "text-text-secondary hover:text-text-primary hover:bg-bg-muted/60"
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3 shrink-0">
          {/* API status pill */}
          <div
            className={cn(
              "hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-2xs font-medium",
              online === null && "border-border text-text-muted",
              online === true &&
                "border-genuine-border bg-genuine-subtle text-genuine-text",
              online === false &&
                "border-suspicious-border bg-suspicious-subtle text-suspicious-text"
            )}
          >
            <span
              className={cn(
                "w-1.5 h-1.5 rounded-full",
                online === true && "bg-genuine",
                online === false && "bg-suspicious",
                online === null && "bg-text-faint"
              )}
            />
            {online === null ? "Checking" : online ? "Online" : "Offline"}
          </div>

          {/* Auth area */}
          {isAuthenticated ? (
            <>
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-bg-muted border border-border">
                <User size={12} className="text-text-muted" />
                <span className="text-[12px] font-medium text-text-primary max-w-[100px] truncate">
                  {user?.full_name || user?.username}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="btn btn-secondary btn-sm !rounded-full"
                title="Sign out"
              >
                <LogOut size={13} />
                <span className="hidden sm:inline">Sign out</span>
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="btn btn-primary btn-sm !rounded-full"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}