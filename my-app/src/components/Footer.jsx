import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <div className="bg-[#314353] text-white py-10">
      <div className="max-w-[1240px] mx-auto px-4 grid md:grid-cols-3 gap-8">

        <div>
          <h1 className="text-3xl font-bold mb-4">Iftikhar Ahmad</h1>
          <p className="text-gray-300">
            Learn modern technologies and grow your skills with expert-led courses.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Quick Links</h2>
          <ul className="space-y-2 text-gray-300">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">About</li>
            <li className="hover:text-white cursor-pointer">Courses</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Follow Us</h2>
          <div className="flex space-x-4">
            <FaFacebookF className="cursor-pointer hover:text-[#00df9a]" size={25} />
            <FaInstagram className="cursor-pointer hover:text-[#00df9a]" size={25} />
            <FaTwitter className="cursor-pointer hover:text-[#00df9a]" size={25} />
            <FaLinkedin className="cursor-pointer hover:text-[#00df9a]" size={25} />
          </div>
        </div>
      </div>


      <div className="text-center text-gray-400 mt-10 border-t border-gray-600 pt-4 text-sm">
        © {new Date().getFullYear()} Iftikhar Ahmad. All rights reserved.
      </div>
    </div>
  );
}

export default Footer;
