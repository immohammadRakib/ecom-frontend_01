'use client';

import React, { useState, useEffect } from 'react';
// সরাসরি রিলেটিভ পাথে src থেকে ডাটা ও কার্ড কানেক্ট করা হলো
import { DUMMY_PRODUCTS, Product } from '../src/config/dummyData';
import ProductCard from '../src/components/ProductCard';

export default function Home() {
  const [products, setProducts] = useState<Product[]>(DUMMY_PRODUCTS);

  useEffect(() => {
    const savedProducts = localStorage.getItem('local_products');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      localStorage.setItem('local_products', JSON.stringify(DUMMY_PRODUCTS));
    }
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 py-10 px-4 max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl tracking-tight mb-4">
          Discover Premium <span className="text-orange-500">Handicrafts</span>
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-base sm:text-lg">
          Explore elite, authentic handcrafted treasures built by master artisans.
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}
