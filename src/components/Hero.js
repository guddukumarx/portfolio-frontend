import React from "react";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from "react-icons/fi";
import { Typewriter } from "react-simple-typewriter";

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-20"
    >
      <div className="max-w-5xl mx-auto px-4 text-center">
        {/* Top Badge */}
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-block mb-6 px-4 py-2 rounded-full
          bg-primary-500/10 text-primary-600 dark:text-dark-accent
          text-sm font-semibold"
        >
          BTech CSE Final Year · Founder @ Skyline Technologies
        </motion.span>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
        >
          Guddu{" "}
          <span className="bg-gradient-to-r from-primary-600 to-accent-400 bg-clip-text text-transparent">
            Kumar
          </span>
        </motion.h1>

        {/* Typewriter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl md:text-2xl mb-8 h-12
          text-primary-600 dark:text-dark-accent font-medium"
        >
          <Typewriter
            words={[
              "Full-Stack Developer (MERN)",
              "Founder & Product Builder",
              "Backend-Focused Engineer",
              "Building Real-World Tech Solutions",
            ]}
            loop
            cursor
            cursorStyle="_"
            typeSpeed={60}
            deleteSpeed={40}
            delaySpeed={1400}
          />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-2xl mx-auto text-lg
          text-gray-600 dark:text-dark-muted mb-12"
        >
          I build scalable, real-world web applications with a strong backend
          foundation. As the founder of{" "}
          <span className="font-semibold text-primary-600 dark:text-dark-accent">
            Skyline Technologies
          </span>
          , I focus on turning ideas into reliable products.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <a
            href="#projects"
            className="px-8 py-3 rounded-lg font-semibold text-white
            bg-primary-600 hover:bg-primary-700 transition"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="px-8 py-3 rounded-lg font-semibold
            border border-primary-600 text-primary-600
            hover:bg-primary-50 dark:hover:bg-dark-card transition"
          >
            Get in Touch
          </a>
        </motion.div>

        {/* Social Links */}
        <div className="flex justify-center gap-6 mb-16">
          <a
            href="https://github.com/guddukumarx"
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-full bg-gray-100 dark:bg-gray-800
            hover:text-primary-600 dark:hover:text-dark-accent transition"
          >
            <FiGithub size={22} />
          </a>
          <a
            href="https://www.linkedin.com/in/guddukumarx/"
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-full bg-gray-100 dark:bg-gray-800
            hover:text-primary-600 dark:hover:text-dark-accent transition"
          >
            <FiLinkedin size={22} />
          </a>
          <a
            href="#contact"
            className="p-3 rounded-full bg-gray-100 dark:bg-gray-800
            hover:text-primary-600 dark:hover:text-dark-accent transition"
          >
            <FiMail size={22} />
          </a>
        </div>

        {/* Scroll Down */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce text-gray-400">
          <FiArrowDown size={22} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
