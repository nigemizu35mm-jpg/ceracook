import { useState } from 'react';

// Menampilkan kotak penanda bila file foto belum ditaruh di public/images.
export default function Photo({ src, alt, className = '' }) {
  const [missing, setMissing] = useState(false);
  if (missing) {
    return <div className={`photo placeholder ${className}`}>Taruh foto: public{src}</div>;
  }
  return <img className={`photo ${className}`} src={src} alt={alt} onError={() => setMissing(true)} />;
}
