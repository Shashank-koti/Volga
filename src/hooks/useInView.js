import { useEffect, useState } from 'react';

export function useInView(ref, { once = false, amount = 0, margin = '0px' } = {}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = ref.current;
    if (!target) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      const inView = entry.isIntersecting && entry.intersectionRatio >= amount;
      setVisible(inView);
      if (once && inView) observer.disconnect();
    }, { rootMargin: margin, threshold: amount });

    observer.observe(target);
    return () => observer.disconnect();
  }, [ref, once, amount, margin]);

  return visible;
}
