"use client";

import { useState } from "react";
import { IoClose } from "react-icons/io5";
import { useCategory } from "../context/CategoryContext";

export default function BlogForm({ isOpen, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    content: "",
    featuredImage: "",
    category: "",
    tags: "",
    status: "draft",
    publishedAt: "",
  });

  const { categories, loading } = useCategory()

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();


    const blogData = {
      ...formData,
      tags: formData.tags.split(",").map((tag) => tag.trim()).filter((tag) => tag),
    };

    onSubmit(blogData);
    onClose();
    setFormData({
      title: "",
      subtitle: "",
      content: "",
      featuredImage: "",
      category: "",
      tags: "",
      status: "draft",
      publishedAt: "",
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 top-10 bg-black/40 z-50 flex items-center justify-center">
      <div className="bg-gray-50 rounded-xl w-full max-w-2xl p-6 relative overflow-y-auto max-h-[90vh] shadow-lg">
        <button
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
          onClick={onClose}
        >
          <IoClose size={24} />
        </button>
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Create New Blog</h2>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="border border-gray-300 px-4 py-2 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-300"
          />
          <input
            type="text"
            placeholder="Subtitle"
            name="subtitle"
            value={formData.subtitle}
             required
            onChange={handleChange}
            className="border border-gray-300 px-4 py-2 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-300"
          />
          <textarea
            placeholder="Content"
            name="content"
            value={formData.content}
            onChange={handleChange}
            required
            rows={5}
            className="border border-gray-300 px-4 py-2 rounded-lg bg-white text-gray-900 placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-yellow-300"
          />
          <input
            type="text"
            placeholder="Featured Image URL"
            name="featuredImage"
            value={formData.featuredImage}
            onChange={handleChange}
             required
            className="border border-gray-300 px-4 py-2 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-300"
          />

          
            <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
            className="border border-gray-300 px-4 py-2 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-300"
          >
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.name}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Tags (comma separated)"
            name="tags"
            value={formData.tags}
            onChange={handleChange}
             required
            className="border border-gray-300 px-4 py-2 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-300"
          />
         

          <button
            type="submit"
            className="bg-yellow-300 hover:bg-yellow-400 text-gray-900 font-semibold px-6 py-3 rounded-lg mt-4 transition-colors"
          >
            Create Blog
          </button>
        </form>
      </div>
    </div>
  );
}
