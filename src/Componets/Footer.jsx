import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaEnvelope } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const NgoFooter = () => {
  return (
    <footer className="bg-gray-100 text-gray-800 py-10 mt-12 shadow-inner">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* About */}
        <div>
          <p className="text-lg font-semibold mb-3 md:text-2xl md:font-bold">About Us</p>
          <p className="text-sm md:font-semibold md:text-lg">
            We are a nonprofit organization committed to making a lasting impact through compassion, collaboration, and community empowerment.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <p className="md:text-2xl  mb-3 font-bold">Quick Links</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:underline md:font-bold text-lg">About</Link></li>
            <li><Link href="/home" className="md:no-underline md:font-bold text-lg">Home</Link></li>
            <li><Link href="/volunteer" className="hover:underline md:font-bold text-lg">Volunteer</Link></li>
            <li><Link href="/donate" className="hover:underline md:font-bold  text-lg">Donate</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Contact</h2>
          <p className="text-sm">Email: contact@yourngo.org</p>
          <p className="text-sm">Phone: +91 9876543210</p>
          <p className="text-sm">Address: 123 Hope Street, New Delhi, India</p>
        </div>

        {/* Social Media */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Connect With Us</h2>
          <div className="flex space-x-4 mt-2">
            <a href="#" className="text-gray-600 hover:text-blue-600"><FaFacebookF /></a>
            <a href="#" className="text-gray-600 hover:text-blue-400"><FaTwitter /></a>
            <a href="#" className="text-gray-600 hover:text-pink-600"><FaInstagram /></a>
            <a href="mailto:contact@yourngo.org" className="text-gray-600 hover:text-red-500"><FaEnvelope /></a>
          </div>
        </div>

      </div>

      <div className="text-center text-sm text-gray-500 mt-10">
        &copy; {new Date().getFullYear()} Your NGO Name. All rights reserved.
      </div>
    </footer>
  );
};

export default NgoFooter;
