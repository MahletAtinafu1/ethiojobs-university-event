"use client";

import React from "react";
import Image from "next/image";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, FaYoutube } from "react-icons/fa";
import { SiTelegram } from "react-icons/si";

const Footer = () => {
  return (
    <footer className="bg-[#4BBC88] text-white shadow-xl mt-12">
      <div className="max-w-7xl mx-auto py-16 px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="flex flex-col space-y-4">
          <Image
            src="/image/image.png"
            alt="EthioJobs Logo"
            width={120}
            height={120}
            className="rounded-full"
          />
          <p className="text-white font-semibold text-lg">
            Connecting Ethiopia’s universities with the best events & trainings.
          </p>
        </div>
        <div className="flex flex-col space-y-2">
          <h3 className="text-white font-semibold text-lg mb-2">Events</h3>
          <a href="#" className="hover:underline">Plan an Event</a>
          <a href="#" className="hover:underline">Find an Event</a>
          <a href="#" className="hover:underline">Trainings Calendar</a>
        </div>
        <div className="flex flex-col space-y-2">
          <h3 className="text-white font-semibold text-lg mb-2">Resources</h3>
          <a href="#" className="hover:underline">FAQ</a>
          <a href="#" className="hover:underline">How it Works</a>
          <a href="#" className="hover:underline">Blog</a>
        </div>
        <div className="flex flex-col space-y-4">
          <h3 className="text-white font-semibold text-lg mb-2">Connect with Us</h3>
          <p>info@ethiojobs-events.com</p>
          <p>+251 123 456 789</p>
          <div className="flex space-x-4 mt-2">
            <a href="#" className="bg-white text-[#4BBC88] rounded-full p-2 hover:bg-[#3da773] hover:text-white transition">
              <FaFacebookF />
            </a>
            <a href="#" className="bg-white text-[#4BBC88] rounded-full p-2 hover:bg-[#3da773] hover:text-white transition">
              <FaInstagram />
            </a>
            <a href="#" className="bg-white text-[#4BBC88] rounded-full p-2 hover:bg-[#3da773] hover:text-white transition">
              <FaLinkedinIn />
            </a>
            <a href="#" className="bg-white text-[#4BBC88] rounded-full p-2 hover:bg-[#3da773] hover:text-white transition">
              <FaTwitter />
            </a>
            <a href="#" className="bg-white text-[#4BBC88] rounded-full p-2 hover:bg-[#3da773] hover:text-white transition">
              <FaYoutube />
            </a>
            <a href="#" className="bg-white text-[#4BBC88] rounded-full p-2 hover:bg-[#3da773] hover:text-white transition">
              <SiTelegram />
            </a>
          </div>
        </div>
      </div>
      <div className="bg-[#4BBC88] text-white py-4 text-center text-sm">
        © 2025 EthioJobs Uni Events. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
