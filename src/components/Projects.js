import React from "react";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";

const projects = [
  {
    title: "ParkPro — Smart Parking Platform",
    summary:
      "A full-stack parking management platform designed to digitize parking operations for campuses and commercial areas.",
    highlights: [
      "Real-time slot availability & booking",
      "Admin dashboard for monitoring usage & revenue",
      "Secure authentication and role-based access",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com",
    live: "",
  },
  {
    title: "Admin Analytics Dashboard",
    summary:
      "A scalable admin dashboard focused on data visualization, user management, and operational monitoring.",
    highlights: [
      "Role-based access control (RBAC)",
      "Modular component architecture",
      "Optimized API-driven charts & reports",
    ],
    stack: ["React", "TypeScript", "PostgreSQL", "Chart.js"],
    github: "https://github.com",
    live: "",
  },
  {
    title: "Authentication & Authorization System",
    summary:
      "A reusable authentication system built to serve as a backend foundation for multiple applications.",
    highlights: [
      "JWT-based authentication flow",
      "Secure password handling & middleware",
      "Designed for integration across services",
    ],
    stack: ["Node.js", "JWT", "MongoDB", "Redis"],
    github: "https://github.com",
    live: "",
  },
  {
    title: "E-commerce Web Application",
    summary:
      "A MERN-based e-commerce platform covering the complete order lifecycle from product listing to checkout.",
    highlights: [
      "Product catalog & cart system",
      "Order management workflow",
      "Payment gateway integration (test mode)",
    ],
    stack: ["MERN Stack", "Redux", "Stripe"],
    github: "https://github.com",
    live: "",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-gray-50 dark:bg-dark-bg">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured Projects
          </h2>
          <p className="text-gray-600 dark:text-dark-muted text-lg">
            A selection of real-world projects focused on scalability, clean
            architecture, and practical problem solving.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="rounded-2xl bg-white dark:bg-dark-card
              p-6 shadow-soft hover:shadow-dark transition"
            >
              <h3 className="text-xl font-semibold mb-3">{project.title}</h3>

              <p className="text-gray-600 dark:text-dark-muted mb-4">
                {project.summary}
              </p>

              {/* Highlights */}
              <ul
                className="mb-5 space-y-1 text-sm list-disc list-inside
              text-gray-600 dark:text-dark-muted"
              >
                {project.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-medium rounded-full
                    bg-primary-500/10 text-primary-600
                    dark:bg-dark-border dark:text-dark-accent"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-4 text-sm">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-gray-600
                  dark:text-dark-muted hover:text-primary-600
                  dark:hover:text-dark-accent transition"
                >
                  <FiGithub />
                  Code
                </a>

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-gray-600
                    dark:text-dark-muted hover:text-primary-600
                    dark:hover:text-dark-accent transition"
                  >
                    <FiExternalLink />
                    Live
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
