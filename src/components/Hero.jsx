import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">

      <div className="max-w-7xl grid md:grid-cols-2 gap-10 items-center">

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-blue-400 text-xl">
            Hello, I'm
          </p>

          <h1 className="text-6xl font-bold mt-2">
          Md Noorshad
          </h1>

          <h2 className="text-3xl mt-4 text-slate-300">
            MERN Stack Developer
          </h2>

          <p className="mt-6 text-slate-400 leading-8">
            Passionate React Developer creating modern,
            responsive and scalable web applications.
          </p>

          <div className="flex gap-4 mt-8">

            <a
              href="/resume.pdf"
              download
              className="bg-blue-500 px-6 py-3 rounded-xl hover:bg-blue-600 transition"
            >
              Download Resume
            </a>

            <a
              href="#projects"
              className="border border-blue-500 px-6 py-3 rounded-xl hover:bg-blue-500 transition"
            >
              View Projects
            </a>

          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <img
            src="/image.jpg"
            alt="profile"
            className="rounded-full w-80 h-80 object-cover border-4 border-blue-500 shadow-2xl"
          />
        </motion.div>

      </div>

    </section>
  );
}

export default Hero;