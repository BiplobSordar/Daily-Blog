"use client";

import { useState } from "react";
import { Mail } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return alert("Please enter your email!");
    alert(`Subscribed with ${email}!`);
    setEmail("");
  };

  return (
    <section className="bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-400 py-16 mt-16">
      <div className="container mx-auto px-4 text-center text-white">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
          Subscribe to our Newsletter
        </h2>
        <p className="mb-8 text-lg md:text-xl">
          Get the latest tech articles, tutorials, and tips straight to your inbox.
        </p>

        <form
          onSubmit={handleSubscribe}
          className="flex flex-col sm:flex-row justify-center max-w-xl mx-auto gap-4"
        >
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-white text-gray-900"
          />
          <button
            type="submit"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-white text-gray-900 rounded-xl hover:bg-gray-100 transition font-semibold"
          >
            <Mail size={20} /> Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
