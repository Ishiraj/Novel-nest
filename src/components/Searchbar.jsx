import { useState } from "react";
import "./Searchbar.css";
import booksData from "../../BooksData";        
import SearchResults from "./SearchResults";    

function SearchBar() {
  const [search, setSearch] = useState("");

  // Filter by title — case-insensitive, empty input shows nothing
  const filteredBooks =
    search.trim() === ""
      ? []
      : booksData.filter((book) =>
          book.title.toLowerCase().includes(search.toLowerCase())
        );

  return (
    <div className="searchbar-wrapper">
      <input
        type="text"
        placeholder="Search books..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      {/* Show results when user typed something */}
      {search.trim() !== "" && (
        <SearchResults
          results={filteredBooks}
          searchTerm={search}
          onSelect={() => setSearch("")}  
        />
      )}
    </div>
  );
}

export default SearchBar;

