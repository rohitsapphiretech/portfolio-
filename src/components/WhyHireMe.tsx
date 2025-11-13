'use client';

import { motion } from 'framer-motion';
import { Target, Smartphone, Zap, BookOpen } from 'lucide-react';

const reasons = [
  {
    icon: Target,
    title: 'Product Ownership',
    description: 'I take complete ownership of products from conception to deployment, ensuring quality and timely delivery.',
    color: 'from-blue-500 to-blue-700',
  },
  {
    icon: Smartphone,
    title: 'Responsive Design',
    description: 'Creating beautiful, responsive designs that work seamlessly across all devices and screen sizes.',
    color: 'from-purple-500 to-purple-700',
  },
  {
    icon: Zap,
    title: 'Performant Backend',
    description: 'Building scalable and high-performance backend systems that handle complex business logic efficiently.',
    color: 'from-pink-500 to-pink-700',
  },
  {
    icon: BookOpen,
    title: 'Quick Learner',
    description: 'Adaptable and eager to learn new technologies, quickly mastering tools and frameworks as needed.',
    color: 'from-green-500 to-green-700',
  },
];

export default function WhyHireMe() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="why-hire-me" className="py-12 sm:py-16 md:py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 px-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Why You Should Hire Me?
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6 md:mb-8"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                variants={itemVariants}
                className="group bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-700 p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-600"
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br ${reason.color} flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-gray-800 dark:text-white">
                  {reason.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

