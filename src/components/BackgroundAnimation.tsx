'use client';

import { useEffect, useState } from 'react';

export default function BackgroundAnimation() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Animated gradient circles */}
      <div
        className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 dark:opacity-10 animate-blob"
        style={{
          transform: `translate(${scrollY * 0.1}px, ${scrollY * 0.15}px)`,
        }}
      />
      <div
        className="absolute top-0 right-1/4 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 dark:opacity-10 animate-blob animation-delay-2000"
        style={{
          transform: `translate(${-scrollY * 0.1}px, ${scrollY * 0.2}px)`,
        }}
      />
      <div
        className="absolute -bottom-8 left-1/2 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 dark:opacity-10 animate-blob animation-delay-4000"
        style={{
          transform: `translate(${scrollY * 0.05}px, ${-scrollY * 0.1}px)`,
        }}
      />
    </div>
  );
}

