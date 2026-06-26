import React from 'react';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <Link href="/" className="text-xl font-bold tracking-wider text-orange-500">
        🚀 MICRO-SHOP BD
      </Link>
      
      <div className="space-x-6 font-medium">
        <Link href="/" className="hover:text-orange-400 transition">Home</Link>
        {/* ◄── সরাসরি /create-product রাউট */}
        <Link href="/create-product" className="hover:text-orange-400 transition">Add Product</Link>
      </div>

      <div className="space-x-4">
        <Link href="/login" className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-md font-semibold transition">
          Login
        </Link>
      </div>
    </nav>
  );
}
