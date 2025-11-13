'use client';

import { motion } from 'framer-motion';
import { 
  SiJavascript, 
  SiTypescript,
  SiReact, 
  SiNextdotjs,
  SiHtml5,
  SiCss3,
  SiBootstrap,
  SiGit,
  SiRedux
} from 'react-icons/si';

const skills = [
  { name: 'HTML', icon: SiHtml5, level: 90, color: 'from-orange-400 to-orange-600' },
  { name: 'CSS', icon: SiCss3, level: 90, color: 'from-blue-400 to-blue-600' },
  { name: 'Bootstrap', icon: SiBootstrap, level: 85, color: 'from-purple-400 to-purple-600' },
  { name: 'JavaScript', icon: SiJavascript, level: 90, color: 'from-yellow-400 to-yellow-600' },
  { name: 'TypeScript', icon: SiTypescript, level: 85, color: 'from-blue-500 to-blue-700' },
  { name: 'React.js', icon: SiReact, level: 90, color: 'from-cyan-400 to-cyan-600' },
  { name: 'Next.js', icon: SiNextdotjs, level: 85, color: 'from-gray-700 to-gray-900' },
  { name: 'React Native', icon: SiReact, level: 75, color: 'from-cyan-500 to-cyan-700' },
  { name: 'JSX', icon: SiReact, level: 85, color: 'from-cyan-500 to-cyan-700' },
  { name: 'React Bootstrap', icon: SiBootstrap, level: 80, color: 'from-purple-500 to-purple-700' },
  { name: 'Redux', icon: SiRedux, level: 75, color: 'from-purple-600 to-purple-800' },
  { name: 'Git', icon: SiGit, level: 80, color: 'from-orange-500 to-orange-700' },
];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="skills" className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 px-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Skills & Technologies
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6 md:mb-8"></div>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto px-4">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 px-2 sm:px-0"
        >
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                variants={itemVariants}
                className="group relative bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700"
                whileHover={{ y: -8, scale: 1.05, rotate: [0, -2, 2, 0] }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="flex flex-col items-center">
                  <motion.div 
                    className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br ${skill.color} flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </motion.div>
                  <h3 className="text-sm sm:text-base md:text-lg font-semibold mb-2 text-gray-800 dark:text-white text-center">
                    {skill.name}
                  </h3>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                    <motion.div
                      className={`h-full bg-gradient-to-r ${skill.color} rounded-full`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                    />
                  </div>
                  <span className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {skill.level}%
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

