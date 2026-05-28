import SearchBar from "./components/SearchBar";
import ProfileCard from "./components/ProfileCard";
import StatsGrid from "./components/StatsGrid";
import LanguageChart from "./components/LanguageChart";
import RepoList from "./components/RepoList";
import { useGitHub } from "./hooks/useGitHub";
import "./index.css";

// ─────────────────────────────────────────────
// WHY IS App.jsx THE ROOT?
//
// App.jsx is the "orchestrator" — it:
//   1. Holds the shared data (user, repos)
//   2. Passes it down to child components as props
//   3. Decides WHAT to render based on state
//
// This is called "lifting state up" — data lives
// at the highest component that needs it, then
// flows DOWN to children. Data never flows up.
//
// COMPONENT TREE:
//   App
//   ├── SearchBar       (input + button)
//   ├── ProfileCard     (avatar, name, bio)
//   ├── StatsGrid       (repos, stars, forks)
//   ├── LanguageChart   (pie chart)
//   └── RepoList        (filterable repo cards)
// ─────────────────────────────────────────────

export default function App() {
  // Pull everything from our custom hook
  const { user, repos, loading, error, fetchProfile } = useGitHub();

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">GitHub Analyzer</h1>
        <p className="app-subtitle">Explore any public GitHub profile</p>
      </header>

      <main className="app-main">
        {/* SearchBar gets fetchProfile as a prop — it calls it when user submits */}
        <SearchBar onSearch={fetchProfile} loading={loading} />

        {/* WHY conditional rendering?
            We only show components when data is ready.
            Trying to render ProfileCard without "user" would crash. */}
        {loading && <p className="status-msg">Fetching profile...</p>}
        {error   && <p className="status-msg error">{error}</p>}

        {user && (
          <>
            <ProfileCard user={user} />
            <StatsGrid user={user} repos={repos} />
            <div className="two-col">
              <LanguageChart repos={repos} />
              <RepoList repos={repos} />
            </div>
          </>
        )}

        {/* Show a prompt when nothing is searched yet */}
        {!user && !loading && !error && (
          <p className="status-msg">Enter a GitHub username above to get started.</p>
        )}
      </main>
    </div>
  );
}
