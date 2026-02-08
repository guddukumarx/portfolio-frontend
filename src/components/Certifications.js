import React from "react";
import { motion } from "framer-motion";
import { FiAward, FiBookOpen } from "react-icons/fi";

const certifications = [
  {
    title: "Full Stack Web Development",
    issuer: "Online Learning Platform",
    focus: ["React", "Node.js", "MongoDB", "REST APIs"],
  },
  {
    title: "Backend Development with Node.js",
    issuer: "Developer Community / Course",
    focus: ["Express", "JWT", "Authentication", "APIs"],
  },
  {
    title: "MongoDB for Developers",
    issuer: "MongoDB University (Learning Track)",
    focus: ["Schema Design", "Indexes", "Aggregation"],
  },
  {
    title: "System Design Fundamentals",
    issuer: "Self-Study & Guided Courses",
    focus: ["Scalability", "Caching", "Architecture"],
  },
];

const achievements = [
  "Built multiple full-stack applications as part of academic and startup projects",
  "Founder of Skyline Technologies, focusing on real-world product development",
  "Hands-on experience with MERN stack across frontend and backend",
  "Consistent contributor to personal and collaborative GitHub projects",
  "Active learner in backend engineering and system design",
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-24 bg-gray-50 dark:bg-dark-bg">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Certifications & Learning
          </h2>
          <p className="text-gray-600 dark:text-dark-muted text-lg">
            Continuous learning through structured courses, documentation, and
            hands-on implementation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Certifications */}
          <div>
            <h3 className="text-xl font-semibold mb-6">
              Learning & Certifications
            </h3>

            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white dark:bg-dark-card rounded-xl p-5 shadow-soft"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary-500/10 text-primary-600 dark:text-dark-accent">
                      <FiAward />
                    </div>

                    <div>
                      <h4 className="font-semibold">{cert.title}</h4>
                      <p className="text-sm text-gray-600 dark:text-dark-muted mb-2">
                        {cert.issuer}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {cert.focus.map((item) => (
                          <span
                            key={item}
                            className="px-2 py-1 text-xs rounded-full
                            bg-primary-500/10 text-primary-600
                            dark:bg-dark-border dark:text-dark-accent"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Achievements / Learning Highlights */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Highlights</h3>

            <div className="bg-white dark:bg-dark-card rounded-xl p-6 shadow-soft">
              <ul className="space-y-4 text-gray-600 dark:text-dark-muted">
                {achievements.map((item, index) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-3"
                  >
                    <span className="text-primary-600 dark:text-dark-accent mt-1">
                      ▸
                    </span>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-8 flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                <FiBookOpen />
                <span>
                  Focused on practical learning through building, debugging, and
                  iterating on real products.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
