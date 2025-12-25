'use client'
import { useEffect, useState } from "react";
import { QuickViewModal } from "@/modal/QuickViewModal";
import CartSidebar from "@/components/CartSidebar";
import { useRouter } from "next/navigation";
import { Product, products } from "@/data/product";
import { 
  getCartFromStorage, 
  addToCart, 
  updateCartItemQuantity, 
  removeFromCart,
  CartItem 
} from "@/utils/cartUtils";

const SatoshiCollection: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const router = useRouter();

  useEffect(() => {
    setCartItems(getCartFromStorage());
  }, []);

  const openQuickView = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeQuickView = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  const handleAddToCart = (item: CartItem) => {
    const updatedCart = addToCart(item);
    setCartItems(updatedCart);
    setCartOpen(true); // Auto-open cart sidebar
  };

  // Handle update quantity
  const handleUpdateQuantity = (id: number, size: string | undefined, newQuantity: number) => {
    const updatedCart = updateCartItemQuantity(id, size, newQuantity);
    setCartItems(updatedCart);
  };

  // Handle remove item
  const handleRemoveItem = (id: number, size: string | undefined) => {
    const updatedCart = removeFromCart(id, size);
    setCartItems(updatedCart);
  };

  const handleProductClick = (productId: number) => {
    router.push(`/product/${productId}`);
  };

  return (
    <div className="w-full bg-white py-8 sm:py-12 px-4">
      <div className="mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black mb-4 sm:mb-6" style={{ fontFamily: 'system-ui, -apple-system, sans-serif', letterSpacing: '-0.02em' }}>
            Latest Collection Of
          </h1>
          <div className="flex items-center justify-center">
            <div className="h-1 bg-linear-to-r from-transparent via-gray-500 to-gray-400 flex-1 shadow-2xl"></div>
            <span className="text-gray-700 text-sm sm:text-base px-3 sm:px-4 bg-white whitespace-nowrap" style={{ fontFamily: 'system-ui, -apple-system, sans-serif', fontWeight: '400' }}>
              Satoshi Nakamoto
            </span>
            <div className="h-1 bg-linear-to-l from-transparent via-gray-500 to-gray-400 flex-1 shadow-sm"></div>
          </div>
        </div>

        {/* Products Grid - 2 columns on mobile, 3 on tablet, 5 on desktop */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              {/* Product Image */}
              <div 
                className="relative bg-gray-100 mb-3 sm:mb-4 overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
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
                <div className="absolute top-2 sm:top-3 right-2 sm:right-3 flex flex-col gap-1.5 sm:gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {/* Add to Wishlist */}
                  <div className="flex items-center gap-1 sm:gap-2 group/icon justify-end">
                    <span className="hidden lg:block text-xs sm:text-sm font-medium text-white bg-black/50 z-50 px-2 sm:px-3 py-1 rounded-md opacity-0 group-hover/icon:opacity-100 transition-opacity duration-200 whitespace-nowrap shadow-md">
                      Add to wishlist
                    </span>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        // Add wishlist functionality here
                      }}
                      className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-200 rounded-full flex items-center justify-center group-hover/icon:bg-white transition-all shadow-md shrink-0"
                    >
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 group-hover/icon:text-gray-700 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </button>
                  </div>

                  {/* Quick View */}
                  <div className="flex items-center gap-1 sm:gap-2 group/icon justify-end">
                    <span className="hidden lg:block text-xs sm:text-sm font-medium text-white bg-black/80 z-50 px-2 sm:px-3 py-1 rounded-md opacity-0 group-hover/icon:opacity-100 transition-opacity duration-200 whitespace-nowrap shadow-md">
                      Quick view
                    </span>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        openQuickView(product);
                      }}
                      className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-200 rounded-full flex items-center justify-center group-hover/icon:bg-white transition-all shadow-md shrink-0"
                    >
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 group-hover/icon:text-gray-700 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </button>
                  </div>

                  {/* Add to Cart */}
                  <div className="flex items-center gap-1 sm:gap-2 group/icon justify-end">
                    <span className="hidden lg:block text-xs sm:text-sm font-medium text-white bg-black/80 z-50 px-2 sm:px-3 py-1 rounded-md opacity-0 group-hover/icon:opacity-100 transition-opacity duration-200 whitespace-nowrap shadow-md">
                      Select options
                    </span>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleProductClick(product.id);
                      }}
                      className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-200 rounded-full flex items-center justify-center group-hover/icon:bg-white transition-all shadow-md shrink-0"
                    >
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 group-hover/icon:text-gray-700 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              {/* Product Info */}
              <div className="text-left px-1">
                <h3 className="text-xs sm:text-sm font-medium text-gray-800 mb-1 sm:mb-2 uppercase tracking-wide line-clamp-2" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
                  {product.name}
                </h3>
                <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                  {product.originalPrice && (
                    <span className="text-gray-400 line-through text-xs sm:text-sm" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
                      ${product.originalPrice.toFixed(2)}
                    </span>
                  )}
                  <span className="text-gray-900 font-medium text-sm sm:text-base" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
                    ${product.price.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick View Modal - FIXED: Added onAddToCart prop */}
      <QuickViewModal 
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={closeQuickView}
        onAddToCart={handleAddToCart}
      />

      {/* Cart Sidebar - ADDED */}
      <CartSidebar
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </div>
  );
};

export default SatoshiCollection;