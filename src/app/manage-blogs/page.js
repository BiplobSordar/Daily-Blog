"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import BlogForm from "../components/BlogForm";
import { IoTrash, IoEye } from "react-icons/io5";
import ProtectClient from "../components/ProtectRoute";
import axios from "axios";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Loading from "../components/loading";
import Link from "next/link";

export default function ManageBlogContent() {
  const { data: session } = useSession();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const router = useRouter();



  console.log(blogs, 'this is blog form manage blogas')
  const fetchMyBlogs = async () => {
    try {
      const token = await session?.user?.token;
      console.log(token, 'thsi is the token')
      if (token) {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/blogs/my-blogs/my`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        console.log(res.data.blogs);
        setBlogs(res.data.blogs)
      }


    } catch (error) {
      console.log(error)

    } finally {
      setLoading(false)
    }

  };

  useEffect(() => {
    fetchMyBlogs()
  }, [session]);

  const handleCreateBlog = async (newBlog) => {
    try {
      if (!session) return;
      const token = session?.user?.token;
      console.log(token, 'thsi is the token form the formmmmmmmm')
      const res = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/blogs`, newBlog, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBlogs((prev) => [...prev, res?.data?.blog]);
      toast.success('Blog Created Successfully...')
      setIsModalOpen(false);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to create blog")

    }
  };

  const handleDelete = async () => {
    if (!deleteId || !session) return;
    try {

      const token = session?.user?.token;
      if (token)
        await axios.delete(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/blogs/delete/${deleteId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
      setBlogs((prev) => prev.filter((b) => b._id !== deleteId));
      setDeleteId(null);
      toast.success('Deleted Successfully')
    } catch (err) {
      console.error(err);
      toast.err(err.response?.data?.message || "Failed to delete blog")

    }
  };

  if (loading) return <Loading/>

  return (
    <ProtectClient>
      <div className="min-h-[80vh] container mx-auto px-4 py-12 flex flex-col">

        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-100">My Blogs</h1>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-yellow-300 hover:bg-yellow-400 text-gray-900 font-semibold px-6 py-2 rounded-lg transition-colors"
          >
            Create Blog
          </button>
        </div>


        <div className="overflow-x-auto rounded-lg shadow">
          <table className="min-w-full border border-gray-200 bg-white">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-4 py-3 text-left">Title</th>
                <th className="px-4 py-3 text-left">Category</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Published At</th>
                <th className="px-4 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {blogs.length > 0 ? (
                blogs.map((blog) => (
                  <tr key={blog._id} className="border-t border-gray-200 hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-gray-800">{blog.title}</td>
                    <td className="px-4 py-3 text-gray-700">{blog.category?.name || "-"}</td>
                    <td className="px-4 py-3 text-gray-700 capitalize">{blog.status}</td>
                    <td className="px-4 py-3 text-gray-700">{blog.publishedAt ? new Date(blog.publishedAt).toLocaleDateString() : "-"}</td>
                    <td className="px-4 py-3 flex gap-3">
                      <button
                        className="text-yellow-500 hover:text-yellow-600 transition-colors"
                        onClick={() => router.push(`/blog/${blog._id}`)}
                      >
                        
                        <Link
                href={`/blog/${blog._id}`}
               
              >

                        <IoEye size={20} />
              </Link>
                      </button>
                      <button
                        className="text-red-500 hover:text-red-600 transition-colors"
                        onClick={() => setDeleteId(blog._id)}
                      >
                        <IoTrash size={20} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="text-center py-6 text-gray-500 italic">
                    No blogs available. Create your first blog!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>


        <BlogForm
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleCreateBlog}
        />


        {deleteId && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-xl w-80 shadow-lg text-center">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Confirm Delete</h2>
              <p className="text-gray-600 mb-6">Are you sure you want to delete this blog?</p>

              <div className="flex justify-center gap-4">
                <button
                  onClick={handleDelete}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg shadow-sm transition"
                >
                  Delete
                </button>

                <button
                  onClick={() => setDeleteId(null)}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg shadow-sm transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>

        )}
      </div>
    </ProtectClient>
  );
}
