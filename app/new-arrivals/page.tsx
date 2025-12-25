'use client'
import CategoryHeader from '@/components/CategoryHeader';

const products = [
  {
    id: 1,
    name: 'SATOSHI NAKAMOTO USA TEE',
    price: 389.0,
    originalPrice: 450.0,
    image: '/stamasho.webp',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 2,
    name: 'SATOSHI NAKAMOTO STORM HAT',
    price: 415.0,
    image: '/stamosho2.webp',
    sizes: ['Size 7', 'Size 7-1/2', 'Size 7-1/4'],
  },
  {
    id: 3,
    name: 'SATOSHI NAKAMOTO TEAM SATOSHI HAT',
    price: 415.0,
    image: '/sta3.webp',
    sizes: ['Size 7', 'Size 7-1/2', 'Size 7-1/4'],
  },
  {
    id: 4,
    name: 'SATOSHI NAKAMOTO ENDURO DENIM',
    price: 1250.0,
    image: '/SATOSHIWEB172-450x600.webp',
    sizes: ['28', '30', '32', '34', '36'],
  },
  {
    id: 5,
    name: 'SATOSHI NAKAMOTO TECH SHORT',
    price: 450.0,
    image: '/stam6.webp',
    sizes: ['S', 'M', 'L', 'XL'],
  },
];

const NewArrivalsPage = () => {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'New Arrivals' }
  ];

  return (
    <div className="w-full bg-white">
      
      <CategoryHeader 
        breadcrumbs={breadcrumbs}
      />
      
      <div className="px-10 grid grid-cols-2 md:grid-cols-4 gap-8">
        {products.map(product => (
          <div key={product.id} className="group cursor-pointer">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-auto"
            />

            <h3 className="mt-4 text-sm font-medium uppercase">
              {product.name}
            </h3>

            <div className="mt-1 text-gray-600 text-sm">
              ${product.price.toFixed(2)}
              {product.originalPrice && (
                <span className="ml-2 line-through text-gray-400">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className='mt-10 ml-15'>
         <h1 className="text-4xl font-semibold mb-6">New Arrivals</h1>
      </div>
    </div>
  );
};

export default NewArrivalsPage;