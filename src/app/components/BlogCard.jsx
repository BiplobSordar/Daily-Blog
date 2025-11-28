"use client";

import Link from "next/link";

export default function BlogCard({ blog }) {

  const excerpt =
    blog.content.length > 120 ? blog.content.slice(0, 120) + "..." : blog.content;

  const publishedDate = blog.publishedAt
    ? new Date(blog.publishedAt).toLocaleDateString()
    : "Unpublished";

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 border border-gray-200 dark:border-gray-700">
   
      {blog.featuredImage && (
        <img
          src={blog.featuredImage}
          alt={blog.title}
          className="w-full h-52 md:h-48 object-cover"
        />
      )}

 
      <div className="p-5 flex flex-col gap-3">
      
        {blog.category?.name && (
          <span className="text-xs text-yellow-500 font-semibold uppercase">
            {blog.category.name}
          </span>
        )}

     
        <h2 className="text-xl font-bold line-clamp-2 text-gray-900 dark:text-gray-100">
          {blog.title}
        </h2>
        {blog.subtitle && (
          <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-1">
            {blog.subtitle}
          </p>
        )}

    
        <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3">
          {excerpt}
        </p>

        
        <div className="flex flex-wrap gap-2 items-center mt-2 text-gray-500 dark:text-gray-400 text-xs">
          <span>By {blog.author?.name || "Unknown"}</span>
          <span>• {publishedDate}</span>
          {blog.tags?.length > 0 &&
            blog.tags.slice(0, 3).map((tag, idx) => (
              <span
                key={idx}
                className="bg-gray-200 dark:bg-gray-700 px-2 py-0.5 rounded-full"
              >
                {tag}
              </span>
            ))}
        </div>

      
        <div className="flex justify-between items-center mt-4 text-gray-500 dark:text-gray-400 text-sm">
          <div className="flex gap-4">
            <span>👍 {blog.likes || 0}</span>
            <span>👁 {blog.views || 0}</span>
          </div>
          <Link
            href={`/blog/${blog._id}`}
            className="text-yellow-500 hover:underline font-semibold"
          >
            Read More
          </Link>
        </div>
      </div>
    </div>
  );
}
