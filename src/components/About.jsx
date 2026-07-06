import { motion } from "framer-motion";

function About() {
  return (
    <section
      id="about"
      className="max-w-6xl mx-auto py-24 px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: .8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl font-bold text-center mb-12">
          About Me
        </h2>

        <div className="bg-slate-900 rounded-3xl p-10 shadow-xl border border-slate-800">

          <p className="text-lg text-slate-300 leading-9">
            I'm a passionate MERN Stack Developer who enjoys building
            responsive and scalable web applications.

            I love creating clean UI, writing reusable React components,
            integrating REST APIs, and working with modern JavaScript.

            My goal is to become a Software Engineer in a Product-Based
            Company while continuously learning new technologies.
          </p>

        </div>
      </motion.div>
    </section>
  );
}

export default About;