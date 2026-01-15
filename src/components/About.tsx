'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Award, Code, Briefcase } from 'lucide-react';

export default function About() {
  const education = [
    {
      year: '2021 - 2024',
      degree: "Bachelor's of Computer Application",
      institution: 'Pandit Deendayal Upadhyaya Shekhawati University Sikar Rajasthan',
      percentage: '85%',
      icon: GraduationCap,
    },
    {
      year: '2019 - 2020',
      degree: 'Intermediate',
      institution: 'SWAMI NITYANAND SR. SEC. SCHOOL',
      percentage: '75% - Board of Secondary Education Rajasthan',
      icon: Award,
    },
  ];

  const training = [
    {
      year: '2024',
      role: 'React.js Training',
      company: 'Ducat Institute, Gurgaon, Haryana',
      description: 'Completed 6 months of training in React.js Frontend Development, learned core concepts of modern frontend development including components, state management, routing, and integration with REST APIs.',
      icon: Code,
    },
  ];

  const experience = [
    {
      year: '2024 - Present',
      role: 'React.js & Frontend Developer',
      company: 'Sapphire Technocrats Pvt.Ltd',
      description: 'Working as a React.js Frontend Developer, responsible for developing responsive web interfaces, optimizing UI performance, and collaborating with backend teams for seamless integration.',
      icon: Briefcase,
    },
  ];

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="about" className="py-10 sm:py-12 md:py-16 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 md:mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 px-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            About Excellence
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6 md:mb-8"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-8 md:mb-12 px-4 sm:px-0">
          {/* Bio Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-xl sm:text-2xl font-bold mb-3 text-gray-800 dark:text-white">
              Who I Am
            </h3>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mb-3 leading-relaxed">
              I am a software engineer with 1.5 years of hands-on experience, specializing in React.js. I focus on building dynamic, responsive, and user-centric web applications. With a strong foundation in front-end development and modern JavaScript frameworks, I strive to deliver clean, efficient, and scalable code that enhances user experience and performance.
            </p>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
              My expertise includes working with React.js, Next.js, TypeScript, and various UI libraries to create seamless digital experiences. I am passionate about writing maintainable code, following best practices, and continuously learning new technologies to stay ahead in the ever-evolving world of web development.
            </p>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <h3 className="text-xl sm:text-2xl font-bold mb-4 text-gray-800 dark:text-white">
              Quick Stats
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                className="bg-gradient-to-br from-blue-500 to-blue-600 p-5 rounded-xl shadow-lg text-white"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-3xl font-bold mb-1">5+</div>
                <div className="text-sm opacity-90">Projects Completed</div>
              </motion.div>
              <motion.div
                className="bg-gradient-to-br from-purple-500 to-purple-600 p-5 rounded-xl shadow-lg text-white"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-3xl font-bold mb-1">1.5+</div>
                <div className="text-sm opacity-90">Years Experience</div>
              </motion.div>
              <motion.div
                className="bg-gradient-to-br from-pink-500 to-pink-600 p-5 rounded-xl shadow-lg text-white"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-3xl font-bold mb-1">10+</div>
                <div className="text-sm opacity-90">Technologies</div>
              </motion.div>
              <motion.div
                className="bg-gradient-to-br from-green-500 to-green-600 p-5 rounded-xl shadow-lg text-white"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-3xl font-bold mb-1">100%</div>
                <div className="text-sm opacity-90">Client Satisfaction</div>
              </motion.div>
            </div>
            <motion.div
              className="bg-gradient-to-br from-orange-500 to-orange-600 p-5 rounded-xl shadow-lg text-white"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-3xl font-bold mb-1">100%</div>
              <div className="text-sm opacity-90">Dedication</div>
            </motion.div>
          </motion.div>
        </div>

        {/* Education & Experience Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h3 className="text-2xl sm:text-3xl font-bold mb-8 md:mb-12 text-center text-gray-800 dark:text-white px-4">
            Education & Experience
          </h3>

          <div className="relative">
            {/* Animated Timeline Line */}
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-600 via-purple-600 to-green-600 transform md:-translate-x-1/2 rounded-full"
            ></motion.div>

            {/* Combine all items */}
            <div className="space-y-10 md:space-y-12">
              {/* Education Items */}
              {education.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={`edu-${index}`}
                    variants={itemVariants}
                    className={`relative flex items-center pl-16 md:pl-0 ${
                      index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    <div className={`flex-1 ${index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
                      <motion.div
                        className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border-l-4 border-blue-500 dark:border-blue-400"
                        whileHover={{ scale: 1.02, y: -5, rotate: [0, -1, 1, 0] }}
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <div className="bg-blue-500 p-2 rounded-lg">
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <span className="text-sm font-bold text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30 px-3 py-1 rounded-full">
                            {item.year}
                          </span>
                        </div>
                        <h4 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">
                          {item.degree}
                        </h4>
                        <p className="text-gray-600 dark:text-gray-300 mb-2">{item.institution}</p>
                        <p className="text-sm font-bold text-blue-600 dark:text-blue-400">{item.percentage}</p>
                      </motion.div>
                    </div>
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.5 }}
                      className="absolute left-8 md:left-1/2 w-5 h-5 bg-blue-600 rounded-full transform md:-translate-x-1/2 border-4 border-white dark:border-gray-900 shadow-lg"
                    ></motion.div>
                    <div className="flex-1 hidden md:block"></div>
                  </motion.div>
                );
              })}

              {/* Training Item */}
              {training.map((item, index) => {
                const Icon = item.icon;
                const eduLength = education.length;
                return (
                  <motion.div
                    key={`train-${index}`}
                    variants={itemVariants}
                    className={`relative flex items-center pl-16 md:pl-0 ${
                      (index + eduLength) % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    <div className={`flex-1 ${(index + eduLength) % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
                      <motion.div
                        className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border-l-4 border-purple-500 dark:border-purple-400"
                        whileHover={{ scale: 1.02, y: -5, rotate: [0, -1, 1, 0] }}
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <div className="bg-purple-500 p-2 rounded-lg">
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <span className="text-sm font-bold text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/30 px-3 py-1 rounded-full">
                            {item.year}
                          </span>
                        </div>
                        <h4 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">
                          {item.role}
                        </h4>
                        <p className="text-gray-600 dark:text-gray-300 mb-3">{item.company}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{item.description}</p>
                      </motion.div>
                    </div>
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.5 }}
                      className="absolute left-8 md:left-1/2 w-5 h-5 bg-purple-600 rounded-full transform md:-translate-x-1/2 border-4 border-white dark:border-gray-900 shadow-lg"
                    ></motion.div>
                    <div className="flex-1 hidden md:block"></div>
                  </motion.div>
                );
              })}

              {/* Experience Item */}
              {experience.map((item, index) => {
                const Icon = item.icon;
                const totalLength = education.length + training.length;
                return (
                  <motion.div
                    key={`exp-${index}`}
                    variants={itemVariants}
                    className={`relative flex items-center pl-16 md:pl-0 ${
                      (index + totalLength) % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    <div className={`flex-1 ${(index + totalLength) % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
                      <motion.div
                        className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border-l-4 border-green-500 dark:border-green-400 relative overflow-hidden"
                        whileHover={{ scale: 1.02, y: -5, rotate: [0, -1, 1, 0] }}
                      >
                        <div className="absolute top-0 right-0 w-20 h-20 bg-green-200 dark:bg-green-900/20 rounded-full -mr-10 -mt-10 blur-xl"></div>
                        <div className="relative">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="bg-green-500 p-2 rounded-lg">
                              <Icon className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-sm font-bold text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 px-3 py-1 rounded-full">
                              {item.year}
                            </span>
                          </div>
                          <h4 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">
                            {item.role}
                          </h4>
                          <p className="text-gray-600 dark:text-gray-300 mb-3 font-semibold">{item.company}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{item.description}</p>
                        </div>
                      </motion.div>
                    </div>
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.5 }}
                      className="absolute left-8 md:left-1/2 w-5 h-5 bg-green-600 rounded-full transform md:-translate-x-1/2 border-4 border-white dark:border-gray-900 shadow-lg"
                    ></motion.div>
                    <div className="flex-1 hidden md:block"></div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

