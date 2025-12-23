'use client';

import React from 'react';

const Wishlist: React.FC = () => {
  return (
    <div className="w-full bg-white min-h-screen">
      {/* Title Section */}
      <div className='flex justify-center items-center pt-16 pb-16'>
        <h1 className='text-4xl md:text-5xl font-normal text-gray-900'>
          Wishlist
        </h1>
      </div>

      {/* Content Container */}
      <div className="max-w-5xl mx-auto px-6 md:px-8">
        
        {/* My wishlist Section with top border */}
        <div className="border-gray-300 pt-6 pb-6">
          <h2 className="text-sm font-normal text-gray-600">
            My wishlist
          </h2>
        </div>

        {/* Empty State with borders */}
        <div className="border-t border-b border-gray-300 py-6 text-center">
          <p className="text-sm text-gray-500">
            No products added to the wishlist
          </p>
        </div>

      </div>
    </div>
  );
};

export default Wishlist;