'use client'
import CategoryHeader from '@/components/CategoryHeader';
import SatoshiCollection from '@/section/SatoshiLatest';

const NewArrivalsPage = () => {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Hats' }
  ];

  return (
    <div className="w-full bg-white">
      
      <CategoryHeader 
        breadcrumbs={breadcrumbs}
      />

      {/* Products Section */}
      <SatoshiCollection />
      <div className="max-w-7xl mx-auto px-4 py-12">
  {/* Hats Section */}
  <h1 className="text-3xl font-semibold mb-6">Hats</h1>
  
  <div className="mb-10">
    <h2 className="text-2xl font-medium mb-4">SATOSHI NAKAMOTO HATS</h2>
    <p className="text-sm text-gray-700 mb-6">
      A crown for the crypto-conscious. The Satoshi Nakamoto Hat Collection merges street code with silent dominance—each piece is a stealth signal in a loud world. Whether you’re channelling the energy of Kanye or keeping it cryptic with Japanese-script designs, this is where headwear gets encrypted.
    </p>
  </div>

  <div className="mb-10">
    <h3 className="text-2xl font-medium mb-4">CORE COLLECTIONS</h3>

    <div className="mb-8">
      <h4 className="text-lg font-medium mb-3">Classic Satoshi Nakamoto Hats</h4>
      <p className="text-gray-700 mb-2 text-sm">
        Simple. Tactical. Iconic. These hats carry the name—but not the face—a nod to the original ghost of the blockchain.
      </p>
      <div className="ml-6">
        <h5 className="font-semibold mb-2 text-sm">Products:</h5>
        <ul className="list-disc list-inside space-y-1">
          <li>Satoshi Nakamoto Hat</li>
          <li>Grey Satoshi Nakamoto Hat</li>
        </ul>
      </div>
    </div>

    <div className="mb-8">
      <h4 className="text-lg font-medium mb-3">Studded & Statement Caps</h4>
      <p className="text-gray-700 mb-2 text-sm">
        Metal hardware. Message-heavy. Studded builds and sharp brims are designed to make a statement in any room you walk into.
      </p>
      <div className="ml-6">
        <h5 className="font-semibold mb-2 text-sm">Products:</h5>
        <ul className="list-disc list-inside space-y-1">
          <li>Satoshi Nakamoto Studded Hat</li>
          <li>Satoshi Nakamoto Hat Studded</li>
        </ul>
      </div>
    </div>

    <div className="mb-8">
      <h4 className="text-lg font-medium mb-3">Kanye-Inspired Drops</h4>
      <p className="text-gray-700 mb-2 text-sm">
        Rumor. Influence. Speculation. Inspired by the viral energy of Kanye’s cryptic drip—these pieces blur the line between icon and identity.
      </p>
      <div className="ml-6">
        <h5 className="font-semibold mb-2 text-sm">Products:</h5>
        <ul className="list-disc list-inside space-y-1">
          <li>Kanye Satoshi Nakamoto Hat</li>
          <li>Satoshi Nakamoto Hat Kanye</li>
          <li>Kanye West Satoshi Nakamoto Hat</li>
        </ul>
      </div>
    </div>

    <div className="mb-8">
      <h4 className="text-lg font-medium mb-3">Japanese Script Editions</h4>
      <p className="text-gray-700 mb-2 text-sm">
        Mystery in every stitch. These hats feature Satoshi Nakamoto in Japanese, rendered with clean embroidery and elevated fabric choices.
      </p>
      <div className="ml-6">
        <h5 className="font-semibold mb-2 text-sm">Products:</h5>
        <ul className="list-disc list-inside space-y-1">
          <li>Satoshi Nakamoto Hat in Japanese Writing</li>
          <li>Satoshi Nakamoto in Japanese Hat</li>
        </ul>
      </div>
    </div>
  </div>

  <div className="p-6 rounded-lg">
    <h3 className="text-2xl font-semibold mb-4">FEATURES</h3>
    <ul className="space-y-3">
      <li className="flex items-start">
        <span className="mr-2">•</span>
        <span>High-profile and low-profile fits</span>
      </li>
      <li className="flex items-start">
        <span className="mr-2">•</span>
        <span>Embroidered logos, Japanese script, and studded detailing</span>
      </li>
      <li className="flex items-start">
        <span className="mr-2">•</span>
        <span>Breathable, structured panels built for wear</span>
      </li>
      <li className="flex items-start">
        <span className="mr-2">•</span>
        <span>Designed for drop culture, not mass culture</span>
      </li>
      <li className="flex items-start">
        <span className="mr-2">•</span>
        <span>Ships globally. No restocks. No reruns.</span>
      </li>
    </ul>
  </div>
</div>

    </div>
  );
};

export default NewArrivalsPage;