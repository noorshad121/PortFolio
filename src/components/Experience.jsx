import { motion } from "framer-motion";

function Experience() {
  return (
    <section
      id="experience"
      className="max-w-6xl mx-auto py-24 px-6"
    >

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: .7 }}
        viewport={{ once: true }}
      >

        <h2 className="text-4xl font-bold text-center mb-12">
          Certifications And Training
        </h2>

        <div className="bg-slate-900 rounded-3xl p-10 shadow-xl border border-slate-800">

          <h3 className="text-2xl font-semibold">
            Frontend Developer Certification
          </h3>

          <p className="text-blue-400 mt-2">
           QSpider
          </p>

          <p className="text-slate-500">
            Jan 2026 - present
          </p>

          <ul className="mt-6 space-y-3 text-slate-300 list-disc pl-5">

            <li>
              Developed responsive React applications.
            </li>

            <li>
              Integrated REST APIs.
            </li>

            <li>
              Optimized website performance.
            </li>

            <li>
              Built reusable React components.
            </li>

          </ul>

        </div>

      </motion.div>

    </section>
  );
}

export default Experience;