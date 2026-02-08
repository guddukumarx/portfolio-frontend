// import React from "react";
// import { motion } from "framer-motion";

// // FontAwesome Icons
// import { FaReact, FaNodeJs, FaDatabase, FaAws } from "react-icons/fa";

// // Simple Icons
// import {
//   SiMongodb,
//   SiExpress,
//   SiTailwindcss,
//   SiRedux,
//   SiPostgresql,
//   SiDocker,
//   SiGit,
//   SiJavascript,
//   SiTypescript,
//   SiGraphql,
//   SiRedis,
//   SiJest,
// } from "react-icons/si";

// const Skills = () => {
//   const skillCategories = [
//     {
//       title: "Frontend",
//       skills: [
//         { name: "React.js", icon: <FaReact />, level: 95 },
//         { name: "JavaScript", icon: <SiJavascript />, level: 90 },
//         { name: "TypeScript", icon: <SiTypescript />, level: 85 },
//         { name: "Tailwind CSS", icon: <SiTailwindcss />, level: 92 },
//         { name: "Redux", icon: <SiRedux />, level: 88 },
//       ],
//     },
//     {
//       title: "Backend",
//       skills: [
//         { name: "Node.js", icon: <FaNodeJs />, level: 92 },
//         { name: "Express.js", icon: <SiExpress />, level: 90 },
//         { name: "GraphQL", icon: <SiGraphql />, level: 80 },
//         { name: "REST APIs", icon: <FaNodeJs />, level: 94 },
//         { name: "Microservices", icon: <SiDocker />, level: 85 },
//       ],
//     },
//     {
//       title: "Database & Cloud",
//       skills: [
//         { name: "MongoDB", icon: <SiMongodb />, level: 90 },
//         { name: "PostgreSQL", icon: <SiPostgresql />, level: 85 },
//         { name: "Redis", icon: <SiRedis />, level: 80 },
//         { name: "AWS", icon: <FaAws />, level: 82 },
//         { name: "Docker", icon: <SiDocker />, level: 85 },
//       ],
//     },
//     {
//       title: "Tools & Testing",
//       skills: [
//         { name: "Git", icon: <SiGit />, level: 92 },
//         { name: "Docker", icon: <SiDocker />, level: 84 },
//         { name: "Jest", icon: <SiJest />, level: 88 },
//         { name: "CI/CD", icon: <FaAws />, level: 82 },
//         { name: "Linux", icon: <FaDatabase />, level: 86 },
//       ],
//     },
//   ];

//   return (
//     <section id="skills" className="py-20">
//       <div className="container mx-auto px-4">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="text-center mb-16"
//         >
//           <h2 className="text-3xl md:text-4xl font-bold mb-4">
//             Technical Skills
//           </h2>
//           <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
//             Expertise across the full development stack with focus on scalable,
//             high-performance applications
//           </p>
//         </motion.div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//           {skillCategories.map((category, index) => (
//             <motion.div
//               key={category.title}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: index * 0.1 }}
//               className="bg-white dark:bg-dark-card rounded-xl p-6 shadow-lg"
//             >
//               <h3 className="text-xl font-semibold mb-6 text-blue-600 dark:text-cyan-400">
//                 {category.title}
//               </h3>

//               <div className="space-y-6">
//                 {category.skills.map((skill) => (
//                   <div key={skill.name}>
//                     <div className="flex justify-between mb-2">
//                       <div className="flex items-center gap-3">
//                         <span className="text-2xl text-blue-600 dark:text-cyan-400">
//                           {skill.icon}
//                         </span>
//                         <span>{skill.name}</span>
//                       </div>
//                       <span className="font-semibold">{skill.level}%</span>
//                     </div>

//                     <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
//                       <motion.div
//                         initial={{ width: 0 }}
//                         whileInView={{ width: `${skill.level}%` }}
//                         viewport={{ once: true }}
//                         transition={{ duration: 1 }}
//                         className="h-full bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full"
//                       />
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Skills;

import React from "react";
import { motion } from "framer-motion";

import { FaReact, FaNodeJs, FaAws } from "react-icons/fa";
import {
  SiMongodb,
  SiExpress,
  SiTailwindcss,
  SiRedux,
  SiPostgresql,
  SiDocker,
  SiGit,
  SiJavascript,
  SiTypescript,
  SiGraphql,
  SiRedis,
} from "react-icons/si";

const skillsData = [
  {
    title: "Frontend Engineering",
    skills: [
      { name: "React.js", icon: <FaReact />, strength: 5 },
      { name: "JavaScript (ES6+)", icon: <SiJavascript />, strength: 5 },
      { name: "TypeScript", icon: <SiTypescript />, strength: 4 },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, strength: 5 },
      { name: "Redux / State Management", icon: <SiRedux />, strength: 4 },
    ],
  },
  {
    title: "Backend Engineering",
    skills: [
      { name: "Node.js", icon: <FaNodeJs />, strength: 5 },
      { name: "Express.js", icon: <SiExpress />, strength: 5 },
      { name: "REST API Design", icon: <FaNodeJs />, strength: 5 },
      { name: "GraphQL (Basic)", icon: <SiGraphql />, strength: 3 },
      { name: "Microservices Concepts", icon: <SiDocker />, strength: 4 },
    ],
  },
  {
    title: "Databases & Cloud",
    skills: [
      { name: "MongoDB", icon: <SiMongodb />, strength: 5 },
      { name: "PostgreSQL", icon: <SiPostgresql />, strength: 4 },
      { name: "Redis (Caching)", icon: <SiRedis />, strength: 3 },
      { name: "AWS (EC2, S3 – basics)", icon: <FaAws />, strength: 3 },
      { name: "Docker", icon: <SiDocker />, strength: 4 },
    ],
  },
  {
    title: "Tools & Workflow",
    skills: [
      { name: "Git & GitHub", icon: <SiGit />, strength: 5 },
      { name: "CI/CD Basics", icon: <FaAws />, strength: 3 },
      { name: "Linux Environment", icon: <SiDocker />, strength: 4 },
      { name: "API Testing & Debugging", icon: <FaNodeJs />, strength: 4 },
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-white dark:bg-dark-bg">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Technical Skills
          </h2>
          <p className="text-gray-600 dark:text-dark-muted text-lg">
            A practical skill set built through real-world projects, startup
            development, and hands-on problem solving.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillsData.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="rounded-2xl bg-gray-50 dark:bg-dark-card
              p-6 shadow-soft hover:shadow-dark transition"
            >
              <h3
                className="text-lg font-semibold mb-6
              text-primary-600 dark:text-dark-accent"
              >
                {category.title}
              </h3>

              <div className="space-y-5">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xl text-primary-600 dark:text-dark-accent">
                        {skill.icon}
                      </span>
                      <span className="text-sm font-medium">{skill.name}</span>
                    </div>

                    {/* Strength bar (no % overclaim) */}
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <span
                          key={i}
                          className={`h-1.5 flex-1 rounded-full ${
                            i <= skill.strength
                              ? "bg-primary-600 dark:bg-dark-accent"
                              : "bg-gray-300 dark:bg-gray-700"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
