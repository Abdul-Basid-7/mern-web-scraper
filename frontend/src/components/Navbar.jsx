import { useContext } from "react";

import { Link } from "react-router-dom";

import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-black text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          to="/"
          className="text-3xl font-extrabold tracking-wide text-yellow-400"
        >
          NewsScraper
        </Link>

        <div className="flex items-center gap-6 text-lg">
          <Link
            to="/"
            className="hover:text-yellow-400 transition"
          >
            Home
          </Link>

          {user && (
            <Link
              to="/bookmarks"
              className="hover:text-yellow-400 transition"
            >
              Bookmarks
            </Link>
          )}

          {user ? (
            <>
              <span className="text-sm text-gray-300">
                Hi, {user.name}
              </span>

              <button
                onClick={logout}
                className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="hover:text-yellow-400 transition"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="bg-yellow-400 text-black px-4 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;