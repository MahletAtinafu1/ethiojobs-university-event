"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
 
const Header = () => {
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="bg-white shadow-md">
          <div className="container mx-auto flex items-center justify-between p-4">
            <Link href="/" className="flex items-center">
             <Image src="/image/image1.png" alt="EthioJobs Logo" width={100} height= {100} />
            </Link>
            <nav className="hidden md:flex space-x-9 text-lg font-medium">
             <Link href ="/events" className="text-black hover:text-[#4BBC88]">Events</Link>
             <Link href ="/trainings" className="text-black hover:text-[#4BBC88]">Trainings</Link>
             <Link href ="/universities" className="text-black hover:text-[#4BBC88]">Universities</Link>
             <Link href ="/about" className="text-black hover:text-[#4BBC88]">About</Link>
             <Link href ="/contact" className="text-black hover:text-[#4BBC88]">Contact</Link>
            </nav>

            <div className="hidden md:flex space-x-4">
                <Link href="/login" className="px-4 py-2 bg-[#4BBC88] text-white rounded-full hover:bg-[#3da773]">Login</Link>
                <Link href="/signin" className="px-4 py-2 border border-[#4BBC88] rounded-full hover:bg-[#4BBC88] hover:text-white">
                 Sign Up
                </Link>

            </div>
            <button 
              className="md:hidden text-black text-2xl"
              onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? "✕" : "☰"}
        </button>
      </div>

      {isMobileMenuOpen && (
        <nav className="md:hidden bg-white shadow-md">
          <Link href="/" className="block p-4 border-b text-black hover:text-[#4BBC88]">Home</Link>
          <Link href="/events" className="block p-4 border-b text-black hover:text-[#4BBC88]">Events</Link>
          <Link href="/trainings" className="block p-4 border-b text-black hover:text-[#4BBC88]">Trainings</Link>
          <Link href="/universities" className="block p-4 border-b text-black hover:text-[#4BBC88]">Universities</Link>
          <Link href="/about" className="block p-4 border-b text-black hover:text-[#4BBC88]">About</Link>
          <Link href="/contact" className="block p-4 border-b text-black hover:text-[#4BBC88]">Contact</Link>
          <Link href="/login" className="block p-4 border-b text-white bg-[#4BBC88] hover:bg-[#3da773]">Login</Link>
          <Link href="/signup" className="block p-4 text-[#4BBC88] border border-[#4BBC88] rounded hover:bg-[#4BBC88] hover:text-white">Sign Up</Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
        