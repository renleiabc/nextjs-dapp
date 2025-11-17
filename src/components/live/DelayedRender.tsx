import { useEffect, useState } from 'react';

export function DelayedRender({ delay = 1000, children }: { delay?: number; children: React.ReactNode }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return show ? <>{children}</> : null;
}
