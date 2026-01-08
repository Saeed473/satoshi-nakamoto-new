'use client'
import { useEffect } from 'react';

interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'info';
  productImage?: string;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, type, productImage, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = {
    success: 'bg-white',
    error: 'bg-red-500',
    info: 'bg-blue-500'
  }[type];

  const textColor = {
    success: 'text-gray-900',
    error: 'text-white',
    info: 'text-white'
  }[type];

  const icon = {
    success: (
      <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    ),
    error: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
    ),
    info: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  }[type];

  return (
    <>
      <div className="fixed top-20 right-4 z-9999 animate-slide-in">
        <div className={`flex items-start gap-3 ${bgColor} ${type === 'success' ? 'border border-gray-200' : ''} rounded-lg shadow-2xl p-4 min-w-[320px] max-w-100`}>
          {/* Product Image (only for success with image) */}
          {type === 'success' && productImage && (
            <div className="shrink-0 w-16 h-16 bg-gray-100 rounded overflow-hidden">
              <img
                src={productImage}
                alt="Product"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Icon (for non-image toasts) */}
          {(!productImage || type !== 'success') && (
            <span className="shrink-0">{icon}</span>
          )}

          {/* Content */}
          <div className="flex-1 min-w-0">
            <p className={`text-sm font-medium ${textColor}`}>
              {message}
            </p>
          </div>

          {/* Close Button */}
          <button 
            onClick={onClose} 
            className={`shrink-0 ${type === 'success' ? 'text-gray-400 hover:text-gray-600' : 'text-white hover:opacity-80'} transition-colors`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Animation CSS */}
      <style jsx global>{`
        @keyframes slide-in {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }
      `}</style>
    </>
  );
};

export default Toast;   