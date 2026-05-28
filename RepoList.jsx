import { useState } from "react";

// ─────────────────────────────────────────────
// WHY THIS COMPONENT?
//
// RepoList handles filtering + sorting.
// This is UI logic — it doesn't change the actual
// data, just how we DISPLAY it.
//
// WHY not filter in the hook?
// The hook fetches ALL repos once. Filtering happens
// every time the user changes the dropdown, so it
// should be fast and local — no API call needed.
// ─────────────────────────────────────────────

export default function RepoList({ repos }) {
  const [sortBy, setSortBy] = useState("stars");
  const [filterLang, setFilterLang] = useState("All");

  // Get unique languages for the dropdown
  // "Set" automatically removes duplicates
  const languages = ["All", ...new Set(repos.map((r) => r.language).filter(Boolean))];

  // WHY chain .filter().sort()?
  // Each method returns a NEW array — original stays untouched.
  // This is called "immutability" — a core React principle.
  const filtered = repos
    .filter((r) => filterLang === "All" || r.language === filterLang)
    .sort((a, b) => {
      if (sortBy === "stars") return b.stargazers_count - a.stargazers_count;
      if (sortBy === "forks") return b.forks_count - a.forks_count;
      if (sortBy === "updated") return new Date(b.updated_at) - new Date(a.updated_at);
      return 0;
    })
    .slice(0, 10); // Show top 10 repos

  return (
    <div className="repo-panel">
      <div className="repo-header">
        <h3 className="panel-title">Top Repositories</h3>
        <div className="repo-controls">
          {/* WHY controlled inputs? React stays in sync with what the user picks */}
          <select value={filterLang} onChange={(e) => setFilterLang(e.target.value)}>
            {languages.map((l) => <option key={l}>{l}</option>)}
          </select>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="stars">Sort: Stars</option>
            <option value="forks">Sort: Forks</option>
            <option value="updated">Sort: Recently Updated</option>
          </select>
        </div>
      </div>

      <div className="repo-list">
        {filtered.map((repo) => (
          <div key={repo.id} className="repo-row">
            <div className="repo-main">
              {/* Opens GitHub repo in a new tab */}
              <a href={repo.html_url} target="_blank" rel="noreferrer" className="repo-name">
                {repo.name}
              </a>
              {repo.description && (
                <p className="repo-desc">{repo.description}</p>
              )}
              <div className="repo-meta">
                {repo.language && <span className="lang-badge">{repo.language}</span>}
                <span>⭐ {repo.stargazers_count.toLocaleString()}</span>
                <span>🍴 {repo.forks_count.toLocaleString()}</span>
                <span>🕒 {new Date(repo.updated_at).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
