"use client";
import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const BlogContext = createContext();
export const useBlog = () => useContext(BlogContext);

export function BlogProvider({ children }) {
  const [allBlogs, setAllBlogs] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [latestBlogs, setLatestBlogs] = useState([]);
  const [popularBlogs, setPopularBlogs] = useState([]);
  const [featuredBlogs, setFeaturedBlogs] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;


  const fetchAllBlogs = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(`${backendUrl}/api/blogs`);
      const data = res.data;

      setAllBlogs(data);
      setBlogs(data);

      
      setLatestBlogs([...data].sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt)).slice(0, 5));
      setPopularBlogs([...data].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5));
      setFeaturedBlogs(data.filter(blog => blog.feture).slice(0, 5));

    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to fetch blogs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllBlogs();
  }, []);

 
  useEffect(() => {
    let filtered = [...allBlogs];

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        blog =>
          blog.title.toLowerCase().includes(term) ||
          (blog.subtitle && blog.subtitle.toLowerCase().includes(term)) ||
          (blog.content && blog.content.toLowerCase().includes(term))
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter(blog => blog.category?._id === selectedCategory);
    }

    setBlogs(filtered);
  }, [searchTerm, selectedCategory, allBlogs]);

  return (
    <BlogContext.Provider
      value={{
        blogs,
        allBlogs,
        latestBlogs,
        popularBlogs,
        featuredBlogs,
        searchTerm,
        setSearchTerm,
        selectedCategory,
        setSelectedCategory,
        loading,
        error,
      }}
    >
      {children}
    </BlogContext.Provider>
  );
}
