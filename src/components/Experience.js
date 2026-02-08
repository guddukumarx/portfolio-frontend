import React from "react";
import { motion } from "framer-motion";
import { FiBriefcase, FiCalendar, FiMapPin } from "react-icons/fi";

const experiences = [
  {
    role: "Founder & Full-Stack Developer",
    company: "Skyline Technologies",
    period: "2022 — Present",
    location: "India (Remote)",
    description:
      "Founded and lead Skyline Technologies, a startup focused on building scalable web applications and internal tools for real-world use cases.",
    highlights: [
      "Designed and developed full-stack applications using the MERN stack",
      "Built reusable backend APIs and authentication systems",
      "Handled end-to-end development — planning, architecture, and deployment",
      "Worked closely with clients and internal users to refine product requirements",
    ],
  },
  {
    role: "Full-Stack Developer (Project-Based)",
    company: "Independent & Academic Projects",
    period: "2023 — 2024",
    location: "Remote",
    description:
      "Worked on multiple web applications as part of academic projects, freelancing practice, and collaborative development.",
    highlights: [
      "Developed REST APIs and frontend interfaces using React and Node.js",
      "Implemented authentication, role-based access, and basic payment flows",
      "Collaborated with peers on GitHub using proper version control workflows",
      "Focused on clean code, modularity, and maintainability",
    ],
  },
  {
    role: "Backend Engineering Practice",
    company: "Self-Driven Learning & Labs",
    period: "2020 — 2021",
    location: "Remote",
    description:
      "Built backend-focused projects to strengthen fundamentals of server-side development and system design.",
    highlights: [
      "Created backend services using Node.js, Express, and MongoDB",
      "Worked with database schema design and query optimization",
      "Learned API security, error handling, and middleware patterns",
      "Deployed and tested applications in local and cloud environments",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-gray-50 dark:bg-dark-bg">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Experience</h2>
          <p className="text-gray-600 dark:text-dark-muted text-lg">
            Practical experience gained through startup development, real-world
            projects, and consistent hands-on engineering.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-0 md:left-1/2 h-full w-px bg-primary-600/30 transform md:-translate-x-1/2" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative mb-12 md:w-1/2 ${
                index % 2 === 0
                  ? "md:pr-10 md:text-right md:mr-auto"
                  : "md:pl-10 md:ml-auto"
              }`}
            >
              {/* Card */}
              <div className="bg-white dark:bg-dark-card p-6 rounded-2xl shadow-soft">
                {/* Dot */}
                <span
                  className={`absolute top-6 w-3 h-3 rounded-full bg-primary-600 ${
                    index % 2 === 0 ? "right-[-6px]" : "left-[-6px]"
                  }`}
                />

                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-primary-500/10 text-primary-600 dark:text-dark-accent">
                    <FiBriefcase />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{exp.role}</h3>
                    <p className="text-sm text-primary-600 dark:text-dark-accent">
                      {exp.company}
                    </p>
                  </div>
                </div>

                <div className="flex items-center text-sm text-gray-600 dark:text-dark-muted gap-4 mb-4">
                  <span className="flex items-center gap-1">
                    <FiCalendar /> {exp.period}
                  </span>
                  <span className="flex items-center gap-1">
                    <FiMapPin /> {exp.location}
                  </span>
                </div>

                <p className="text-gray-600 dark:text-dark-muted mb-4">
                  {exp.description}
                </p>

                <ul className="space-y-2 text-sm">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-primary-600 dark:text-dark-accent">
                        ▸
                      </span>
                      <span className="text-gray-600 dark:text-dark-muted">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
