import { useRef, useEffect } from 'react';

export default function VideoPlayer({ src, poster, onProgress, startAt = 0 }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current && startAt > 0) {
      videoRef.current.currentTime = startAt;
    }
  }, [startAt]);

  function handleTimeUpdate(e) {
    if (onProgress) {
      onProgress(e.target.currentTime, e.target.duration);
    }
  }

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      controls
      autoPlay
      onTimeUpdate={handleTimeUpdate}
      style={{
        width: '100%',
        maxHeight: '80vh',
        backgroundColor: '#000',
        borderRadius: '8px',
      }}
    >
      Your browser does not support video playback.
    </video>
  );
}
