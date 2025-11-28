"use client";

import { ArrowRight, Search } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Hero({ onSearch }) {
  const [query, setQuery] = useState("");
   const router = useRouter();

 const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return; 

    router.push(`/blogs?search=${encodeURIComponent(query)}`);
  };
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
   
      <div className="absolute inset-0 bg-gradient-to-br from-pink-300 via-purple-400 to-indigo-400 -z-10" />

     
      <div className="absolute inset-0 opacity-[0.05] bg-[url('https://www.toptal.com/designers/subtlepatterns/uploads/dots.png')] -z-10"></div>

      <div className="container mx-auto px-4 text-center">
       
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight bg-gradient-to-r from-white via-yellow-200 to-white bg-clip-text text-transparent"
        >
          Discover Inspiring Stories &  
          <span className="block mt-2">Modern Tech Blogs</span>
        </motion.h1>

      
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-white max-w-2xl mx-auto mb-10"
        >
          Stay updated with trending tech articles, tutorials, and programming tips
          crafted by expert developers.
        </motion.p>

  
        <motion.form
          onSubmit={handleSearch}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="flex justify-center gap-2 max-w-xl mx-auto mb-10"
        >
          <input
            type="text"
            placeholder="Search blogs..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 px-4 py-3 rounded-l-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-300"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-yellow-300 hover:bg-yellow-400 text-gray-900 rounded-r-xl flex items-center gap-2 transition"
          >
            <Search size={20} /> Search
          </button>
        </motion.form>

 
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="flex justify-center gap-4 flex-wrap"
        >
          <Link
            href="/blogs"
            className="px-6 py-3 rounded-xl bg-white text-gray-900 hover:bg-gray-100 transition text-lg flex items-center gap-2"
          >
            Read Latest Blogs <ArrowRight size={20} />
          </Link>

          <Link
            href="/about"
            className="px-6 py-3 rounded-xl border border-white text-white hover:bg-white hover:text-gray-900 transition text-lg"
          >
            Learn More
          </Link>
        </motion.div>
      </div>

    
      <div className="absolute -top-20 -right-20 w-72 h-72 bg-pink-200 rounded-full blur-3xl opacity-50 -z-10" />
      <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-purple-300 rounded-full blur-3xl opacity-50 -z-10" />
      <div className="absolute top-1/2 -left-16 w-64 h-64 bg-yellow-200 rounded-full blur-3xl opacity-40 -z-10" />
    </section>
  );
}
