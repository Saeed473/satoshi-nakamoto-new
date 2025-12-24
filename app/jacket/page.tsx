'use client'
import CategoryHeader from '@/components/CategoryHeader';
import SatoshiCollection from '@/section/SatoshiLatest';

const NewArrivalsPage = () => {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Jackets' }
  ];

  return (
    <div className="w-full bg-white">
      
      <CategoryHeader 
        breadcrumbs={breadcrumbs}
      />

      {/* Products Section */}
      <SatoshiCollection />
     
     <div className="max-w-7xl mx-auto px-4 py-12">
  {/* Jacket Section */}
  <h1 className="text-3xl font-semibold mb-6">Jacket</h1>

  <div className="mb-10">
    <h2 className="text-2xl font-medium mb-4">SATOSHI NAKAMOTO JACKETS</h2>
    <p className="text-sm text-gray-700 mb-6">
      Engineered for the underground, our Satoshi Nakamoto Jackets are not just outerwear—they’re waterproof. Every stitch is encrypted. Every cut is intentional. Whether it’s a crypto-charged flannel or a blackout zip-up, these jackets were made for those who walk through fire and leave no footprint.
    </p>
  </div>

  <div className="mb-10">
    <h3 className="text-2xl font-medium mb-4">CORE COLLECTIONS</h3>

    <div className="mb-8">
      <h4 className="text-lg font-medium mb-3">The Classic Nakamoto Jacket</h4>
      <p className="text-gray-700 mb-4 text-sm">
        Clean lines. Cold energy. Built with structure and substance, this jacket speaks without a word.
      </p>
      <div className="ml-6">
        <h5 className="font-semibold mb-2 text-sm">Products:</h5>
        <ul className="list-disc list-inside space-y-1">
          <li>Satoshi Nakamoto Jacket</li>
        </ul>
      </div>
    </div>

    <div className="mb-8">
      <h4 className="text-lg font-medium mb-3">Flannel Overdrive</h4>
      <p className="text-gray-700 mb-4 text-sm">
        When comfort collides with code. These flannel jackets come layered in grayscale chaos, redefining what “buttoned-up” means in the blockchain era.
      </p>
      <div className="ml-6">
        <h5 className="font-semibold mb-2 text-sm">Products:</h5>
        <ul className="list-disc list-inside space-y-1">
          <li>Satoshi Nakamoto Flannel Jacket</li>
        </ul>
      </div>
    </div>
  </div>

  <div className="p-6 rounded-lg">
    <h3 className="text-2xl font-semibold mb-4">FEATURES</h3>
    <ul className="space-y-3">
      <li className="flex items-start">
        <span className="mr-2">•</span>
        <span>Heavyweight cotton & blended tech fabrics</span>
      </li>
      <li className="flex items-start">
        <span className="mr-2">•</span>
        <span>Oversized, dropped-shoulder, and tailored options</span>
      </li>
      <li className="flex items-start">
        <span className="mr-2">•</span>
        <span>Flannel textures, blackout tones, and stealth detailing</span>
      </li>
      <li className="flex items-start">
        <span className="mr-2">•</span>
        <span>Designed for drop culture—every piece is limited</span>
      </li>
      <li className="flex items-start">
        <span className="mr-2">•</span>
        <span>Ships worldwide with encrypted speed</span>
      </li>
    </ul>
  </div>
</div>

       
    </div>
  );
};

export default NewArrivalsPage;