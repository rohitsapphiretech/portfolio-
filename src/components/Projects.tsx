'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import Image from 'next/image';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  github: string;
  live: string;
  category: string;
  clientLogo?: string;
  isClient?: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'DEN Networks',
    description: 'Worked on the Travel Request & Claim module for DEN Networks, one of India\'s top cable service providers. Employees can submit Per Diem, Expense, Accommodation, and Journey-based claims after client visits. Claims are calculated based on travel details, with dynamic forms, attachments, and approval submission.',
    image: '/images/124763-den.avif',
    tags: ['React.js', 'Ant Design', 'Frontend Development', 'Responsive Design', 'Client Project'],
    github: '',
    live: 'https://dennetworks.com/',
    category: 'frontend',
    clientLogo: '/images/124763-den.avif',
    isClient: true,
  },
  {
    id: 2,
    title: 'Hathway',
    description: 'Developed Contract Management project for Hathway Cable and Datacom Limited, a leading broadband and digital TV service provider. Built comprehensive contract management system with contract creation, tracking, renewal alerts, and document management features.',
    image: '/images/image.jpg',
    tags: ['React.js', 'Ant Design', 'Frontend Development', 'API Integration', 'Client Project'],
    github: '',
    live: 'https://www.hathway.com/',
    category: 'frontend',
    clientLogo: '/images/image.jpg',
    isClient: true,
  },
  {
    id: 3,
    title: 'Atomberg',
    description: 'Developed list and add pages with Approval workflows (Save as Draft, Send for Approval) including four-step approval process. State management functionality and display data in table. Multiple API Integration, Fields Validation, Create Calculation functionality, Report Download in Excel format.',
    image: '/images/download.png',
    tags: ['React.js', 'Material UI', 'API Integration', 'Excel Export'],
    github: 'https://github.com',
    live: 'https://example.com',
    category: 'frontend',
    clientLogo: '/images/download.png',
    isClient: true,
  },
  {
    id: 5,
    title: 'Softgel Healthcare',
    description: 'Developed General Ledger module with comprehensive financial data management, transaction tracking, and reporting capabilities.',
    image: '/images/softgel_healthcare_pvt_ltd_logo.webp',
    tags: ['React.js', 'Data Management', 'Reporting'],
    github: 'https://github.com',
    live: 'https://example.com',
    category: 'frontend',
    clientLogo: '/images/softgel_healthcare_pvt_ltd_logo.webp',
    isClient: true,
  },

  {
    id: 7,
    title: 'Softgel Healthcare',
    description: 'Developed Quality Rejection module for managing quality control processes, rejection tracking, and workflow management.',
    image: '/images/softgel_healthcare_pvt_ltd_logo.webp',
    tags: ['React.js', 'Quality Control', 'Workflow'],
    github: 'https://github.com',
    live: 'https://example.com',
    category: 'frontend',
    clientLogo: '/images/download.png',
    isClient: true,
  },
  {
    id: 6,
    title: 'Softgel Healthcare',
    description: 'Built Sales Order module with dynamic tables, table configuration, and form configuration. Implemented approval mapping workflow and delivered key pages including create, list, approvals, and reports.',
    image: '/images/softgel_healthcare_pvt_ltd_logo.webp',
    tags: ['React.js', 'Sales Order', 'Dynamic Tables', 'Approval Workflow', 'Reporting'],
    github: 'https://github.com',
    live: 'https://example.com',
    category: 'frontend',
    clientLogo: '/images/softgel_healthcare_pvt_ltd_logo.webp',
    isClient: true,
  },
];

export default function Projects() {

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
    <section id="projects" className="py-12 sm:py-16 md:py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 px-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            My Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6 md:mb-8"></div>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto px-4">
            A collection of projects I've worked on
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 px-4 sm:px-0"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="group bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700"
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="relative h-48 bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 overflow-hidden group-hover:from-blue-500 group-hover:via-purple-600 group-hover:to-pink-600 transition-all duration-500">
                {project.isClient && project.clientLogo ? (
                  <motion.div 
                    className="absolute inset-0 flex items-center justify-center bg-white dark:bg-gray-800 p-6 md:p-8"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Image
                      src={project.clientLogo}
                      alt={project.title}
                      width={300}
                      height={150}
                      className="object-contain max-w-full max-h-full w-auto h-auto"
                      unoptimized
                    />
                  </motion.div>
                ) : (
                  <>
                    <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                    <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 bg-white rounded-full hover:bg-gray-100 transition-colors"
                        >
                          <Github className="w-6 h-6 text-gray-800" />
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 bg-white rounded-full hover:bg-gray-100 transition-colors"
                        >
                          <ExternalLink className="w-6 h-6 text-gray-800" />
                        </a>
                      )}
                    </div>
                  </>
                )}
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                    {project.title}
                  </h3>
                  {project.isClient && (
                    <span className="px-2 py-1 text-xs font-semibold bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded">
                      Client
                    </span>
                  )}
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-semibold bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

