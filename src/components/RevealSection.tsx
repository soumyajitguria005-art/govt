import { ReactNode, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface RevealSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  immediate?: boolean;
  delayMs?: number;
}

export function RevealSection({
  children,
  className = '',
  id,
  immediate = false,
  delayMs = 0,
}: RevealSectionProps) {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(immediate || reducedMotion);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (immediate || reducedMotion) {
      setVisible(true);
      return;
    }

    const element = ref.current;
    if (!element || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [immediate, reducedMotion]);

  return (
    <div
      ref={ref}
      id={id}
      style={!reducedMotion && delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`portal-reveal ${visible ? 'portal-reveal-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
