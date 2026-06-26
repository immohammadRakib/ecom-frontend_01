import React from 'react';
import { Product } from '../config/dummyData';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition duration-300 flex flex-col justify-between">
      {/* Product Image */}
      <div className="h-48 w-full bg-slate-100 relative">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover"
        />
        <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-bold px-2.5 py-1 rounded-full uppercase">
          {product.categorySlug}
        </span>
      </div>

      {/* Product Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-800 line-clamp-1 mb-2">
            {product.name}
          </h3>
          <p className="text-slate-600 text-sm line-clamp-2 mb-4">
            {product.description}
          </p>
        </div>

        <div>
          <div className="flex justify-between items-center mb-4">
            <span className="text-xl font-extrabold text-slate-900">
              ৳ {product.price.toLocaleString()}
            </span>
            <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded font-medium">
              Stock: {product.stock} pcs
            </span>
          </div>

          {/* Buy Button */}
          <button className="w-full bg-slate-900 hover:bg-orange-600 text-white font-semibold py-2.5 rounded-lg transition duration-200 shadow-sm">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
