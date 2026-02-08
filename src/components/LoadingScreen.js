// import React from 'react';
// import { motion } from 'framer-motion';

// const LoadingScreen = () => {
//   return (
//     <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center">
//       <div className="relative">
//         {/* Animated gradient ring */}
//         <div className="w-24 h-24 border-4 border-transparent rounded-full border-t-blue-600 border-r-cyan-500 animate-spin"></div>
        
//         {/* Logo */}
//         <div className="absolute inset-0 flex items-center justify-center">
//           <motion.div
//             initial={{ scale: 0 }}
//             animate={{ scale: 1 }}
//             transition={{ duration: 0.5 }}
//             className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center"
//           >
//             <span className="text-white text-2xl font-bold">GK</span>
//           </motion.div>
//         </div>
//       </div>
      
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 0.5 }}
//         className="mt-8 text-center"
//       >
//         <h3 className="text-xl font-semibold text-white mb-2">Guddu Kumar</h3>
//         <p className="text-gray-400">Full-Stack Developer & Startup Founder</p>
        
//         <div className="mt-6 flex space-x-2 justify-center">
//           {[0, 1, 2].map((i) => (
//             <motion.div
//               key={i}
//               className="w-2 h-2 bg-blue-600 rounded-full"
//               animate={{
//                 y: [0, -10, 0]
//               }}
//               transition={{
//                 duration: 1,
//                 repeat: Infinity,
//                 delay: i * 0.2
//               }}
//             />
//           ))}
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// export default LoadingScreen;



import React from "react";
import { motion } from "framer-motion";

const LoadingScreen = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center
    bg-dark-bg text-white">

      {/* Spinner + Logo */}
      <div className="relative mb-10">
        {/* Rotating ring */}
        <div className="w-24 h-24 rounded-full
        border-4 border-transparent
        border-t-primary-600 border-r-accent-500
        animate-spin" />

        {/* Logo */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-16 h-16 rounded-xl
            bg-gradient-to-br from-primary-600 to-accent-500
            flex items-center justify-center font-bold text-2xl"
          >
            GK
          </motion.div>
        </div>
      </div>

      {/* Text */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center"
      >
        <h3 className="text-xl font-semibold mb-1">
          Guddu Kumar
        </h3>
        <p className="text-sm text-dark-muted">
          Founder · Skyline Technologies
        </p>

        {/* Dots */}
        <div className="mt-6 flex gap-2 justify-center">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="w-2 h-2 rounded-full bg-primary-600"
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 0.9,
                repeat: Infinity,
                delay: i * 0.15,
              }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default LoadingScreen;
