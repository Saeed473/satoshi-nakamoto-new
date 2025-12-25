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


const Shirts = () => {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'T-Shirts' }
  ];

  return (
    <div className="w-full bg-white">
      {/* Your main header/navbar would be here */}
      
      {/* Category Header - Shows breadcrumbs and view options */}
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

      {/* Product Description Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-semibold mb-6">T-Shirt</h1>
        
        <div className="mb-10">
          <h2 className="text-2xl font-medium mb-4">SATOSHI NAKAMOTO SHIRTS</h2>
          <p className="text-sm text-gray-700 mb-6">
            Every shirt in this collection is a cypher—where fabric, fit, and message converge. 
            Inspired by the enigma that is Satoshi Nakamoto, this line explores the grey area 
            between identity and anonymity, control and chaos, legacy and disruption.
          </p>
        </div>

        <div className="mb-10">
          <h3 className="text-2xl font-medium mb-4">CORE COLLECTIONS</h3>
          
          <div className="mb-8">
            <h4 className="text-lg font-medium mb-3">Satoshi Nakamoto T-Shirts</h4>
            <p className="text-gray-700 mb-4 text-sm">
              Minimalist code. Maximal energy. From the classic Satoshi Nakamoto T-Shirt to the 
              I Am Satoshi Nakamoto Tee, each piece tells a story—without needing to shout.
            </p>
            <div className="ml-6">
              <h5 className="font-semibold mb-2 text-sm">Products:</h5>
              <ul className="list-disc list-inside space-y-1">
                <li>Satoshi Nakamoto T-Shirt</li>
                <li>Satoshi Nakamoto Tee Shirt</li>
                <li>Satoshi Nakamoto T-Shirts</li>
              </ul>
            </div>
          </div>

          <div className="mb-8">
            <h4 className="text-xl font-medium mb-3">Plaid & Flannel</h4>
            <p className="text-gray-700 mb-4">
              Disrupt the grid with cuts that feel both engineered and accidental. 
              Flannel textures were redefined in Nakamoto's grayscale.
            </p>
            <div className="ml-6">
              <h5 className="font-medium mb-2">Products:</h5>
              <ul className="list-disc list-inside space-y-1">
                <li>Satoshi Nakamoto Flannel Shirt</li>
                <li>Satoshi Nakamoto Shirt Flannel</li>
                <li>Satoshi Nakamoto Plaid Shirt</li>
              </ul>
            </div>
          </div>

          <div className="mb-8">
            <h4 className="text-xl font-medium mb-3">Studded Editions</h4>
            <p className="text-gray-700 mb-4">
              Built with precision. Finished in threat. Metal detailing and layered edge, 
              for those who dress like encryption.
            </p>
            <div className="ml-6">
              <h5 className="font-medium mb-2">Products:</h5>
              <ul className="list-disc list-inside space-y-1">
                <li>Satoshi Nakamoto Studded Shirt</li>
                <li>Satoshi Nakamoto Shirt Studded</li>
              </ul>
            </div>
          </div>

          <div className="mb-8">
            <h4 className="text-xl font-medium mb-3">Statement Shirts</h4>
            <p className="text-gray-700 mb-4">
              You're not just wearing a name—you're challenging one.
            </p>
            <div className="ml-6">
              <h5 className="font-medium mb-2">Products:</h5>
              <ul className="list-disc list-inside space-y-1">
                <li>I Am Satoshi Nakamoto Shirt</li>
                <li>I Am Not Satoshi Nakamoto T Shirt</li>
                <li>I Am The Real Satoshi Nakamoto T-Shirt</li>
                <li>Satoshi Nakamoto Is Shirt</li>
                <li>Satoshi Nakamoto Shirt Jack Dorsey</li>
              </ul>
            </div>
          </div>

          <div className="mb-8">
            <h4 className="text-xl font-medium mb-3">Button-Ups & Greyscale Essentials</h4>
            <p className="text-gray-700 mb-4">
              Sharpen the fit. Blur the rules.
            </p>
            <p className="text-gray-700 mb-4">
              Crisp lines and button-up elegance are all filtered through a crypto lens.
            </p>
            <div className="ml-6">
              <h5 className="font-medium mb-2">Products:</h5>
              <ul className="list-disc list-inside space-y-1">
                <li>Satoshi Nakamoto Button Up Shirt</li>
                <li>Grey Satoshi Nakamoto Shirt</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-lg">
          <h3 className="text-2xl font-semibold mb-4">FEATURES</h3>
          <ul className="space-y-3">
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Premium cotton & structured streetwear cuts</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Oversized and true-fit silhouettes available</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Direct-to-fabric prints, rhinestone and studded detailing</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Designed & produced for drop culture—no restocks</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Trusted shipping. Global reach.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Shirts;