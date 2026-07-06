import { motion } from "framer-motion";

const education = [
  {
    degree: "B.Tech - Computer Science",
    college: "IES College of Technology, Bhopal",
    year: "2021 - 2025",
    grade: "CGPA : 7"
  },
  {
    degree: "Higher Secondary",
    college: "LP Shahi School And College, Bihar",
    year: "2019 - 2021",
    grade: "62%"
  }
];

function Education() {
  return (
    <section
      id="education"
      className="max-w-6xl mx-auto py-24 px-6"
    >

      <h2 className="text-4xl font-bold text-center mb-14">
        Education
      </h2>

      <div className="space-y-8">

        {education.map((item, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * .2 }}
            viewport={{ once: true }}
            className="bg-slate-900 rounded-2xl p-8 border-l-4 border-blue-500 shadow-lg"
          >

            <h3 className="text-2xl font-semibold">
              {item.degree}
            </h3>

            <p className="text-slate-400 mt-2">
              {item.college}
            </p>

            <p className="text-slate-500">
              {item.year}
            </p>

            <p className="text-blue-400 mt-2">
              {item.grade}
            </p>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default Education;