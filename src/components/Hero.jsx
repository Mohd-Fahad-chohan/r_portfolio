import { motion } from "framer-motion";
import profile from "../assets/profile1.jpeg"
import { FaLinkedin, FaGithub } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center text-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <img
          src={profile}
          alt="profile"
          className="w-40 h-40 rounded-full mx-auto mb-8 border-4 border-cyan-400"
        />

        <h1 className="text-7xl font-bold">
          Mohd <span className="text-cyan-400">Fahad</span>
        </h1>

        <p className="text-xl mt-6 text-slate-400">
          Full Stack Developer | Shopify Developer
        </p>

        <div className="flex justify-center gap-5 mt-8">
          <FaLinkedin size={28} />
          <FaGithub size={28} />
        </div>

        <a
          href="/resume.pdf"
          className="inline-block mt-8 bg-cyan-500 px-8 py-3 rounded-lg"
        >
          Download Resume
        </a>
      </motion.div>
    </section>
  );
}