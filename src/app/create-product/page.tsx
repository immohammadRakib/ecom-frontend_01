'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation'; // হোমপেজে ফেরত পাঠানোর জন্য

export default function CreateProductPage() {
  const router = useRouter();
  
  // ফর্মের ইনপুট স্টেট
  const [formData, setFormData] = useState({
    name: '',
    categorySlug: 'handicrafts', // ডিফল্ট সিলেক্টেড থাকবে
    description: '',
    price: '',
    stock: '',
  });

  // ইনপুট চেঞ্জ হ্যান্ডলার
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ফর্ম সাবমিট লজিক (লোকাল স্টোরেজে সেভ করবে)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // ভ্যালিডেশন চেক
    if (!formData.name || !formData.price || !formData.stock) {
      alert('Please fill out all required fields!');
      return;
    }

    // ১. আগের সেভ করা প্রোডাক্ট লিস্ট লোকাল স্টোরেজ থেকে আনা
    const existingProductsRaw = localStorage.getItem('local_products');
    const currentProducts = existingProductsRaw ? JSON.parse(existingProductsRaw) : [];

    // ২. নতুন প্রোডাক্টের অবজেক্ট তৈরি
    const newProduct = {
      id: `prod-${Date.now()}`, // ইউনিক আইডি জেনারেট
      name: formData.name,
      categorySlug: formData.categorySlug,
      description: formData.description || 'Premium genuine product.',
      price: Number(formData.price),
      stock: Number(formData.stock),
      image: "https://unsplash.com" // ডামি ইমেজ
    };

    // ৩. লিস্টে নতুন প্রোডাক্ট পুশ করে লোকাল স্টোরেজে আবার সেভ করা
    const updatedProducts = [newProduct, ...currentProducts];
    localStorage.setItem('local_products', JSON.stringify(updatedProducts));

    alert('🎉 Product Published Successfully!');
    
    // ৪. প্রোডাক্ট অ্যাড করে অটোমেটিক হোমপেজে পাঠিয়ে দেওয়া
    router.push('/');
  };

  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4 flex justify-center items-center">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm max-w-lg w-full p-8">
        
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            🚀 Add New <span className="text-orange-500">Product</span>
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Fill in the details below to list a product in your catalog.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* 1. Product Name */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Product Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Handcrafted Wooden Bowl"
              className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:border-orange-500 text-slate-800 text-sm transition"
            />
          </div>

          {/* 2. Category Selection */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Category *
            </label>
            <select
              name="categorySlug"
              value={formData.categorySlug}
              onChange={handleChange}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:border-orange-500 text-slate-800 text-sm bg-white transition"
            >
              <option value="handicrafts">Handicrafts</option>
              <option value="electronics">Electronics & Gadgets</option>
              <option value="fashion">Fashion & Apparel</option>
            </select>
          </div>

          {/* 3. Price & Stock Row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Price (৳) *
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="1500"
                min="1"
                className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:border-orange-500 text-slate-800 text-sm transition"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Stock Quantity *
              </label>
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                placeholder="20"
                min="1"
                className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:border-orange-500 text-slate-800 text-sm transition"
              />
            </div>
          </div>

          {/* 4. Product Description */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the unique features of this premium product..."
              rows={4}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:border-orange-500 text-slate-800 text-sm resize-none transition"
            />
          </div>

          {/* 5. Submit Button */}
          <button
            type="submit"
            className="w-full bg-slate-900 hover:bg-orange-600 text-white font-bold py-3 rounded-lg transition duration-200 shadow-sm mt-2"
          >
            Publish Product
          </button>
        </form>
      </div>
    </main>
  );
}
