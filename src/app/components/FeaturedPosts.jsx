"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useBlog } from "../context/BlogContext";


export default function FeaturedPosts() {


   const { 
      featuredBlogs,
    
      loading,
      error, } = useBlog()
  
    if(loading) return null
  
  return (
    <section className="container mx-auto px-4 py-16">

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-extrabold mb-10 text-white"
      >
        Featured & Trending
      </motion.h2>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {featuredBlogs?.map((post) => (
          <motion.div
            key={post._id}
            whileHover={{ scale: 1.03 }}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
          >
            <div className="relative h-48 w-full">
              <img
                src={post.featuredImage}
                alt={post.title}
                className="object-cover w-full h-full"
              />
            </div>
            <div className="p-5">
              <h3 className="text-xl font-semibold mb-2 text-gray-900">{post.title}</h3>
              <p className="text-gray-600 mb-4 line-clamp-3">{post.content.slice(0,100)}</p>
              <Link
                href={`/blog/${post._id}`}
                className="text-yellow-500 font-semibold hover:underline flex items-center gap-1"
              >
                Read More →
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
