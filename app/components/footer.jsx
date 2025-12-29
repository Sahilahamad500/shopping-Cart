// components/Footer.jsx
'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const listItems = [
  { name: 'Home', href: '/' },
  { name: 'about', href: '/about' },
  { name: 'careers', href: '/careers' },
  { name: 'Blog', href: '/Blog' },
  { name: 'contact', href: '/contact' }
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6 pt-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              ShopHub
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your one-stop destination for quality products and amazing shopping experience.
            </p>
            <div className="flex gap-3 mt-2">
              <a href="https://www.facebook.com/" className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition">
                <FaFacebookF size={16} />
              </a>
              <a href="https://www.facebook.com/TwitterInc/" className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition">
                <FaTwitter size={16} />
              </a>
              <a href="https://www.instagram.com/accounts/login/?hl=en" className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition">
                <FaInstagram size={16} />
              </a>
              <a href="https://in.linkedin.com/" className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition">
                <FaLinkedinIn size={16} />
              </a>
            </div>
          </div>

        
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-bold text-white">Quick Links</h3>
            <div className="flex flex-col gap-3">
              {listItems.map((item, idx) => (
                <Link
                  key={idx}
                  href={item.href}
                  className="text-gray-400 hover:text-blue-400 transition duration-300 text-sm"
                >
                  → {item.name}
                </Link>
              ))}
            </div>
          </div>

          
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-bold text-white">Support</h3>
            <div className="flex flex-col gap-3 text-sm">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition">Help Center</a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition">Track Order</a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition">Returns</a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition">FAQs</a>
            </div>
          </div>

          
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-bold text-white">Contact</h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-blue-400" />
                <span className="text-gray-400 text-sm">support@shophub.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-blue-400" />
                <span className="text-gray-400 text-sm">+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-blue-400" />
                <span className="text-gray-400 text-sm">Gurugram, India</span>
              </div>
            </div>
          </div>
        </div>

      
        <div className="border-t border-slate-700"></div>

      
        <div className="py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>© 2025 ShopHub. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-blue-400 transition">Privacy Policy</a>
            <a href="#" className="hover:text-blue-400 transition">Terms of Service</a>
            <a href="#" className="hover:text-blue-400 transition">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}