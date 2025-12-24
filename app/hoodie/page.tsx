'use client'
import CategoryHeader from '@/components/CategoryHeader';
import SatoshiCollection from '@/section/SatoshiLatest';

const Hoodies = () => {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Hoodies' }
  ];

  return (
    <div className="w-full bg-white">
      {/* Your main header/navbar would be here */}
      
      {/* Category Header - Shows breadcrumbs and view options */}
      <CategoryHeader 
        breadcrumbs={breadcrumbs}
      />

      {/* Products Section */}
      <SatoshiCollection />

      {/* Product Description Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-semibold mb-6">Hoodie</h1>
        
        <div className="mb-10">
          <h2 className="text-2xl font-medium mb-4">SATOSHI NAKAMOTO SHIRTS</h2>
          <p className="text-sm text-gray-700 mb-6">
           Crafted for the culture, built for the few. The Satoshi Nakamoto Hoodie collection combines heavyweight comfort with signature symbolism, drawing inspiration from blockchain rebellion, underground energy, and timeless design codes. This isn’t hype. This is heritage.
          </p>
        </div>

        <div className="mb-10">
          <h3 className="text-2xl font-medium mb-4">NEW ARRIVALS</h3>
          
          <div className="mb-8">
            <h4 className="text-lg font-medium mb-3">SATOSHI NAKAMOTO RHINESTONE HOODIE</h4>
            <p className="text-gray-700 mb-4 text-sm">
             Bold stone detailing. Blacked-out structure. Signature sparkle meets encrypted energy.
            </p>
            <div className="ml-6">
              <h5 className="font-semibold mb-2 text-sm">Products:</h5>
              <ul className="list-disc list-inside space-y-1">
                <li>Satoshi Nakamoto Rhinestone Hoodie</li>
               
              </ul>
            </div>
          </div>

          <div className="mb-8">
            <h4 className="text-xl font-medium mb-3">SATOSHI NAKAMOTO STUDDED HOODIE</h4>
            <p className="text-gray-700 mb-4">
             Heavy studs. Minimalist aggression. Raw materials, refined silhouette.
            </p>
            <div className="ml-6">
              <h5 className="font-medium mb-2">Products:</h5>
              <ul className="list-disc list-inside space-y-1">
                <li>Satoshi Nakamoto Rhinestone Hoodie</li>
                
              </ul>
            </div>
          </div>

          <div className="mb-8">
            <h4 className="text-xl font-medium mb-3">SATOSHI NAKAMOTO ARMY HOODIE</h4>
            <p className="text-gray-700 mb-4">
             Tactical tones. Military edge. Crafted for movement, built with intent.
            </p>
            <div className="ml-6">
              <h5 className="font-medium mb-2">Products:</h5>
              <ul className="list-disc list-inside space-y-1">
                <li>Satoshi Nakamoto Army Hoodie</li>
              </ul>
            </div>
          </div>

          <div className="mb-8">
            <h4 className="text-xl font-medium mb-3">SATOSHI NAKAMOTO 21 SAVAGE COLLAB HOODIE</h4>
            <p className="text-gray-700 mb-4">
             Ultra-black. Limited cut. No reissue. A crossover of chaos and control.
            </p>
            <div className="ml-6">
              <h5 className="font-medium mb-2">Products:</h5>
              <ul className="list-disc list-inside space-y-1">
                <li>21 Savage Satoshi Nakamoto Black Hoodie</li>
                <li>21 Savage x Satoshi Nakamoto Hoodie</li>
              </ul>
            </div>
          </div>

          <div className="mb-8">
            <h4 className="text-xl font-medium mb-3">SATOSHI NAKAMOTO SICKO DROP HOODIE</h4>
            <p className="text-gray-700 mb-4">
              Distressed lines. Abstract imprint. Crypto meets street insanity.
            </p>
            <div className="ml-6">
              <h5 className="font-medium mb-2 text-sm ">Products:</h5>
              <ul className="list-disc list-inside space-y-1">
                <li>Satoshi Nakamoto Sicko Hoodie</li>
                <li>Satoshi Nakamoto Hoodie Sicko</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-lg">
          <h3 className="text-2xl font-semibold mb-4">DETAILS THAT MATTER</h3>
          <ul className="space-y-3">
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Premium cotton blend, fleece-lined interiors</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>True-to-size, street-cut silhouettes</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Signature Nakamoto neck tag & encrypted logo hits</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Global shipping. Limited releases only.</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Drop archive: Fall/Winter ‘24, Sicko Editions, Black Capsule</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Hoodies;