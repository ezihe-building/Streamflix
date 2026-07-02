import Link from 'next/link';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function Navbar() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data?.user || null));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    setUser(null);
  }

  return (
    <nav className="navbar">
      <Link href="/" className="brand">StreamFlix <span>2026</span></Link>
      <div className="nav-links">
        <Link href="/browse">Movies</Link>
        <Link href="/browse?category=anime">Anime</Link>
        <Link href="/watchlist">My List</Link>
        {user ? (
          <button onClick={handleLogout}>Log Out</button>
        ) : (
          <>
            <Link href="/login">Log In</Link>
            <Link href="/signup" className="signup-btn">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
}
