'use client'
import { use } from "react";
import { useRouter } from "next/navigation";
import ProductDetailPage from "@/components/ProductDetailPage";
import { products } from "@/data/product";

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const productId = parseInt(resolvedParams.id);
  
  const product = products.find(p => p.id === productId);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product not found</h1>
          <button 
            onClick={() => router.push('/')}
            className="bg-gray-800 text-white px-6 py-2 rounded hover:bg-gray-900"
          >
            Go back to home
          </button>
        </div>
      </div>
    );
  }

  return (
    <ProductDetailPage 
      product={product} 
      onClose={() => router.push('/')} 
    />
  );
}