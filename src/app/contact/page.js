"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData); 
    alert("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="container mx-auto px-4 py-20 text-gray-800">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-8 md:p-12">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl font-bold mb-6 text-center"
        >
          Contact Us
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-gray-700 text-lg text-center mb-8"
        >
          Have a question, suggestion, or feedback? Send us a message below and we’ll get back to you!
        </motion.p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-gray-800">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="border px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-300 text-gray-800"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="border px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-300 text-gray-800"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            rows={5}
            required
            className="border px-4 py-3 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-yellow-300 text-gray-800"
          />

          <button
            type="submit"
            className="bg-yellow-300 hover:bg-yellow-400 text-gray-900 font-semibold px-6 py-3 rounded-lg mt-4 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
