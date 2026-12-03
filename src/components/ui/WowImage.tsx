'use client';

import { useWow } from '@/hooks/useWow';

export default function WowImage({ src, alt }: { src: string; alt: string }) {
  const wow = useWow<HTMLDivElement>('.1s');
  return (
    <div ref={wow.ref} className={wow.className} style={wow.style}>
      <img className="img-responsive" src={src} alt={alt} />
    </div>
  );
}
