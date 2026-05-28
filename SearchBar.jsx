import { useState } from "react";

// ─────────────────────────────────────────────
// WHY A SEPARATE COMPONENT?
//
// SearchBar has its OWN local state (what the
// user is typing). This state doesn't need to
// live in the parent — it only matters here.
//
// Rule of thumb: if state is only used in ONE
// place, keep it there. Don't lift it up.
// ─────────────────────────────────────────────

export default function SearchBar({ onSearch, loading }) {
  // "username" is local state — only SearchBar cares about it
  const [username, setUsername] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload on form submit
    if (username.trim()) onSearch(username.trim());
  };

  return (
    // WHY <form>? So pressing Enter key also triggers the search
    <form onSubmit={handleSubmit} className="search-form">
      <input
        type="text"
        placeholder="Enter GitHub username..."
        value={username}
        // onChange keeps React's state in sync with what user types
        onChange={(e) => setUsername(e.target.value)}
        className="search-input"
      />
      <button type="submit" disabled={loading} className="search-btn">
        {/* Show different text based on loading state */}
        {loading ? "Analyzing..." : "Analyze →"}
      </button>
    </form>
  );
}
