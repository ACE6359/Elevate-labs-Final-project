import React from "react";
import ReviewResult from "../components/ReviewResult";

function Reviews() {
  return (
    <div className="flex flex-col items-center justify-start py-20 px-4">
      <h2 className="text-4xl font-extrabold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 animate-pulse">
        Your Code Review
      </h2>
      <ReviewResult />
    </div>
  );
}

export default Reviews;
