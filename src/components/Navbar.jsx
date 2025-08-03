import React, { useState } from "react";
import { FaApple, FaSearch, FaShoppingBag, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const navItems = [
    "Store", "Mac", "iPad", "iPhone", "Watch",
    "AirPods", "TV & Home", "Entertainment", "Accessories", "Support",
  ];

  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav className="bg-gray-100 text-gray-600 font-semibold text-sm px-6 py-4 sticky top-0 z-50 shadow-sm">
      <div className="flex justify-between items-center">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          <FaApple className="text-black text-xl cursor-pointer" />

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-6 ml-8">
            {navItems.map((item, index) => (
              <span
                key={index}
                className="hover:opacity-80 cursor-pointer"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          <FaSearch className="cursor-pointer hover:opacity-80" />
          <FaShoppingBag className="cursor-pointer hover:opacity-80" />
          
          {/* Hamburger Icon */}
          <button
            onClick={toggleMenu}
            className="md:hidden focus:outline-none"
          >
            {menuOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 bg-gray-50 p-4 rounded shadow">
          <ul className="flex flex-col gap-4">
            {navItems.map((item, index) => (
              <li
                key={index}
                className="hover:opacity-80 cursor-pointer border-b pb-2"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
