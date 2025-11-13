'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="py-4 sm:py-5 bg-gray-900 dark:bg-black border-t border-gray-800 dark:border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-xs sm:text-sm text-gray-400 dark:text-gray-500">
            © 2025 <span className="font-semibold text-gray-300 dark:text-gray-400">Rohit Kumawat</span> - Software Engineer
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

