import { useState, useEffect, useRef } from 'react';
import { useInView } from 'motion/react';

export const useCounter = (value: number) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  
  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const timer = setInterval(() => {
      start += value / (2000 / 16);
      if (start >= value) { 
        setCount(value); 
        clearInterval(timer); 
      } else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, value]);
  
  return { count, ref };
};