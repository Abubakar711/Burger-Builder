import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogOut, ShoppingBasket } from "lucide-react";
import { clearAuth, getStoredAuth } from "../helper/helper";

const Navbar = () => {
  const [auth, setAuth] = useState(getStoredAuth);
  const navigate = useNavigate();

  useEffect(() => {
    const updateAuth = () => setAuth(getStoredAuth());
    window.addEventListener("burger-auth-change", updateAuth);
    return () => window.removeEventListener("burger-auth-change", updateAuth);
  }, []);

  const handleLogout = () => {
    clearAuth();
    navigate("/");
  };

  return (
    <header className="border-b border-base-300 bg-base-100/90">
      <nav className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5 sm:py-4">
        <Link to="/" className="flex items-center gap-3 text-lg font-black tracking-tight text-base-content sm:text-2xl">
          <span className="grid size-10 place-items-center rounded-2xl bg-primary text-primary-content">
            <ShoppingBasket size={21} />
          </span>
          Burger Builder
        </Link>

        <div className="flex flex-wrap items-center justify-end gap-1.5 sm:gap-3">
          {auth?.token ? (
            <>
              <Link to="/" className="btn btn-ghost btn-sm">Build a burger</Link>
              <Link to="/orders" className="btn btn-ghost btn-sm">My orders</Link>
              <span className="hidden text-sm font-medium text-base-content/70 md:inline">
                Hi, {auth.name}
              </span>
              <button type="button" onClick={handleLogout} className="btn btn-outline btn-sm" aria-label="Log out">
                <LogOut size={16} />
                <span className="hidden sm:inline">Log out</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">Log in</Link>
              <Link to="/signup" className="btn btn-primary btn-sm">Create account</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;