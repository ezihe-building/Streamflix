import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { useRouter } from 'next/router';

export default function AdminUpload() {
  const [isAdmin, setIsAdmin] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('movie');
  const [videoFile, setVideoFile] = useState(null);
  const [posterFile, setPosterFile] = useState(null);
  const [status, setStatus] = useState('');
  const router = useRouter();

  useEffect(() => {
    async function check() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push('/login'); return; }
      const { data } = await supabase.from('profiles').select('is_admin').eq('id', user.id).single();
      setIsAdmin(!!data?.is_admin);
    }
    check();
  }, []);

  async function handleUpload(e) {
    e.preventDefault();
    if (!videoFile) return;
    setStatus('Uploading video... this may take a while for large files');

    const { data: { user } } = await supabase.auth.getUser();

    const videoPath = `${Date.now()}_${videoFile.name}`;
    const { error: videoErr } = await supabase.storage.from('movies').upload(videoPath, videoFile);
    if (videoErr) { setStatus('Video upload failed: ' + videoErr.message); return; }
    const { data: videoUrlData } = supabase.storage.from('movies').getPublicUrl(videoPath);

    let posterUrl = null;
    if (posterFile) {
      const posterPath = `posters/${Date.now()}_${posterFile.name}`;
      const { error: posterErr } = await supabase.storage.from('movies').upload(posterPath, posterFile);
      if (!posterErr) {
        posterUrl = supabase.storage.from('movies').getPublicUrl(posterPath).data.publicUrl;
      }
    }

    const { error: insertErr } = await supabase.from('uploaded_movies').insert({
      title,
      description,
      category,
      video_url: videoUrlData.publicUrl,
      poster_url: posterUrl,
      uploaded_by: user.id,
    });

    if (insertErr) setStatus('Saved video but failed to save record: ' + insertErr.message);
    else {
      setStatus('Uploaded successfully!');
      setTitle(''); setDescription(''); setVideoFile(null); setPosterFile(null);
    }
  }

  if (isAdmin === null) return <div className="section">Checking access...</div>;
  if (!isAdmin) return <div className="section">You don't have admin access.</div>;

  return (
    <div className="section" style={{ maxWidth: 500 }}>
      <h2>Upload New Title</h2>
      <p style={{ color: '#a8b3d1', marginBottom: 16, fontSize: 14 }}>
        Reminder: only upload content you own the rights to, that is public domain,
        or that you've properly licensed. You're legally responsible for what goes live here.
      </p>
      <form onSubmit={handleUpload}>
        <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required
          style={{ width: '100%', padding: 10, marginBottom: 12, background: '#0a0f1f', border: '1px solid #1e2a4a', color: '#fff', borderRadius: 6 }} />
        <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)}
          style={{ width: '100%', padding: 10, marginBottom: 12, background: '#0a0f1f', border: '1px solid #1e2a4a', color: '#fff', borderRadius: 6, minHeight: 80 }} />
        <select value={category} onChange={(e) => setCategory(e.target.value)}
          style={{ width: '100%', padding: 10, marginBottom: 12, background: '#0a0f1f', border: '1px solid #1e2a4a', color: '#fff', borderRadius: 6 }}>
          <option value="movie">Movie</option>
          <option value="anime">Anime</option>
          <option value="kdrama">Korean Drama/Movie</option>
        </select>
        <label style={{ display: 'block', marginBottom: 6, fontSize: 14 }}>Video file</label>
        <input type="file" accept="video/*" onChange={(e) => setVideoFile(e.target.files[0])} required style={{ marginBottom: 12 }} />
        <label style={{ display: 'block', marginBottom: 6, fontSize: 14 }}>Poster image (optional)</label>
        <input type="file" accept="image/*" onChange={(e) => setPosterFile(e.target.files[0])} style={{ marginBottom: 16 }} />
        <button className="btn-primary" style={{ width: '100%' }}>Upload</button>
      </form>
      {status && <p style={{ marginTop: 16, color: '#a8b3d1' }}>{status}</p>}
    </div>
  );
}
