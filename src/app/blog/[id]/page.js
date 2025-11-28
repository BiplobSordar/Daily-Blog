"use client";

import { useParams, useRouter } from "next/navigation";
import { IoArrowBack } from "react-icons/io5";
import { useState, useEffect } from "react";
import axios from "axios";

export default function BlogDetailsPage() {
  const { id } = useParams();
  const router = useRouter();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlog = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/blogs/${id}`);
        setBlog(res.data);
      } catch (err) {
        console.error(err);
        if (err.response?.status === 404) {
          setError("Blog not found");
        } else if (err.response?.status === 400) {
          setError("Invalid Blog ID");
        } else {
          setError("Failed to fetch blog data");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  if (loading) return <p className="text-center mt-20 text-gray-500">Loading blog...</p>;
  if (error) return <p className="text-center mt-20 text-red-500">{error}</p>;

  return (
    <div className="container mx-auto px-4 py-12 min-h-[80vh]">
    
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 mb-6 text-yellow-500 hover:text-yellow-600 transition"
      >
        <IoArrowBack size={24} /> Back
      </button>

  
      {blog.featuredImage && (
        <div className="w-full h-64 md:h-96 overflow-hidden rounded-xl mb-8 shadow-lg">
          <img
            src={blog.featuredImage}
            alt={blog.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

    
      <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-100">{blog.title}</h1>
      {blog.subtitle && (
        <h2 className="text-xl md:text-2xl text-gray-600 mb-6">{blog.subtitle}</h2>
      )}

   
      <div className="flex flex-wrap gap-4 mb-6 text-gray-500 text-sm">
        <span>Category: <strong>{blog.category?.name || "N/A"}</strong></span>
        <span>Author: <strong>{blog.author?.name || "Unknown"}</strong></span>
        <span>Published: <strong>{blog.publishedAt ? new Date(blog.publishedAt).toLocaleDateString() : "-"}</strong></span>
        <span>Status: <strong className={blog.status === "published" ? "text-green-500" : "text-gray-500"}>{blog.status}</strong></span>
        <span>Likes: <strong>{blog.likes || 0}</strong></span>
        <span>Views: <strong>{blog.views || 0}</strong></span>
      </div>

      <div className="text-gray-400 text-lg leading-relaxed space-y-6">
        {blog.content.split("\n").map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>

     
      {blog.tags?.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {blog.tags.map((tag, idx) => (
            <span
              key={idx}
              className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
