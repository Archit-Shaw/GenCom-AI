import React, { useState, useEffect } from 'react';
import { HiSun, HiMoon } from 'react-icons/hi';

const Navbar = ({ darkMode, setDarkMode }) => {
  return (
    <nav
      className="w-full h-20 flex items-center justify-between px-16 border-b transition-all duration-300"
      style={{ backgroundColor: 'var(--secondary-bg)', borderColor: 'var(--tertiary-bg)' }}
    >
      <div className="logo">
        <h1 className="text-2xl font-bold sp-text tracking-wide">GenCom AI</h1>
      </div>

      {/* Dark/Light Mode Toggle */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-3 rounded-lg hover:bg-gray-600 transition-all"
          title="Toggle Dark/Light Mode"
        >
          {darkMode ? <HiSun size={24} /> : <HiMoon size={24} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
