import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useRouter } from 'next/router';
import Link from 'next/link';

export default function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) setError(error.message);
    else setDone(true);
  }

  if (done) {
    return (
      <div className="auth-form">
        <h1>Check your email</h1>
        <p style={{ color: '#a8b3d1' }}>We sent a confirmation link to {email}.</p>
      </div>
    );
  }

  return (
    <div className="auth-form">
      <h1>Sign Up</h1>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password (min 6 chars)" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
        {error && <p style={{ color: '#f87171', marginBottom: 12 }}>{error}</p>}
        <button className="btn-primary" style={{ width: '100%' }}>Create Account</button>
      </form>
      <p style={{ marginTop: 16, color: '#a8b3d1' }}>
        Already have an account? <Link href="/login" style={{ color: '#3b82f6' }}>Log in</Link>
      </p>
    </div>
  );
}
