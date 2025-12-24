'use client'
import CategoryHeader from '@/components/CategoryHeader';
import SatoshiCollection from '@/section/SatoshiLatest';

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

      {/* Products Section */}
      <SatoshiCollection />
      <div className='mt-10 ml-15'>
         <h1 className="text-4xl font-semibold mb-6">New Arrivals</h1>
      </div>
    </div>
  );
};

export default NewArrivalsPage;