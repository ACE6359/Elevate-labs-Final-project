import React from "react";
import { motion } from "framer-motion";

export default function ReviewResult({ result }) {
  if (!result) return null;

  return (
    <motion.div
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="p-8 bg-white/10 backdrop-blur-2xl rounded-3xl shadow-glow flex flex-col gap-6 max-w-4xl mx-auto mt-10"
    >
      <h2 className="text-3xl font-bold text-center text-white mb-6 animate-gradientShift bg-gradient-to-r from-primary-grad via-secondary-grad to-accent-neon bg-clip-text text-transparent">
        Code Review Results
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Object.entries(result.metrics).map(([key, value]) => (
          <motion.div
            key={key}
            whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(79,70,229,0.6), 0 0 40px rgba(236,72,153,0.4)" }}
            className="p-6 rounded-2xl bg-white/5 text-white shadow-inner-neon flex flex-col items-center justify-center"
          >
            <span className="text-xl font-semibold">{key}</span>
            <span className="text-3xl font-bold mt-2">{value}</span>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 p-6 rounded-2xl bg-white/5 shadow-inner-neon text-white">
        <h3 className="text-xl font-semibold mb-3">Suggestions</h3>
        <ul className="list-disc list-inside space-y-2">
          {result.suggestions.map((sugg, index) => (
            <li key={index}>{sugg}</li>
          ))}
        </ul>
      </div>

      <div className="mt-8 p-4 text-center">
        <button
          onClick={() => navigator.clipboard.writeText(JSON.stringify(result, null, 2))}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-primary-grad via-secondary-grad to-accent-neon text-white font-bold hover:scale-105 hover:shadow-neon-pulse transition-all duration-300"
        >
          Copy JSON Result
        </button>
      </div>
    </motion.div>
  );
}
