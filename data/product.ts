export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  image2?: string;
  description?: string;
  additionalInfo?: string;
  sizes?: string[];
}

export const products: Product[] = [
  {
    id: 1,
    name: 'SATOSHI NAKAMOTO USA TEE',
    price: 389.00,
    originalPrice: 450.00,
    image: '/stamasho.webp',
    image2: '/stamasho-2.webp',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'Premium quality USA tee featuring Satoshi Nakamoto design. Made from 100% cotton with a comfortable fit. Perfect for crypto enthusiasts and collectors.',
    additionalInfo: 'Material: 100% Cotton\nFit: Regular\nCare: Machine wash cold\nMade in USA'
  },
  {
    id: 2,
    name: 'SATOSHI NAKAMOTO STORM HAT',
    price: 415.00,
    image: '/stamosho2.webp',
    image2: '/stamosho2-alt.webp',
    sizes: ['Size 7', 'Size 7-1/2', 'Size 7-1/4'],
    description: 'Classic storm hat with embroidered Satoshi Nakamoto branding. Features adjustable strap and premium materials for lasting durability.',
    additionalInfo: 'Material: Premium Wool Blend\nBrim: 2.5 inches\nCrown: 4 inches\nAdjustable sizing'
  },
  {
    id: 3,
    name: 'SATOSHI NAKAMOTO TEAM SATOSHI HAT',
    price: 415.00,
    image: '/sta3.webp',
    image2: '/sta3-alt.webp',
    sizes: ['Size 7', 'Size 7-1/2', 'Size 7-1/4'],
    description: 'Show your support with the Team Satoshi hat. Premium construction with embroidered logo and comfortable fit for all-day wear.',
    additionalInfo: 'Material: Cotton/Polyester blend\nStyle: Fitted\nFeatures: Moisture-wicking sweatband'
  },
  {
    id: 4,
    name: 'SATOSHI NAKAMOTO ENDURO DENIM',
    price: 1250.00,
    image: '/SATOSHIWEB172-450x600.webp',
    image2: '/sato4-alt.webp',
    sizes: ['28', '30', '32', '34', '36'],
    description: 'Premium enduro denim with reinforced stitching and custom hardware. Designed for durability and style with the Satoshi Nakamoto signature.',
    additionalInfo: 'Material: 14oz Japanese Selvedge Denim\nFit: Slim Tapered\nFeatures: Reinforced pockets, Custom rivets\nMade in Japan'
  },
  {
    id: 5,
    name: 'SATOSHI NAKAMOTO TECH SHORT',
    price: 450.00,
    image: '/stam6.webp',
    image2: '/stam6-alt.webp',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'High-performance tech shorts with moisture-wicking fabric and multiple pockets. Perfect for active lifestyles with style.',
    additionalInfo: 'Material: Technical Fabric (Polyester/Spandex)\nFeatures: Water-resistant, Quick-dry, 4-way stretch\nPockets: 5 (including zippered security pocket)'
  }
];