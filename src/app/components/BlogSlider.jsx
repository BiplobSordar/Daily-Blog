"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { useBlog } from "../context/BlogContext";
import Link from "next/link";

export default function BlogSlider() {

  const {

    latestBlogs,

    loading,

  } = useBlog()





  if (loading) return null
  return (
    <section className="container mx-auto px-4 py-16">
  
      <h2 className="text-4xl font-extrabold mb-10 text-white bg-clip-text text-transparent">
        Latest Blogs
      </h2>

      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 2500 }}
        spaceBetween={25}
        pagination={{ clickable: true }}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="pb-12"
      >
        {latestBlogs.map((post) => (
          <SwiperSlide key={post.id}>
            <div className="group rounded-2xl border bg-white shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer">
              <div className="overflow-hidden">
                <img
                  src={post.featuredImage}
                  alt={post.title}
                  className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-5">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-black transition">
                  {post.title}
                </h3>

                <p className="text-gray-600 mt-3 line-clamp-3 leading-relaxed">
                  {post.content.slice(0, 30)}
                </p>
                <Link
                  href={`/blog/${post._id}`}
                  className="text-yellow-500 font-semibold hover:underline flex items-center gap-1"
                >
                  Read More →
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>


      <style>
        {`
          .swiper-pagination-bullet {
            background: #9ca3af; /* gray-400 */
            opacity: 0.8;
          }
          .swiper-pagination-bullet-active {
            background: #111827; /* gray-900 */
            width: 32px;
            border-radius: 8px;
          }
        `}
      </style>
    </section>
  );
}
