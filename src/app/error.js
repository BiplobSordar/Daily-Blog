"use client";

import { useEffect } from "react";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error("Global Error:", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 bg-gray-50 text-center">

      <div className="bg-red-100 p-6 rounded-full mb-6">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-12 w-12 text-red-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z"
          />
        </svg>
      </div>

 
      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        Something went wrong!
      </h1>
      <p className="text-gray-600 mb-6">
        {error?.message || "An unexpected error occurred."}
      </p>

      
      <button
        onClick={() => reset()}
        className="px-6 py-3 bg-gray-900 text-white rounded-xl hover:bg-gray-700 transition"
      >
        Try Again
      </button>
    </div>
  );
}
