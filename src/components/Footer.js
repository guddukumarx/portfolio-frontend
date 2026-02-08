import React from "react";
import { FiHeart, FiCode, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-300 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">GK</span>
              </div>
              <span className="text-xl font-bold">Guddu Kumar</span>
            </div>
            <p className="text-gray-400 text-sm max-w-md">
              Full-Stack Developer & Founder @ Skyline Technologies
            </p>
          </div>

          <div className="flex space-x-6 mb-6 md:mb-0">
            <a
              href="https://github.com/guddukumarx/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition-colors"
              aria-label="GitHub"
            >
              <FiGithub size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/guddukumarx/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition-colors"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={20} />
            </a>
            <a
              href="mailto:guddukumar.techie@gmail.com"
              className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition-colors"
              aria-label="Email"
            >
              <FiMail size={20} />
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center md:text-left">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              &copy; {currentYear} Guddu Kumar. All rights reserved.
            </p>

            <div className="flex items-center space-x-6">
              <a
                href="#hero"
                className="text-gray-400 hover:text-white text-sm transition-colors"
              >
                Home
              </a>
              <a
                href="#about"
                className="text-gray-400 hover:text-white text-sm transition-colors"
              >
                About
              </a>
              <a
                href="#projects"
                className="text-gray-400 hover:text-white text-sm transition-colors"
              >
                Projects
              </a>
              <a
                href="#contact"
                className="text-gray-400 hover:text-white text-sm transition-colors"
              >
                Contact
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
            <p className="flex items-center mb-2 md:mb-0">
              <FiCode className="mr-2" />
              Built with React, Node.js, and MongoDB
            </p>
            <p className="flex items-center">
              <FiHeart className="mr-2 text-red-500" />
              Made with passion in Patna, India
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
