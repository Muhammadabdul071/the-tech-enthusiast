import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import HomePage from './HomePage';
import Member from './Member';
import Contact from './Contact';
import { CircleArrowUp } from "lucide-react";

export default function App() {
  const [visible, setVisible] = useState(false);

  // Show button after scrolling 300px
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <BrowserRouter>
      {/* Header */}
      <header className="bg-gray-900 text-white
 body-font h-[60px] md:h-[80px] flex items-center  shadow-md">
        <div className="container mx-auto flex flex-wrap p-0 flex-row items-center">
          <div className="text-2xl font-bold text-gray-900">The Tech Enthusiast</div>
          <nav className="md:ml-auto flex items-center space-x-6 text-base justify-center">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? 'text-indigo-600 font-semibold' : 'hover:text-gray-900'
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/member"
              className={({ isActive }) =>
                isActive ? 'text-indigo-600 font-semibold' : 'hover:text-gray-900'
              }
            >
              Member
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive ? 'text-indigo-600 font-semibold' : 'hover:text-gray-900'
              }
            >
              Contact
            </NavLink>
          </nav>
        </div>
      </header>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/member" element={<Member />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="*"
          element={
            <div className="text-center py-20">
              <h2 className="text-3xl font-bold mb-4">404 - Page Not Found</h2>
              <p>The page you are looking for does not exist.</p>
            </div>
          }
        />
      </Routes>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-10">
        <div className="container mx-auto text-center px-6">
          <p className="mb-4">&copy; {new Date().getFullYear()} The Tech Enthusiast. All rights reserved.</p>
          <div className="space-x-4">
            <a href="#" className="hover:text-gray-400">Twitter</a>
            <a href="#" className="hover:text-gray-400">LinkedIn</a>
            <a href="#" className="hover:text-gray-400">GitHub</a>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      {visible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-3 rounded-full bg-indigo-600 text-white shadow-lg hover:bg-indigo-700 transition duration-300"
        >
          <CircleArrowUp className="w-6 h-6" />
        </button>
      )}
    </BrowserRouter>
  );
}
