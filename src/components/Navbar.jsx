import React from "react";
import { FaSearch, FaHeart, FaFilm } from "react-icons/fa";

const Navbar = ({ onSearch }) => {
  const [term, setTerm] = React.useState("");
  const [isOpen, setIsOpen] = React.useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!term.trim()) return;
    onSearch(term.trim());
    setTerm("");
  };

  return (
    <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-md shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2 text-white text-xl font-bold cursor-pointer">
          <FaFilm className="text-blue-500" />
          MovieExplorer
        </div>

        {/* Search (Desktop) */}
        <form
          onSubmit={handleSubmit}
          className="hidden md:flex items-center bg-white rounded-lg overflow-hidden w-full max-w-md mx-6"
        >
          <input
            type="text"
            placeholder="Search movies..."
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            className="px-4 py-2 w-full outline-none text-black"
          />
          <button
            type="submit"
            className="bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition"
          >
            <FaSearch />
          </button>
        </form>

        {/* Right Menu */}
        <div className="hidden md:flex items-center gap-6 text-white text-sm">
          <button className="hover:text-gray-400 transition">
            Home
          </button>

          <button className="flex items-center gap-1 hover:text-gray-400 transition">
            <FaHeart className="text-red-500" />
            Favorites
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-black px-6 pb-4 space-y-4">

          <form
            onSubmit={handleSubmit}
            className="flex items-center bg-white rounded-lg overflow-hidden"
          >
            <input
              type="text"
              placeholder="Search movies..."
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              className="px-4 py-2 w-full outline-none text-black"
            />
            <button
              type="submit"
              className="bg-blue-600 px-4 py-2 text-white"
            >
              <FaSearch />
            </button>
          </form>

          <button className="block text-white hover:text-gray-400">
            Home
          </button>

          <button className="flex items-center gap-2 text-white hover:text-gray-400">
            <FaHeart className="text-red-500" />
            Favorites
          </button>

        </div>
      )}
    </nav>
  );
};

export default Navbar;