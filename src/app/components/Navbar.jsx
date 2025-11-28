"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useUser } from "../context/UserContext";
import { signOut } from "next-auth/react";
import Image from "next/image";





export default function Navbar() {
  const [open, setOpen] = useState(false);

  const { user ,status} = useUser()

  // console.log(user,'thsi i sthe user')

  const handleLogout = () => {
    signOut({ callbackUrl: "/auth/login" })
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-[1000] bg-white/90 backdrop-blur-md border-b">
      <div className="container mx-auto flex items-center justify-between py-4 px-4 relative z-[1001]">

        <Link href="/" className="text-2xl font-bold text-gray-900">
          MyBlog
        </Link>


        <nav className="hidden md:flex gap-6 text-lg text-gray-700 items-center">
          <Link href="/blogs" className="hover:text-black transition">Blog</Link>
          <Link href="/manage-blogs" className="hover:text-black transition">Mabage-Blogs</Link>
          <Link href="/about" className="hover:text-black transition">About</Link>
          <Link href="/contact" className="hover:text-black transition">Contact</Link>

          {/* {!user ? (
            <Link
              href="/auth/login"
              className="bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition"
            >
              Login
            </Link>
          ) : (
            <>
              <div className="flex items-center gap-2 cursor-pointer">
                <Image
                  src={user?.image || 'https://images.unsplash.com/photo-1640960543409-dbe56ccc30e2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHVzZXJ8ZW58MHx8MHx8fDA%3D'}
                  alt="Avatar"
                  width={32}
                  height={32}
                  className="rounded-full object-cover"
                />

                <span className="font-medium">{user.name}</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
              >
                <LogOut size={16} /> Logout
              </button>
            </>
          )} */}

          {status=='loading' ? (
        // Skeleton Placeholder
        <div className="flex items-center gap-2 animate-pulse">
          <div className="w-8 h-8 rounded-full bg-gray-300"></div>
          <div className="w-16 h-4 rounded bg-gray-300"></div>
        </div>
      ) : !user ? (
        <Link
          href="/auth/login"
          className="bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition"
        >
          Login
        </Link>
      ) : (
        <>
          <div className="flex items-center gap-2 cursor-pointer">
            <Image
              src={
                user?.image ||
                "https://images.unsplash.com/photo-1640960543409-dbe56ccc30e2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHVzZXJ8ZW58MHx8MHx8fDA%3D"
              }
              alt="Avatar"
              width={32}
              height={32}
              className="rounded-full object-cover"
            />
            <span className="font-medium">{user.name}</span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            <LogOut size={16} /> Logout
          </button>
        </>
      )}
        </nav>


        {open ? <button
          className="md:hidden text-gray-900 z-[1002]"
          onClick={() => setOpen(!open)}
        >
          <X size={28} />
        </button> : <button
          className="md:hidden text-gray-900 z-[1002]"
          onClick={() => setOpen(!open)}
        >
          <Menu size={28} />
        </button>}

      </div>


      <AnimatePresence>
        {open && (
          <>

            <motion.div
              className="fixed inset-0 bg-black/40 z-[999] md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />


            <motion.div
              className="fixed top-0 right-0 h-screen w-[60%] bg-white shadow-xl z-[1000] p-6 flex flex-col justify-between"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
            >



              <nav className="flex flex-col gap-6 text-lg text-gray-700">
                <Link href="/blogs" onClick={() => setOpen(false)}>Blog</Link>
                <Link href="/manage-blogs" onClick={() => setOpen(false)}>Manage-Blogs</Link>
                <Link href="/about" onClick={() => setOpen(false)}>About</Link>
                <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>

                {!user ? (
                  <Link
                    href="/auth/login"
                    onClick={() => setOpen(false)}
                    className="bg-gray-900 text-white px-4 py-2 rounded-lg mt-4 text-center"
                  >
                    Sign in
                  </Link>
                ) : (
                  <div className="flex items-center gap-3 mt-4">
                    <img
                      src={user.avatar}
                      alt="Avatar"
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <span className="text-lg">{user.name}</span>
                  </div>
                )}
              </nav>


              {user && (
                <button
                  onClick={handleLogout}
                  className="mt-6 flex items-center gap-2 justify-center bg-red-500 text-white px-4 py-3 rounded-lg hover:bg-red-600 transition"
                >
                  <LogOut size={20} /> Logout
                </button>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
