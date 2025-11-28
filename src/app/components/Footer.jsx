"use client";

import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 py-16">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-10">
    
        <div className="space-y-4">
          <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-100 to-gray-400 bg-clip-text text-transparent">
            MyBlog
          </h3>
          <p className="text-gray-400">
            MyBlog is your go-to platform for the latest tech articles, tutorials,
            and programming tips. Stay informed, inspired, and ahead in the tech world.
          </p>
        </div>

        <div className="space-y-4">
          <h4 className="text-xl font-semibold text-gray-100">Quick Links</h4>
          <ul className="space-y-2">
            <li>
              <Link href="/blog" className="hover:text-white transition">
                Blog
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white transition">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/signin" className="hover:text-white transition">
                Sign In
              </Link>
            </li>
          </ul>
        </div>

     
        <div className="space-y-4">
          <h4 className="text-xl font-semibold text-gray-100">Connect With Us</h4>
          <div className="flex gap-4">
            <Link href="https://facebook.com" target="_blank" className="hover:text-white">
              <Facebook size={24} />
            </Link>
            <Link href="https://twitter.com" target="_blank" className="hover:text-white">
              <Twitter size={24} />
            </Link>
            <Link href="https://instagram.com" target="_blank" className="hover:text-white">
              <Instagram size={24} />
            </Link>
            <Link href="https://linkedin.com" target="_blank" className="hover:text-white">
              <Linkedin size={24} />
            </Link>
          </div>
        </div>
      </div>

  
      <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} MyBlog. All rights reserved.
      </div>
    </footer>
  );
}
