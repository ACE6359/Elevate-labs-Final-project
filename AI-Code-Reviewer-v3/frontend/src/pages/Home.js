import React, { useState } from "react";
import Navbar from "../components/Navbar";
import CodeUpload from "../components/CodeUpload.js";
import ReviewResult from "../components/ReviewResult.js";
import { motion } from "framer-motion";

export default function Home() {
  const [result, setResult] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-r from-primary-grad to-secondary-grad bg-gradient-200 animate-gradientShift">
      <Navbar />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="pt-20 pb-20"
      >
        <CodeUpload onResult={setResult} />

        {result && (
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="mt-12 max-w-4xl mx-auto p-8 bg-bg-dark/50 backdrop-blur-lg rounded-3xl shadow-neon-pulse"
          >
            <ReviewResult result={result} />
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
