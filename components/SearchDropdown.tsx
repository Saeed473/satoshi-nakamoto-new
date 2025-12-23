'use client';

import React, { useState } from 'react';
import { Search } from 'lucide-react';
import HoverCloseButton from './HoverCloseButton';

interface SearchDropdownProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchDropdown: React.FC<SearchDropdownProps> = ({ isOpen, onClose }) => {
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const categories = [
    'All Categories',
    'T-Shirt',
    'Hoodie',
    'Crewnecks',
    'Jacket',
    'Sweatpants',
    'Shorts',
    'Hats',
  ];

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-stone-300/50 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Search Dropdown - slides from top */}
      <div
        className={`fixed top-0 left-0 right-0 bg-white shadow-md z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-12 py-10 sm:py-16 relative">
          {/* Close Button - Right Corner */}
          <div className="absolute top-6 sm:top-10 sm:right-12 bg-gray-100 hover:bg-gray-200 rounded-full p-2 transition-colors flex items-center justify-center">
            <HoverCloseButton 
              onClick={onClose}
              size={22}
              color="#666666"
            />
          </div>

          {/* Search Bar Container */}
          <div className="max-w-3xl mx-auto">
            {/* Search Bar with Category Dropdown */}
            <div className="flex items-center gap-0 border-b-2 border-[#666] pb-1">
              {/* Search Icon */}
              <div className="pr-3">
                <Search size={20} strokeWidth={1.5} className="text-[#b3b3b3]" />
              </div>

              {/* Search Input */}
              <input
                type="text"
                placeholder="Search products..."
                className="flex-1 py-3 text-[26px] text-gray-600 placeholder-[#b3b3b3] focus:outline-none bg-transparent"
                autoFocus
              />

              {/* Category Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center gap-2 px-8 sm:px-6 py-3 text-[13px] text-[#888888] hover:text-[#333333] transition-colors"
                >
                  <span className="whitespace-nowrap">{selectedCategory}</span>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    className={`text-[#888888] transition-transform duration-200 ${
                      isDropdownOpen ? 'rotate-180' : ''
                    }`}
                  >
                    <path
                      d="M3 4.5L6 7.5L9 4.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                {/* Dropdown Menu */}
                {isDropdownOpen && (
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-200 shadow-lg z-10">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => {
                          setSelectedCategory(category);
                          setIsDropdownOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 transition-colors ${
                          selectedCategory === category
                            ? 'text-[#333333] bg-gray-50'
                            : 'text-[#666666]'
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SearchDropdown;