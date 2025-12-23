'use client';

import React from 'react';
import { X, ShoppingCart } from 'lucide-react';
import Link from 'next/link';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-stone-300/50 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Cart Sidebar - slides from right */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-115 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-7 py-5 bg-[#f0f0f0]">
          <h2 className="text-lg font-normal text-[#4a4a4a]">Cart</h2>
          <button
            onClick={onClose}
            className="text-[#999999] hover:text-[#666666] transition-colors"
            aria-label="Close cart"
          >
            <X size={22} strokeWidth={1.5} />
          </button>
        </div>

        {/* Cart Content */}
        <div className="flex flex-col gap-10 py-24">
          {/* Empty Cart State */}
          <div className="flex-1 flex flex-col items-center justify-center px-8">
            {/* Cart Icon Background Circle */}
            <div className="w-16 h-16 mb-6 flex items-center justify-center bg-[#f0f0f0] rounded-full">
              <ShoppingCart size={30} strokeWidth={2} />
            </div>
            <p className="text-[#888888] text-sm text-center">
              No products in the cart.
            </p>
          </div>

          {/* Continue Shopping Button */}
          <div className="px-7 pb-6">
            <Link href='/checkout'>
            <button
              onClick={onClose}
              className="w-full py-3.5 px-6 mt-10 border-2 border-[#2b2b2b] text-[#2b2b2b] hover:bg-[#2b2b2b] hover:text-white transition-all duration-200 text-sm font-normal"
            >
              Continue Shopping
            </button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default CartSidebar;