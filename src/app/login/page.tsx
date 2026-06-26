'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      alert('Please enter both email and password!');
      return;
    }
    alert(`🔑 Logged in successfully with: ${formData.email}`);
    router.push('/'); // লগইন শেষে সরাসরি হোমপেজে ব্যাক
  };

  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4 flex justify-center items-center">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm max-w-md w-full p-8">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-extrabold text-slate-900">🔒 Secure <span className="text-orange-500">Login</span></h1>
          <p className="text-slate-500 text-sm mt-1">Welcome back! Access your dashboard.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Email Address</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="siam@gmail.com" className="w-full px-4 py-2 border rounded-lg text-sm text-slate-800" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Password</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="••••••••" className="w-full px-4 py-2 border rounded-lg text-sm text-slate-800" />
          </div>
          <button type="submit" className="w-full bg-slate-900 hover:bg-orange-600 text-white font-bold py-2.5 rounded-lg transition mt-2">Sign In</button>
        </form>
        <p className="text-center text-xs text-slate-500 mt-4">Don't have an account? <span onClick={() => router.push('/signup')} className="text-orange-500 hover:underline cursor-pointer font-medium">Sign up here</span></p>
      </div>
    </main>
  );
}
