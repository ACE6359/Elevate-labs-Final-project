import React from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="w-full px-8 py-4 flex justify-between items-center bg-bg-dark/50 backdrop-blur-md rounded-b-3xl shadow-neon-pulse"
    >
      <h1 className="text-3xl font-extrabold text-white tracking-wider animate-gradientShift bg-gradient-to-r from-primary-grad via-secondary-grad to-accent-neon bg-clip-text text-transparent">
        AI Code Reviewer
      </h1>

      <ul className="flex gap-6 text-white font-semibold">
        <li className="hover:text-accent-neon transition-colors duration-300 cursor-pointer">
          Home
        </li>
        <li className="hover:text-accent-neon transition-colors duration-300 cursor-pointer">
          Reviews
        </li>
        <li className="hover:text-accent-neon transition-colors duration-300 cursor-pointer">
          About
        </li>
      </ul>
    </motion.nav>
  );
}
