import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    id: 1,
    title: "E-Commerce Website",
    image: "https://picsum.photos/600/400?random=1",
    description:
      "A responsive e-commerce platform with authentication, shopping cart, product filtering, and secure checkout.",
    technologies: ["React", "Tailwind", "Express", "MongoDB", "Express","Node","jwt"],
    github: "https://github.com/noorshad121/Ecom-FBN-Frontend-Users",
    live: "https://ecom-fbn-frontend-users.vercel.app/",
  },
  {
    id: 2,
    title: "Task Management System",
    image: "https://picsum.photos/600/400?random=2",
    description:
      "A full-stack task management system with CRUD operations, JWT authentication, and dashboard.",
    technologies: ["React", "Tailwind", "Express", "MongoDB", "Express","Node","jwt"],
    github: "https://github.com/noorshad121/Task_Management_System_Frontend",
    live: "https://task-management-system-frontend-psi.vercel.app/login",
  },
  {
    id: 3,
    title: "Food Delivery Application",
    image: "https://picsum.photos/600/400?random=3",
    description:
      "A food delivery application with user authentication, menu browsing, and order management.",
    technologies: ["React", "Tailwind", "Express", "MongoDB", "Express","Node","jwt"],
    github: "https://github.com/noorshad121/food_delivery_application",
    live: "https://example-hotel.vercel.app",
  },
];

function Projects() {
  return (
    <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
      <motion.h2
        className="text-4xl font-bold text-center mb-16"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        My Projects
      </motion.h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 hover:border-blue-500 shadow-lg transition-all duration-300"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-52 object-cover"
            />

            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-3">
                {project.title}
              </h3>

              <p className="text-slate-400 mb-5 leading-7">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="bg-blue-600/20 text-blue-400 px-3 py-1 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex justify-between">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-xl transition"
                >
                  <FaGithub />
                  GitHub
                </a>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-xl transition"
                >
                  <FaExternalLinkAlt />
                  Live
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;