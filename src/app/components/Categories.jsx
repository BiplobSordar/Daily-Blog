"use client";

import { Tag } from "lucide-react";
import Link from "next/link";
import { useCategory } from "../context/CategoryContext";

export default function Categories() {

  const { categories, loading } = useCategory()

  if (loading) return null

  console.log(categories,'those category come form abackend')
  return (
    <section className="container mx-auto px-4 py-16">
    
      <h2 className="text-4xl font-extrabold mb-10 text-white bg-clip-text text-transparent">
        Browse Categories
      </h2>

 
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {loading==false &&categories?.map((cat) => (
          <Link
  href={`/blogs?categoryId=${cat._id}`}
  key={cat._id}
  className="group flex flex-col items-center text-center p-5 border bg-white rounded-xl shadow-md hover:shadow-xl transition-all cursor-pointer"
>
         
            <div className="p-4 rounded-full bg-gray-100 group-hover:bg-gray-200 transition">
              <Tag className="text-gray-700" size={28} />
            </div>

          
            <h3 className="mt-4 text-lg font-semibold text-gray-900 group-hover:text-black">
              {cat.name}
            </h3>

          
            {cat.postCount && (
              <p className="text-gray-500 text-sm mt-1">
                {cat.postCount} Posts
              </p>
            )}
          </Link>
        ))}
      </div>
    </section>
  );
}
