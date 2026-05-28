import { useState } from "react";

// ─────────────────────────────────────────────
// WHY THIS FILE EXISTS (Custom Hook Pattern)
//
// A "custom hook" is just a function that starts
// with "use" and can call other React hooks inside.
//
// We separate ALL API logic here so that:
//   - Components stay clean (no messy fetch calls)
//   - We can reuse this logic in multiple components
//   - It's easy to test or swap the API later
//
// Think of it as the "data layer" of your app.
// ─────────────────────────────────────────────

const BASE_URL = "https://api.github.com";

export function useGitHub() {
  // useState stores data that, when changed, re-renders the UI
  const [user, setUser] = useState(null);       // GitHub user profile
  const [repos, setRepos] = useState([]);        // list of repos
  const [loading, setLoading] = useState(false); // show spinner?
  const [error, setError] = useState(null);      // error message

  // This function is called when user clicks "Analyze"
  const fetchProfile = async (username) => {
    // Reset previous data before a new search
    setLoading(true);
    setError(null);
    setUser(null);
    setRepos([]);

    try {
      // WHY Promise.all?
      // Instead of waiting for user THEN repos (slow),
      // we fetch BOTH at the same time (fast).
      const [userRes, reposRes] = await Promise.all([
        fetch(`${BASE_URL}/users/${username}`),
        fetch(`${BASE_URL}/users/${username}/repos?per_page=100&sort=stars`),
      ]);

      // If GitHub returns a non-200 status, throw an error
      if (!userRes.ok) throw new Error("User not found. Check the username.");

      const userData = await userRes.json();
      const reposData = await reposRes.json();

      setUser(userData);
      setRepos(reposData);
    } catch (err) {
      setError(err.message);
    } finally {
      // "finally" runs whether the request succeeded or failed
      setLoading(false);
    }
  };

  // WHY return an object?
  // Components destructure only what they need:
  // const { user, loading } = useGitHub();
  return { user, repos, loading, error, fetchProfile };
}
