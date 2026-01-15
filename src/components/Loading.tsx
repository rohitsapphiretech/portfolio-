'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

type LoadingProps = {
  onComplete?: () => void;
};

export default function Loading({ onComplete }: Readonly<LoadingProps>) {
  const [progress, setProgress] = useState(1);
  const [loadingText, setLoadingText] = useState('Initializing...');
  const isDone = progress >= 100;
  const counterText = String(Math.min(100, progress)).padStart(2, '0');

  const loadingMessages = [
    'Initializing...',
    'Loading Portfolio...',
    'Preparing Content...',
    'Almost There...',
    'Welcome!',
  ];

  useEffect(() => {
    // Start from top, and prevent scroll while loading
    globalThis.scrollTo?.({ top: 0, left: 0, behavior: 'auto' });
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const progressInterval = globalThis.setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(100, prev + 1);

        // Update loading text based on progress
        if (next < 20) setLoadingText(loadingMessages[0]);
        else if (next < 40) setLoadingText(loadingMessages[1]);
        else if (next < 60) setLoadingText(loadingMessages[2]);
        else if (next < 80) setLoadingText(loadingMessages[3]);
        else setLoadingText(loadingMessages[4]);

        return next;
      });
    }, 25);

    return () => {
      globalThis.clearInterval(progressInterval);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    if (progress < 100) return;

    // Ensure final state and open portfolio from top
    globalThis.scrollTo?.({ top: 0, left: 0, behavior: 'auto' });
    const t = globalThis.setTimeout(() => onComplete?.(), 250);
    return () => globalThis.clearTimeout(t);
  }, [onComplete, progress]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isDone ? 0 : 1 }}
      exit={{ opacity: 0 }}
      transition={isDone ? { duration: 0.45, delay: 0.1 } : { duration: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900"
    >
      <div className="relative z-10 w-full max-w-sm px-4">
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.25 }}
          className="rounded-2xl border border-black/10 dark:border-white/10 bg-white/85 dark:bg-gray-900/75 backdrop-blur-xl shadow-2xl"
        >
          <div className="px-6 py-7 text-center">
            <div className="text-sm font-semibold text-gray-700 dark:text-gray-200">
              {isDone ? 'Success' : 'Loading'}
            </div>

            <motion.div
              className="mt-3"
              animate={isDone ? { scale: 1 } : { scale: [1, 1.03, 1] }}
              transition={isDone ? { duration: 0.2 } : { duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                {isDone ? 'Opening My Projects…' : loadingText}
              </div>
            </motion.div>

            <div className="mt-5">
              <div className="h-2 w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, progress)}%` }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                />
              </div>
            </div>
          </div>

          <div className="border-t border-black/10 dark:border-white/10 px-6 py-4">
            <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400">
              <span>Counter</span>
              <span className="font-bold tabular-nums">
                {counterText} / 100
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
