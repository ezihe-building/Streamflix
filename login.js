import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useRouter } from 'next/router';
import Link from 'next/link';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError(error.message);
    else router.push('/');
  }

  return (
    <div className="auth-form">
      <h1>Log In</h1>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {error && <p style={{ color: '#f87171', marginBottom: 12 }}>{error}</p>}
        <button className="btn-primary" style={{ width: '100%' }}>Log In</button>
      </form>
      <p style={{ marginTop: 16, color: '#a8b3d1' }}>
        No account? <Link href="/signup" style={{ color: '#3b82f6' }}>Sign up</Link>
      </p>
    </div>
  );
}
