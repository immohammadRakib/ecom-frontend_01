import type { Metadata } from "next";
import "./globals.css";
// ◄── সরাসরি রিলেটিভ পাথে ন্যাভবার ইম্পোর্ট
import Navbar from "../components/navbar"; 

export const metadata: Metadata = {
  title: "Microservice E-Commerce",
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
        <Navbar /> 
        {children}
      </body>
    </html>
  );
}
