'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'BUYER', // Default Role
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      alert('Please fill out all fields!');
      return;
    }
    alert(`🎉 Account Prepared Dynamically!\nRole: ${formData.role}\nEmail: ${formData.email}`);
    router.push('/login'); // সাইনআপ শেষে লগইনে রিডাইরেক্ট
  };

  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4 flex justify-center items-center">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm max-w-md w-full p-8">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-extrabold text-slate-900">✨ Create <span className="text-orange-500">Account</span></h1>
          <p className="text-slate-500 text-sm mt-1">Join our high-speed modular marketplace.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Full Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Siam Ahmed" className="w-full px-4 py-2 border rounded-lg text-sm text-slate-800" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Email Address</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="siam@gmail.com" className="w-full px-4 py-2 border rounded-lg text-sm text-slate-800" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Password</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="••••••••" className="w-full px-4 py-2 border rounded-lg text-sm text-slate-800" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Register As</label>
            <select name="role" value={formData.role} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg text-sm bg-white text-slate-800">
              <option value="BUYER">Buyer (Customer)</option>
              <option value="SELLER">Seller (Merchant)</option>
            </select>
          </div>
          <button type="submit" className="w-full bg-slate-900 hover:bg-orange-600 text-white font-bold py-2.5 rounded-lg transition mt-2">Sign Up</button>
        </form>
      </div>
    </main>
  );
}
