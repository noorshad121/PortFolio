import { motion } from "framer-motion";

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Redux",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "MongoDB",
  "MySQL",
  "Git",
  "GitHub"
];

function Skills() {
  return (
    <section
      id="skills"
      className="max-w-6xl mx-auto py-24 px-6"
    >

      <h2 className="text-4xl font-bold text-center mb-14">
        Skills
      </h2>

      <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6">

        {skills.map((skill, index) => (

          <motion.div
            key={skill}
            initial={{ opacity: 0, scale: .8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{
              delay: index * .08
            }}
            viewport={{ once: true }}
            whileHover={{
              scale: 1.08,
              rotate: 2
            }}
            className="bg-slate-900 rounded-2xl p-8 text-center shadow-lg border border-slate-800 hover:border-blue-500 cursor-pointer"
          >

            <h3 className="text-xl font-semibold">
              {skill}
            </h3>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default Skills;