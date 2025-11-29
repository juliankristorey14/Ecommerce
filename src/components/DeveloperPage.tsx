import { motion } from 'motion/react';
import { X, Github, Linkedin, Mail, Code, Coffee, Sparkles, Award } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface DeveloperPageProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DeveloperPage({ isOpen, onClose }: DeveloperPageProps) {
  if (!isOpen) return null;

  const skills = [
    'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 
    'Next.js', 'Motion', 'E-commerce', 'UI/UX Design'
  ];

  const achievements = [
    { icon: Code, title: 'Full-Stack Developer', desc: 'Expert in modern web technologies' },
    { icon: Sparkles, title: 'UI/UX Enthusiast', desc: 'Creating beautiful user experiences' },
    { icon: Award, title: 'E-commerce Specialist', desc: 'Building scalable shopping platforms' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-white z-50 overflow-y-auto"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <motion.h1 
            initial={{ x: -20 }}
            animate={{ x: 0 }}
            className="text-gray-900 text-3xl"
          >
            About the Developer
          </motion.h1>
          <motion.button
            onClick={onClose}
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </motion.button>
        </div>

        {/* Hero Section */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-r from-gray-900 to-gray-700 text-white rounded-2xl p-8 md:p-12 mb-8"
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="w-32 h-32 bg-white bg-opacity-20 rounded-full flex items-center justify-center text-6xl backdrop-blur-sm border-4 border-white border-opacity-30"
            >
              👨‍💻
            </motion.div>
            <div className="text-center md:text-left">
              <motion.h2
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-4xl mb-2"
              >
                Julian Kristorey M. Berino III
              </motion.h2>
              <motion.p
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-gray-300 text-xl mb-4"
              >
                Full-Stack Developer & E-commerce Architect
              </motion.p>
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex flex-wrap gap-3 justify-center md:justify-start"
              >
                <a
                  href="#"
                  className="flex items-center gap-2 bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg transition-all"
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2 bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg transition-all"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2 bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg transition-all"
                >
                  <Mail className="w-4 h-4" />
                  Contact
                </a>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* About Section */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-2xl p-8 shadow-sm mb-8"
        >
          <h3 className="text-gray-900 text-2xl mb-4">About Me</h3>
          <p className="text-gray-600 leading-relaxed mb-4">
            Hi! I'm Julian Kristorey M. Berino III, a passionate full-stack developer specializing in creating 
            modern, high-performance e-commerce platforms. With expertise in React, TypeScript, and cutting-edge 
            web technologies, I build digital experiences that are both beautiful and functional.
          </p>
          <p className="text-gray-600 leading-relaxed">
            This LUXE e-commerce platform showcases my ability to create feature-rich applications with smooth 
            animations, intuitive user interfaces, and seamless shopping experiences. Every pixel is crafted with 
            attention to detail and user experience in mind.
          </p>
        </motion.div>

        {/* Achievements Grid */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="grid md:grid-cols-3 gap-6 mb-8"
        >
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8 + index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all"
            >
              <div className="w-12 h-12 bg-gray-900 text-white rounded-lg flex items-center justify-center mb-4">
                <achievement.icon className="w-6 h-6" />
              </div>
              <h4 className="text-gray-900 mb-2">{achievement.title}</h4>
              <p className="text-gray-600 text-sm">{achievement.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Skills Section */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="bg-white rounded-2xl p-8 shadow-sm mb-8"
        >
          <h3 className="text-gray-900 text-2xl mb-6">Technical Skills</h3>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1 + index * 0.05, type: 'spring' }}
                whileHover={{ scale: 1.1 }}
                className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Project Stats */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="bg-gradient-to-r from-gray-900 to-gray-700 text-white rounded-2xl p-8"
        >
          <h3 className="text-2xl mb-6 text-center">Project Highlights</h3>
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <motion.p
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.2, type: 'spring' }}
                className="text-4xl mb-2"
              >
                8+
              </motion.p>
              <p className="text-gray-300">Components</p>
            </div>
            <div>
              <motion.p
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.3, type: 'spring' }}
                className="text-4xl mb-2"
              >
                100%
              </motion.p>
              <p className="text-gray-300">Responsive</p>
            </div>
            <div>
              <motion.p
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.4, type: 'spring' }}
                className="text-4xl mb-2"
              >
                <Coffee className="w-10 h-10 inline" />
              </motion.p>
              <p className="text-gray-300">Passion</p>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="text-center mt-8 text-gray-500"
        >
          <p>Built with React, TypeScript, Tailwind CSS, and Motion</p>
          <p className="text-sm mt-2">© 2024 Julian Kristorey M. Berino III. All rights reserved.</p>
        </motion.div>
      </div>
    </motion.div>
  );
}
