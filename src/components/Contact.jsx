import { useRef } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        form.current,
        "YOUR_PUBLIC_KEY"
      )
      .then(() => {
        alert("Message sent successfully!");
        form.current.reset();
      })
      .catch(() => {
        alert("Failed to send message.");
      });
  };

  return (
    <section
      id="contact"
      className="max-w-7xl mx-auto py-24 px-6"
    >
      <motion.h2
        className="text-4xl font-bold text-center mb-16"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        Contact Me
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-12">

        {/* Left Side */}

        <div>

          <h3 className="text-2xl font-semibold mb-5">
            Let's Work Together
          </h3>

          <p className="text-slate-400 leading-8">
            I'm always interested in new opportunities,
            freelance work, and exciting projects.
          </p>

          <div className="mt-8 space-y-4">

            <div className="flex items-center gap-3">
              <FaEnvelope className="text-blue-500" />
              studentnoorshad@gmail.com
            </div>

            <div className="flex items-center gap-3">
              <FaPhone className="text-blue-500" />
              +91 9835711474
            </div>

          </div>

          <div className="flex gap-5 mt-8 text-3xl">

            <a href="https://github.com/noorshad121/">
              <FaGithub className="hover:text-blue-400 transition" />
            </a>

            <a href="https://www.linkedin.com/in/md-noorshad-0b6434266/">
              <FaLinkedin className="hover:text-blue-400 transition" />
            </a>

            <a href="mailto:studentnoorshad@gmail.com">
              <FaEnvelope className="hover:text-blue-400 transition" />
            </a>

          </div>

        </div>

        {/* Right Side */}

        <form
          ref={form}
          onSubmit={sendEmail}
          className="space-y-5"
        >

          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            required
            className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700 outline-none"
          />

          <input
            type="email"
            name="user_email"
            placeholder="Email"
            required
            className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700 outline-none"
          />

          <textarea
            rows="6"
            name="message"
            placeholder="Message"
            required
            className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700 outline-none"
          />

          <button
            className="bg-blue-500 px-8 py-3 rounded-xl hover:bg-blue-600 transition"
          >
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;