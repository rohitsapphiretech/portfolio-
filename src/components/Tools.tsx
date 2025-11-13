'use client';

import { motion } from 'framer-motion';
import { Code, GitBranch, Palette, Settings } from 'lucide-react';

const tools = {
  'Development Environment': {
    icon: Code,
    color: 'from-orange-500 to-orange-600',
    items: [
      { name: 'VS Code', description: 'Primary code editor with extensions' },
      { name: 'Cursor', description: 'AI-powered code editor' },
    ],
  },
  'Code Quality & Testing': {
    icon: Settings,
    color: 'from-green-500 to-green-600',
    items: [
      { name: 'SonarLint', description: 'Code quality and security analysis' },
      { name: 'Postman', description: 'API development and testing' },
    ],
  },
  'Version Control': {
    icon: GitBranch,
    color: 'from-pink-500 to-purple-600',
    items: [
      { name: 'Git', description: 'Distributed version control system' },
      { name: 'GitHub', description: 'Code hosting and collaboration platform' },
    ],
  },
  'Design & Prototyping': {
    icon: Palette,
    color: 'from-pink-500 to-red-600',
    items: [
      { name: 'Figma', description: 'UI/UX design and prototyping' },
      { name: 'Canva', description: 'Graphic design and visual content' },
    ],
  },
};

export default function Tools() {
  return (
    <section id="tools" className="py-12 sm:py-16 md:py-20 bg-white dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-8 md:mb-12"
        >
          <p className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-800 dark:text-white mb-8 md:mb-12 text-center">
            Professional development tools and technologies that power my workflow
          </p>
        </motion.div>

        <div className="space-y-8 md:space-y-12">
          {Object.entries(tools).map(([category, data], categoryIndex) => {
            const Icon = data.icon;
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                className="mb-8 md:mb-12"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-4 md:mb-6">
                  <div className={`w-8 h-8 md:w-10 md:h-10 rounded-lg bg-gradient-to-br ${data.color} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-4 h-4 md:w-5 md:h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-1">
                      {category}
                    </h3>
                    <div className={`h-0.5 w-20 md:w-24 bg-gradient-to-r ${data.color} rounded-full`}></div>
                  </div>
                </div>

                {/* Tools List */}
                <div className="space-y-3 md:space-y-4">
                  {data.items.map((tool, index) => (
                    <motion.div
                      key={tool.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: (categoryIndex * 0.1) + (index * 0.05) }}
                      className="relative bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 md:p-5 shadow-md hover:shadow-lg transition-all duration-300 group"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <h4 className="text-base md:text-lg font-bold text-gray-800 dark:text-white mb-1">
                            {tool.name}
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {tool.description}
                          </p>
                        </div>
                        <div className={`w-2.5 h-2.5 rounded-full bg-gradient-to-br ${data.color} opacity-80 group-hover:opacity-100 transition-opacity ml-3`}></div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

