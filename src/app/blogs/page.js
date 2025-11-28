"use client";
import { useSearchParams } from "next/navigation";
import { useBlog } from "../context/BlogContext.jsx";
import BlogCard from "../components/BlogCard";
import { useEffect } from "react";
import { useCategory } from "../context/CategoryContext.js";


export default function BlogListPage() {
  const searchParams = useSearchParams();
  const {
    blogs,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    loading,
    error,
  } = useBlog();

  const { categories } = useCategory()


  useEffect(() => {
    const categoryId = searchParams.get("categoryId");
    const search = searchParams.get("search");

    if (categoryId) setSelectedCategory(categoryId);
    if (search) setSearchTerm(search);
  }, [searchParams, setSelectedCategory, setSearchTerm]);




  if (loading) return null

  return (
    <div className="container mx-auto px-4 py-12">

      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-3">All Blogs</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Explore our latest articles, tutorials, and guides from the tech world.
        </p>
      </div>


      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
        <input
          type="text"
          placeholder="Search blogs..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full md:w-1/2 px-4 py-3 border border-gray-300 rounded-lg 
               bg-gray-50 text-gray-800 placeholder-gray-500
               focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400"
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full md:w-1/4 px-4 py-3 border border-gray-300 rounded-lg 
               bg-gray-50 text-gray-800
               focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option className="text-gray-800" key={cat._id} value={cat._id}>{cat.name}</option>
          ))}
        </select>
      </div>

      {error && <p className="text-center text-red-500 mb-4">{error}</p>}


      {loading ? (
        <p className="text-center text-gray-500">Loading blogs...</p>
      ) : blogs.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />

          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 mt-10">No blogs found.</p>
      )}
    </div>
  );
}
