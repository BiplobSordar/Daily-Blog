"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <section className="container mx-auto px-4 py-20 text-gray-800">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        
       
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="relative w-full h-80 md:h-[400px] rounded-xl overflow-hidden shadow-lg"
        >
          <Image
            src="https://plus.unsplash.com/premium_photo-1726704048841-50f7864d3e11?q=80&w=2078&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="About Us"
            fill
            className="object-cover"
          />
        </motion.div>

   
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <h1 className="text-4xl md:text-5xl text-gray-300 font-bold mb-6">
            About MyBlog
          </h1>
          <p className="text-gray-700 text-lg md:text-xl mb-4">
            Welcome to <span className="font-semibold">MyBlog</span>, your go-to platform for insightful tech blogs, tutorials, and programming tips. Our mission is to help developers grow their skills and stay updated with the latest trends in the tech world.
          </p>
          <p className="text-gray-700 text-lg md:text-xl">
            Whether you are a beginner or a seasoned developer, our carefully curated articles and guides are designed to inspire, educate, and empower you to create amazing projects.
          </p>
        </motion.div>
      </div>

   
      <div className="grid md:grid-cols-3 gap-6 mt-16 text-gray-800">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-xl shadow-lg p-6 text-center"
        >
          <h3 className="text-xl font-bold mb-2">Our Mission</h3>
          <p className="text-gray-700">
            Deliver high-quality tech content that inspires developers worldwide.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-xl shadow-lg p-6 text-center"
        >
          <h3 className="text-xl font-bold mb-2">Our Vision</h3>
          <p className="text-gray-700">
            To become the leading source of knowledge for modern web development.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-white rounded-xl shadow-lg p-6 text-center"
        >
          <h3 className="text-xl font-bold mb-2">Our Values</h3>
          <p className="text-gray-700">
            Quality, Innovation, Learning, and Community first.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
