import React, { useState } from "react";
import { uploadFile, reviewText } from "../utils/api";
import { motion } from "framer-motion";

export default function CodeUpload({ onResult }) {
  const [file, setFile] = useState(null);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file && !text) return;
    setLoading(true);
    try {
      let result;
      if (file) {
        result = await uploadFile(file);
      } else {
        result = await reviewText(text);
      }
      onResult(result);
    } catch (err) {
      console.error(err);
      alert("Analysis failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="p-10 bg-bg-dark/40 backdrop-blur-lg rounded-3xl shadow-neon-pulse flex flex-col gap-6 max-w-3xl mx-auto"
    >
      <h2 className="text-3xl font-extrabold text-white text-center mb-4 tracking-wide animate-fadeIn">
        Upload or Paste Your Code
      </h2>

      <input
        type="file"
        accept=".py,.js,.java,.txt"
        onChange={(e) => setFile(e.target.files[0])}
        className="text-white file:bg-gradient-to-r file:from-primary-grad file:to-secondary-grad file:text-white file:px-5 file:py-3 file:rounded-xl file:font-bold hover:file:scale-105 transition-transform duration-300"
      />

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Or paste your code here..."
        className="w-full p-5 rounded-2xl bg-bg-dark/50 text-white placeholder-accent-neon resize-none h-48 focus:outline-none focus:ring-2 focus:ring-accent-neon transition-shadow duration-300 shadow-neon-pulse"
      />

      <button
        onClick={handleUpload}
        disabled={loading}
        className="px-8 py-4 rounded-3xl bg-gradient-to-r from-primary-grad to-secondary-grad text-white font-extrabold hover:scale-105 hover:shadow-neon-pulse transition-all duration-300 animate-pulseGlow"
      >
        {loading ? "Analyzing..." : "Analyze Code"}
      </button>
    </motion.div>
  );
}
