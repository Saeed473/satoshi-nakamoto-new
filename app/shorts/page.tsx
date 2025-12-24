'use client'
import CategoryHeader from '@/components/CategoryHeader';
import SatoshiCollection from '@/section/SatoshiLatest';

const NewArrivalsPage = () => {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Shorts' }
  ];

  return (
    <div className="w-full bg-white">
      
      <CategoryHeader 
        breadcrumbs={breadcrumbs}
      />

      {/* Products Section */}
      <SatoshiCollection />

      <div className="max-w-7xl mx-auto px-4 py-12">
  {/* Shorts Section */}
  <h1 className="text-3xl font-semibold mb-6">Shorts</h1>
  
  <div className="mb-10">
    <h2 className="text-2xl font-medium mb-4">SATOSHI NAKAMOTO SHORTS</h2>
    <p className="text-sm text-gray-700 mb-6">
      Freedom in Every Step. Silence in Every Stitch. Cut for rebels. Stitched for the future. Our Satoshi Nakamoto Shorts collection merges blockchain culture with street-level utility—where every pair becomes a wearable rebellion against conformity.
    </p>
  </div>

  <div className="mb-10">
    <h3 className="text-2xl font-medium mb-4">CORE COLLECTIONS</h3>

    <div className="mb-8">
      <h4 className="text-lg font-medium mb-3">Satoshi Nakamoto Shorts</h4>
      <p className="text-gray-700 mb-4 text-sm">
        Crafted with a clean silhouette and a gritty undertone, these shorts are for those who walk like they own the world. Available in core black, grayscale, and signature statement hues.
      </p>
    </div>

    <div className="mb-8">
      <h4 className="text-lg font-medium mb-3">Denim Reimagined</h4>
      <p className="text-gray-700 mb-4 text-sm">
        Hard-cut denim meets soft chaos. From raw-edge finishes to vintage washes, these Satoshi Nakamoto Denim Shorts don’t just flex—they disrupt. Each pair carries the ghost of code, stitched into every seam.
      </p>
    </div>
  </div>

  <div className="p-6 rounded-lg">
    <h3 className="text-2xl font-semibold mb-4">WHY NAKAMOTO SHORTS?</h3>
    <ul className="space-y-3">
      <li className="flex items-start">
        <span className="mr-2">•</span>
        <span>Engineered comfort: Breathable, premium-weight fabric</span>
      </li>
      <li className="flex items-start">
        <span className="mr-2">•</span>
        <span>Urban-ready silhouettes: Regular, relaxed, and baggy fits</span>
      </li>
      <li className="flex items-start">
        <span className="mr-2">•</span>
        <span>Detailed finishes: Studded, distressed, embroidered</span>
      </li>
      <li className="flex items-start">
        <span className="mr-2">•</span>
        <span>Decentralized fashion: Inspired by the original crypto ghost</span>
      </li>
      <li className="flex items-start">
        <span className="mr-2">•</span>
        <span>Drop-limited runs. No restocks. No copies.</span>
      </li>
    </ul>
  </div>
</div>

    </div>
  );
};

export default NewArrivalsPage;