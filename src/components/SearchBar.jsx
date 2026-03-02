import React from "react";
import { FaSearch } from "react-icons/fa";

const SearchBar = ({ onSearch }) => {
  const [term, setTerm] = React.useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!term.trim()) return;
    onSearch(term.trim());
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center w-full"
    >
      <div className="flex items-center w-full bg-white rounded-lg overflow-hidden shadow-sm">

        <input
          type="text"
          placeholder="Search movies..."
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          className="w-full px-4 py-2 text-black outline-none"
        />

        <button
          type="submit"
          className=" px-4 py-2 text-blue-500  transition flex items-center justify-center"
        >
          <FaSearch />
        </button>

      </div>
    </form>
  );
};

export default SearchBar;