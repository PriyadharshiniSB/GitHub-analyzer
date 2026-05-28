// ─────────────────────────────────────────────
// WHY THIS COMPONENT?
//
// ProfileCard receives "user" as a prop and just
// DISPLAYS it. It has zero logic, zero state.
// These are called "presentational components".
//
// WHY split display from logic?
// - Easy to test (just pass fake data)
// - Easy to restyle without breaking anything
// - Clear responsibility: this component ONLY renders
// ─────────────────────────────────────────────

export default function ProfileCard({ user }) {
  return (
    <div className="profile-card">
      {/* WHY alt text? Accessibility — screen readers use it */}
      <img
        src={user.avatar_url}
        alt={`${user.login}'s avatar`}
        className="avatar"
      />
      <div className="profile-info">
        <h2 className="profile-name">{user.name || user.login}</h2>
        <p className="profile-handle">@{user.login}</p>
        {user.bio && <p className="profile-bio">{user.bio}</p>}

        <div className="profile-meta">
          {user.location && <span>📍 {user.location}</span>}
          <span>👥 {user.followers.toLocaleString()} followers</span>
          <span>🔗 {user.following} following</span>
          {/* Convert ISO date to readable year */}
          <span>📅 Joined {new Date(user.created_at).getFullYear()}</span>
        </div>

        {user.blog && (
          <a href={user.blog} target="_blank" rel="noreferrer" className="profile-link">
            🌐 {user.blog}
          </a>
        )}
      </div>
    </div>
  );
}
