// import React from 'react';
// import { motion } from 'framer-motion';
// import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';

// const Navbar = ({ darkMode, setDarkMode }) => {
//   const [isOpen, setIsOpen] = React.useState(false);

//   const navItems = [
//     { name: 'Home', href: '#hero' },
//     { name: 'About', href: '#about' },
//     { name: 'Skills', href: '#skills' },
//     { name: 'Projects', href: '#projects' },
//     { name: 'Experience', href: '#experience' },
//     { name: 'Contact', href: '#contact' },
//   ];

//   return (
//     <nav className="fixed w-full z-50 backdrop-blur-lg bg-white/70 dark:bg-dark-card/70 border-b border-gray-200 dark:border-gray-800">
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-16">
//           <motion.div
//             initial={{ opacity: 0, x: -20 }}
//             animate={{ opacity: 1, x: 0 }}
//             className="flex-shrink-0"
//           >
//             <a href="#hero" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
//               GK
//             </a>
//           </motion.div>

//           {/* Desktop Navigation */}
//           <div className="hidden md:block">
//             <div className="ml-10 flex items-baseline space-x-8">
//               {navItems.map((item) => (
//                 <motion.a
//                   key={item.name}
//                   href={item.href}
//                   initial={{ opacity: 0, y: -20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   whileHover={{ scale: 1.05 }}
//                   className="px-3 py-2 text-sm font-medium hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
//                 >
//                   {item.name}
//                 </motion.a>
//               ))}
//             </div>
//           </div>

//           <div className="flex items-center space-x-4">
//             {/* Theme Toggle */}
//             <motion.button
//               whileTap={{ scale: 0.95 }}
//               onClick={() => setDarkMode(!darkMode)}
//               className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
//               aria-label="Toggle theme"
//             >
//               {darkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
//             </motion.button>

//             {/* Mobile menu button */}
//             <button
//               onClick={() => setIsOpen(!isOpen)}
//               className="md:hidden p-2 rounded-lg bg-gray-100 dark:bg-gray-800"
//               aria-label="Toggle menu"
//             >
//               {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Navigation */}
//         {isOpen && (
//           <motion.div
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: 'auto' }}
//             className="md:hidden"
//           >
//             <div className="px-2 pt-2 pb-3 space-y-1">
//               {navItems.map((item) => (
//                 <a
//                   key={item.name}
//                   href={item.href}
//                   className="block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-100 dark:hover:bg-gray-800"
//                   onClick={() => setIsOpen(false)}
//                 >
//                   {item.name}
//                 </a>
//               ))}
//             </div>
//           </motion.div>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { FiSun, FiMoon, FiMenu, FiX } from "react-icons/fi";

// const Navbar = ({ darkMode, setDarkMode }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   const navItems = [
//     { name: "Home", href: "#hero" },
//     { name: "About", href: "#about" },
//     { name: "Skills", href: "#skills" },
//     { name: "Projects", href: "#projects" },
//     { name: "Experience", href: "#experience" },
//     { name: "Contact", href: "#contact" },
//   ];

//   /* navbar shadow on scroll */
//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 10);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   return (
//     <nav
//       className={`fixed top-0 w-full z-50 transition-all ${
//         scrolled
//           ? "backdrop-blur-xl shadow-md"
//           : "backdrop-blur-md"
//       } bg-white/80 dark:bg-dark-card/80 border-b border-gray-200 dark:border-gray-800`}
//     >
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex h-16 items-center justify-between">

//           {/* Brand */}
//           <a
//             href="#hero"
//             className="flex flex-col leading-tight"
//           >
//             <span className="text-lg font-bold text-gray-900 dark:text-white">
//               Guddu Kumar
//             </span>
//             <span className="text-xs text-gray-500 dark:text-dark-muted">
//               Founder • MERN Developer
//             </span>
//           </a>

//           {/* Desktop Nav */}
//           <div className="hidden md:flex items-center gap-8">
//             {navItems.map((item) => (
//               <motion.a
//                 key={item.name}
//                 href={item.href}
//                 whileHover={{ y: -2 }}
//                 className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-dark-accent transition-colors"
//               >
//                 {item.name}
//               </motion.a>
//             ))}
//           </div>

//           {/* Right actions */}
//           <div className="flex items-center gap-3">
//             {/* Theme toggle */}
//             <motion.button
//               whileTap={{ scale: 0.9 }}
//               onClick={() => setDarkMode(!darkMode)}
//               className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
//               aria-label="Toggle theme"
//             >
//               {darkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
//             </motion.button>

//             {/* Mobile menu */}
//             <button
//               onClick={() => setIsOpen(true)}
//               className="md:hidden p-2 rounded-lg bg-gray-100 dark:bg-gray-800"
//               aria-label="Open menu"
//             >
//               <FiMenu size={20} />
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       <AnimatePresence>
//         {isOpen && (
//           <motion.div
//             initial={{ opacity: 0, y: -10 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -10 }}
//             className="md:hidden absolute inset-x-0 top-16 bg-white dark:bg-dark-card border-b border-gray-200 dark:border-gray-800"
//           >
//             <div className="px-6 py-6 space-y-4">
//               <div className="flex items-center justify-between mb-4">
//                 <span className="font-semibold">Navigation</span>
//                 <button onClick={() => setIsOpen(false)}>
//                   <FiX size={22} />
//                 </button>
//               </div>

//               {navItems.map((item) => (
//                 <a
//                   key={item.name}
//                   href={item.href}
//                   onClick={() => setIsOpen(false)}
//                   className="block text-base font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-dark-accent"
//                 >
//                   {item.name}
//                 </a>
//               )}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </nav>
//   );
// };

// export default Navbar;

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiSun, FiMoon, FiMenu, FiX } from "react-icons/fi";

const Navbar = ({ darkMode, setDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  /* Shadow + blur on scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all ${
        scrolled ? "backdrop-blur-xl shadow-soft" : "backdrop-blur-lg"
      } bg-white/80 dark:bg-dark-card/80 border-b border-gray-200 dark:border-dark-border`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* ===== Brand ===== */}
          <a href="#hero" className="flex flex-col leading-tight">
            <span className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">
              Guddu Kumar
            </span>
            <span className="text-xs text-gray-500 dark:text-dark-muted">
              Founder · Skyline Technologies
            </span>
          </a>

          {/* ===== Desktop Nav ===== */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <motion.a
                key={item.name}
                href={item.href}
                whileHover={{ y: -2 }}
                className="relative text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-dark-accent transition-colors"
              >
                {item.name}
              </motion.a>
            ))}
          </div>

          {/* ===== Right Actions ===== */}
          <div className="flex items-center gap-3">
            {/* Theme toggle */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
              aria-label="Toggle theme"
            >
              {darkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
            </motion.button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(true)}
              className="md:hidden p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
              aria-label="Open menu"
            >
              <FiMenu size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* ===== Mobile Menu ===== */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="md:hidden absolute inset-x-0 top-16 bg-white dark:bg-dark-card border-b border-gray-200 dark:border-dark-border shadow-soft"
          >
            <div className="px-6 py-6 space-y-5">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-gray-900 dark:text-white">
                  Navigation
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <FiX size={22} />
                </button>
              </div>

              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-base font-medium text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-dark-accent transition-colors"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
