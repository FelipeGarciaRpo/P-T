import { useState, useEffect } from 'react';
import { useProgress } from '@react-three/drei';

export function useModelLoader() {
  const { progress, active } = useProgress();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!active && progress === 100) {
      const t = setTimeout(() => setReady(true), 300);
      return () => clearTimeout(t);
    }
  }, [active, progress]);

  return { ready, progress };
}