import { useEffect, useState, type CSSProperties } from 'react';
import { isMobileDevice } from '@/lib/device';
import { useInView } from './useInView';

/** React version of wow.js "zoomIn" (disabled on mobile, like the original config). */
export function useWow<T extends HTMLElement>(delay = '0s') {
  const { ref, seen } = useInView<T>();
  const [ready, setReady] = useState(false);
  const [mobile, setMobile] = useState(false);
  useEffect(() => { setMobile(isMobileDevice()); setReady(true); }, []);

  const hidden = ready && !mobile && !seen;
  const className = seen && !mobile ? 'wow animated zoomIn' : 'wow';
  const style: CSSProperties = hidden ? { visibility: 'hidden' } : { animationDelay: delay };
  return { ref, className, style };
}
