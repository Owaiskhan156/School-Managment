import React from 'react';
import { Link } from 'react-router-dom';
// import Footer from '../Components/Footer';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 py-10">
<div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-start gap-10">
  {/* Logo & Mission */}
  <div className="flex-1 mb-8 md:mb-0">
    <div className="flex items-center mb-3">
      <span className="font-extrabold text-2xl tracking-wide text-blue-400">HP <span className="text-white">School</span></span>
      <span className="ml-3 text-xl bg-blue-600 rounded-full px-2 py-1 shadow">
        <i className="fas fa-graduation-cap"></i>
      </span>
    </div>
    <p className="mb-3 max-w-xs text-gray-300">
      Building character and inspiring excellence through quality education in a safe and nurturing environment.
    </p>
    <div className="flex items-center space-x-3 mt-2">
      <a href="#" className="hover:text-blue-300" aria-label="Facebook"><i className="fab fa-facebook"></i></a>
      <a href="#" className="hover:text-blue-300" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
      <a href="#" className="hover:text-blue-300" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
      <a href="#" className="hover:text-blue-300" aria-label="LinkedIn"><i className="fab fa-linkedin"></i></a>
    </div>
  </div>
  {/* Quick Links */}
  <div className="flex-1">
    <h3 className="font-bold text-lg mb-3 text-blue-200">Quick Links</h3>
    <ul className="space-y-1 text-sm">
      <li><Link to="/Abouts" className="hover:text-blue-400">About Us</Link></li>
      <li><Link to="/Staff" className="hover:text-blue-400">Staff</Link></li>
      <li><Link to="/Gallerys" className="hover:text-blue-400">Gallery</Link></li>
      <li><Link to="/Contact" className="hover:text-blue-400">Contact</Link></li>
      <li><Link to="/Blogs" className="hover:text-blue-400">Blogs</Link></li>
      <li><Link to="/Calender" className="hover:text-blue-400">Calendar</Link></li>
    </ul>
  </div>
  {/* Resources */}
  <div className="flex-1">
    <h3 className="font-bold text-lg mb-3 text-blue-200">Resources</h3>
    <ul className="space-y-1 text-sm">
      <li><Link to="/NoticeBoard" className="hover:text-blue-400">Notice Board</Link></li>
      <li><Link to="/Payfees" className="hover:text-blue-400">Pay Fees</Link></li>
      <li><Link to="/Tc" className="hover:text-blue-400">T.C.</Link></li>
      <li><Link to="/Support" className="hover:text-blue-400">Support</Link></li>
    </ul>
  </div>
  {/* Newsletter */}
  <div className="flex-1 max-w-sm">
    <h3 className="font-bold text-lg mb-3 text-blue-200">Join Our Newsletter</h3>
    <p className="mb-2 text-gray-300 text-sm">Get updates, news, and educational resources straight to your inbox.</p>
    <form className="flex flex-col sm:flex-row gap-2">
      <input
        type="email"
        className="p-2 rounded bg-white text-gray-900 focus:outline-none flex-1"
        placeholder="Your Email Address"
      />
      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded transition-colors"
      >
        Subscribe
      </button>
    </form>
    <div className="flex items-center space-x-2 mt-2 text-xs opacity-80 text-gray-400">
      <i className="fas fa-lock"></i>
      <span>Your email is safe with us.</span>
    </div>
  </div>
</div>
<div className="mt-8 border-t border-gray-700 pt-4 text-center text-xs text-gray-400">
  <span>
    &copy; {new Date().getFullYear()} HP School | Designed with <span className="text-red-400">♥</span> by HP School Team.
  </span>
  <span className="block mt-1">
    <a href="/PrivacyPolicy" className="hover:text-blue-200 mx-2">Privacy Policy</a>|
    <a href="/Terms" className="hover:text-blue-200 mx-2">Terms &amp; Conditions</a>
  </span>
</div>
    </footer>
  );
}