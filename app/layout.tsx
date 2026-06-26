import type { Metadata } from "next";
import "./globals.css";
// ◄── src ফোল্ডার থেকে আসল ন্যাভবার কানেক্ট হলো
import Navbar from "../src/components/navbar"; 

export const metadata: Metadata = {
  title: "Microservice E-Commerce Showcase",
  description: "Next.js visual client stack",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-slate-50">
        <Navbar /> {/* ◄── src এর ন্যাভবার এখানে লোড হচ্ছে */}
        {children}
      </body>
    </html>
  );
}
