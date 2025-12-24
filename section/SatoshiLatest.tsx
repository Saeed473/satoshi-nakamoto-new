'use client'
import { useState } from "react";
import { QuickViewModal } from "@/modal/QuickViewModal";
import { useRouter } from "next/navigation";
import { Product, products } from "@/data/product";

const SatoshiCollection: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const router = useRouter();

  const openQuickView = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeQuickView = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  const handleProductClick = (productId: number) => {
    router.push(`/product/${productId}`);
  };

  return (
    <div className="w-full bg-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-black mb-6" style={{ fontFamily: 'system-ui, -apple-system, sans-serif', letterSpacing: '-0.02em' }}>
            Latest Collection Of
          </h1>
          <div className="flex items-center justify-center">
            <div className="h-px bg-gray-400 flex-1"></div>
            <span className="text-gray-700 text-base px-4 bg-white whitespace-nowrap" style={{ fontFamily: 'system-ui, -apple-system, sans-serif', fontWeight: '400' }}>
              Satoshi Nakamoto
            </span>
            <div className="h-px bg-gray-400 flex-1"></div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              {/* Product Image */}
              <div 
                className="relative bg-gray-100 mb-4 overflow-hidden"
                onClick={() => handleProductClick(product.id)}
              >
                <div className="aspect-3/4 relative">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-2" 
                  />
                </div>
                
                {/* Icons overlay - stacked vertically on right */}
                <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {/* Add to Wishlist */}
                  <div className="flex items-center gap-2 group/icon justify-end">
                    <span className="text-sm font-medium text-white bg-black/50 z-50 px-3 py-1 rounded-md opacity-0 group-hover/icon:opacity-100 transition-opacity duration-200 whitespace-nowrap shadow-md">
                      Add to wishlist
                    </span>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        // Add wishlist functionality here
                      }}
                      className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center group-hover/icon:bg-white transition-all shadow-md shrink-0"
                    >
                      <svg className="w-5 h-5 text-gray-400 group-hover/icon:text-gray-700 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </button>
                  </div>

                  {/* Quick View */}
                  <div className="flex items-center gap-2 group/icon justify-end">
                    <span className="text-sm font-medium text-white bg-black/80 z-50 px-3 py-1 rounded-md opacity-0 group-hover/icon:opacity-100 transition-opacity duration-200 whitespace-nowrap shadow-md">
                      Quick view
                    </span>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        openQuickView(product);
                      }}
                      className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center group-hover/icon:bg-white transition-all shadow-md shrink-0"
                    >
                      <svg className="w-5 h-5 text-gray-400 group-hover/icon:text-gray-700 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </button>
                  </div>

                  {/* Add to Cart */}
                  <div className="flex items-center gap-2 group/icon justify-end">
                    <span className="text-sm font-medium text-white bg-black/80 z-50 px-3 py-1 rounded-md opacity-0 group-hover/icon:opacity-100 transition-opacity duration-200 whitespace-nowrap shadow-md">
                      Select options
                    </span>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleProductClick(product.id);
                      }}
                      className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center group-hover/icon:bg-white transition-all shadow-md shrink-0"
                    >
                      <svg className="w-5 h-5 text-gray-400 group-hover/icon:text-gray-700 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              {/* Product Info */}
              <div className="text-left">
                <h3 className="text-sm font-medium text-gray-800 mb-2 uppercase tracking-wide" style={{ fontFamily: 'system-ui, -apple-system, sans-serif', fontSize: '13px' }}>
                  {product.name}
                </h3>
                <div className="flex items-center gap-2">
                  {product.originalPrice && (
                    <span className="text-gray-400 line-through text-sm" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
                      ${product.originalPrice.toFixed(2)}
                    </span>
                  )}
                  <span className="text-gray-900 font-medium text-base" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
                    ${product.price.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick View Modal */}
      <QuickViewModal 
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={closeQuickView}
      />
    </div>
  );
};

export default SatoshiCollection;