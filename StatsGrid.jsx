// ─────────────────────────────────────────────
// WHY THIS COMPONENT?
//
// StatsGrid takes in "user" and "repos" and
// computes derived values from them.
//
// WHY compute here and not in the hook?
// The hook fetches raw API data. Derived values
// (like total stars across repos) are a UI concern —
// they only make sense when DISPLAYING to a user.
// Keep data transformation close to where it's used.
// ─────────────────────────────────────────────

export default function StatsGrid({ user, repos }) {
  // .reduce() loops through all repos and sums up stars/forks
  // WHY reduce? It's the standard JS way to "accumulate" a value
  const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);
  const totalForks = repos.reduce((sum, r) => sum + r.forks_count, 0);

  const stats = [
    { label: "Public Repos", value: user.public_repos },
    { label: "Total Stars",  value: totalStars.toLocaleString() },
    { label: "Total Forks",  value: totalForks.toLocaleString() },
    { label: "Gists",        value: user.public_gists },
  ];

  return (
    <div className="stats-grid">
      {/* WHY .map()? It converts an array of data into an array of JSX elements */}
      {stats.map((stat) => (
        // WHY key prop? React uses it to efficiently re-render only changed items
        <div key={stat.label} className="stat-card">
          <p className="stat-label">{stat.label}</p>
          <p className="stat-value">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}
