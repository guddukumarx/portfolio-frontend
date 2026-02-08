import React from "react";
import { motion } from "framer-motion";
import { FiCode, FiUsers, FiServer } from "react-icons/fi";

const About = () => {
  return (
    <section id="about" className="py-24 bg-gray-50 dark:bg-dark-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <p className="text-gray-600 dark:text-dark-muted text-lg">
            Founder-led full-stack engineer focused on building scalable,
            real-world technology solutions.
          </p>
        </motion.div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* ===== Left: Story ===== */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6">My Journey</h3>

            <p className="text-gray-600 dark:text-dark-muted mb-5 leading-relaxed">
              I’m a final-year Computer Science student and the founder of{" "}
              <span className="font-semibold text-primary-600 dark:text-dark-accent">
                Skyline Technologies
              </span>
              . My journey started with curiosity about how systems work and
              gradually evolved into designing and shipping production-ready web
              applications.
            </p>

            <p className="text-gray-600 dark:text-dark-muted mb-8 leading-relaxed">
              While I work across the full stack using the MERN ecosystem, my
              core strength lies in backend engineering — building scalable
              APIs, designing databases, and thinking in terms of long-term
              architecture rather than short-term hacks.
            </p>

            {/* Focus Areas */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-primary-500/10 text-primary-600 dark:text-dark-accent">
                  <FiCode size={22} />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Full-Stack Development</h4>
                  <p className="text-sm text-gray-600 dark:text-dark-muted">
                    From UI engineering to backend logic, database design, and
                    deployment pipelines.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-primary-500/10 text-primary-600 dark:text-dark-accent">
                  <FiUsers size={22} />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Startup Leadership</h4>
                  <p className="text-sm text-gray-600 dark:text-dark-muted">
                    Leading Skyline Technologies by balancing engineering,
                    product decisions, and execution.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-primary-500/10 text-primary-600 dark:text-dark-accent">
                  <FiServer size={22} />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Backend-First Thinking</h4>
                  <p className="text-sm text-gray-600 dark:text-dark-muted">
                    Designing robust APIs, scalable systems, and secure
                    architectures.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ===== Right: Facts + Philosophy ===== */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Quick Facts */}
            <div className="bg-white dark:bg-dark-card rounded-2xl p-6 shadow-soft">
              <h4 className="text-xl font-bold mb-5">Quick Facts</h4>

              <ul className="space-y-3 text-sm">
                <li className="flex justify-between">
                  <span className="text-gray-600 dark:text-dark-muted">
                    Education
                  </span>
                  <span className="font-semibold">BTech CSE (Final Year)</span>
                </li>

                <li className="flex justify-between">
                  <span className="text-gray-600 dark:text-dark-muted">
                    Current Role
                  </span>
                  <span className="font-semibold">
                    Founder & Full-Stack Developer
                  </span>
                </li>

                <li className="flex justify-between">
                  <span className="text-gray-600 dark:text-dark-muted">
                    Organization
                  </span>
                  <span className="font-semibold text-primary-600 dark:text-dark-accent">
                    Skyline Technologies
                  </span>
                </li>

                <li className="flex justify-between">
                  <span className="text-gray-600 dark:text-dark-muted">
                    Experience
                  </span>
                  <span className="font-semibold">3+ Years (Hands-On)</span>
                </li>

                <li className="flex justify-between">
                  <span className="text-gray-600 dark:text-dark-muted">
                    Location
                  </span>
                  <span className="font-semibold">Patna, India</span>
                </li>
              </ul>
            </div>

            {/* Philosophy */}
            <div className="rounded-2xl p-6 text-white bg-gradient-to-br from-primary-600 to-accent-500">
              <h4 className="text-xl font-bold mb-3">Engineering Philosophy</h4>
              <p className="mb-4 italic opacity-95">
                “Good software is not just written — it’s designed, tested, and
                scaled with intent.”
              </p>
              <p className="text-sm opacity-90">
                I prioritize clarity, maintainability, and long-term impact over
                shortcuts, ensuring products remain reliable as they grow.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
