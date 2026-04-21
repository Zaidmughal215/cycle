export interface Bike {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: 'Road' | 'Mountain' | 'Urban' | 'Gravel';
  image: string;
  colors: string[];
  colorNames: string[];
  specs: {
    frame: string;
    groupset: string;
    wheels: string;
    weight: string;
    geometry: string;
  };
  description: string;
  features: string[];
  gallery: string[];
}

export const bikes: Bike[] = [
  {
    id: 'aero-one',
    name: 'Aero One',
    tagline: 'Pure Velocity. Zero Compromise.',
    price: 8499,
    category: 'Road',
    image: '/images/aero-one.jpg',
    colors: ['#1a1a1a', '#c41e3a', '#f5f5f5'],
    colorNames: ['Stealth Black', 'Racing Red', 'Pearl White'],
    specs: {
      frame: 'Carbon Fiber Monocoque',
      groupset: 'Shimano Dura-Ace Di2',
      wheels: 'Carbon Aero 50mm',
      weight: '6.8 kg',
      geometry: 'Race Aggressive',
    },
    description: 'The Aero One represents the pinnacle of aerodynamic engineering. Every tube profile has been sculpted in the wind tunnel to minimize drag while maintaining structural integrity. The result is a machine that slices through the air with surgical precision.',
    features: [
      'Wind-tunnel optimized frame geometry',
      'Integrated cockpit with hidden cables',
      'Disc brakes with superior modulation',
      'Custom layup carbon fiber',
      'Tubeless-ready wheel system',
    ],
    gallery: [
      '/images/aero-one.jpg',
      '/images/bike-detail-1.jpg',
      '/images/bike-detail-2.jpg',
    ],
  },
  {
    id: 'summit-pro',
    name: 'Summit Pro',
    tagline: 'Conquer Every Peak.',
    price: 6299,
    category: 'Mountain',
    image: '/images/summit-pro.jpg',
    colors: ['#2d5a27', '#1a1a1a', '#d4a574'],
    colorNames: ['Forest Green', 'Stealth Black', 'Desert Tan'],
    specs: {
      frame: 'Full Carbon Trail',
      groupset: 'SRAM XX1 Eagle AXS',
      wheels: 'Carbon 29" Trail',
      weight: '11.2 kg',
      geometry: 'Progressive Trail',
    },
    description: 'Built for the most demanding trails, the Summit Pro combines lightweight carbon construction with aggressive geometry. The suspension platform delivers unmatched traction and control when the terrain gets technical.',
    features: [
      '150mm rear travel with custom linkage',
      'Fox Factory 36 fork with Grip2 damper',
      'SRAM wireless electronic shifting',
      'Dropper post with infinite adjust',
      'Tubeless carbon wheelset',
    ],
    gallery: [
      '/images/summit-pro.jpg',
      '/images/bike-detail-3.jpg',
      '/images/bike-detail-4.jpg',
    ],
  },
  {
    id: 'urban-zenith',
    name: 'Urban Zenith',
    tagline: 'City Refined.',
    price: 3899,
    category: 'Urban',
    image: '/images/urban-zenith.jpg',
    colors: ['#1a1a1a', '#8b7355', '#2c3e50'],
    colorNames: ['Stealth Black', 'Bronze', 'Midnight Blue'],
    specs: {
      frame: 'Steel Reynolds 853',
      groupset: 'Shimano Alfine 11',
      wheels: 'Handbuilt 700c',
      weight: '9.5 kg',
      geometry: 'Endurance Comfort',
    },
    description: 'The Urban Zenith transforms daily commutes into experiences. Handcrafted steel frame provides a ride quality that modern materials cannot replicate. Belt drive and internal hub ensure silent, maintenance-free operation.',
    features: [
      'Reynolds 853 heat-treated steel',
      'Gates Carbon Belt Drive system',
      'Shimano Alfine 11-speed hub',
      'Full fender and rack compatibility',
      'Integrated lighting system',
    ],
    gallery: [
      '/images/urban-zenith.jpg',
      '/images/bike-detail-1.jpg',
      '/images/bike-detail-4.jpg',
    ],
  },
  {
    id: 'gravel-odyssey',
    name: 'Gravel Odyssey',
    tagline: 'Where Roads End, Adventure Begins.',
    price: 5299,
    category: 'Gravel',
    image: '/images/gravel-odyssey.jpg',
    colors: ['#c9a96e', '#1a1a1a', '#4a6741'],
    colorNames: ['Sand Gold', 'Stealth Black', 'Olive Green'],
    specs: {
      frame: 'Carbon Gravel Monocoque',
      groupset: 'SRAM Force AXS Wide',
      wheels: 'Carbon 650b Adventure',
      weight: '8.4 kg',
      geometry: 'Endurance Gravel',
    },
    description: 'The Gravel Odyssey is engineered for the unknown. Its versatile geometry handles everything from smooth tarmac to rough fire roads. Generous tire clearance and mounting points make it the ultimate adventure machine.',
    features: [
      '50mm tire clearance',
      'Multiple mounting points for bikepacking',
      'SRAM wireless gravel groupset',
      'Dropper post compatible',
      'Internal cable routing',
    ],
    gallery: [
      '/images/gravel-odyssey.jpg',
      '/images/bike-detail-2.jpg',
      '/images/bike-detail-3.jpg',
    ],
  },
  {
    id: 'track-elite',
    name: 'Track Elite',
    tagline: 'Velodrome Dominance.',
    price: 4599,
    category: 'Road',
    image: '/images/track-elite.jpg',
    colors: ['#1a1a1a', '#e8d5b7', '#8b0000'],
    colorNames: ['Stealth Black', 'Champagne', 'Crimson'],
    specs: {
      frame: 'Carbon Track Monocoque',
      groupset: 'Fixed Gear Track',
      wheels: 'Carbon Disc 5-Spoke',
      weight: '6.2 kg',
      geometry: 'Track Aggressive',
    },
    description: 'Designed for the velodrome, the Track Elite is a purebred racing machine. The ultra-stiff frame transfers every watt directly to the rear wheel. Its aggressive geometry puts you in the most aerodynamic position possible.',
    features: [
      'UCI-compliant track geometry',
      'Ultra-stiff bottom bracket area',
      'Carbon 5-spoke front wheel',
      'Custom track drop handlebars',
      'Integrated seatpost clamp',
    ],
    gallery: [
      '/images/track-elite.jpg',
      '/images/bike-detail-1.jpg',
      '/images/bike-detail-2.jpg',
    ],
  },
  {
    id: 'enduro-beast',
    name: 'Enduro Beast',
    tagline: 'Descend Without Fear.',
    price: 7499,
    category: 'Mountain',
    image: '/images/enduro-beast.jpg',
    colors: ['#8b0000', '#1a1a1a', '#c9a96e'],
    colorNames: ['Blood Red', 'Stealth Black', 'Gold'],
    specs: {
      frame: 'Carbon Enduro',
      groupset: 'Shimano XTR',
      wheels: 'Carbon 29" Enduro',
      weight: '13.8 kg',
      geometry: 'Long Slack Low',
    },
    description: 'When the trail points down, the Enduro Beast comes alive. With 170mm of travel and progressive geometry, this bike eats steep, technical descents for breakfast. Yet it still pedals efficiently for all-day epics.',
    features: [
      '170mm front and rear travel',
      'Coil shock option available',
      'DH-rated carbon wheels',
      'Shimano XTR 12-speed drivetrain',
      'Adjustable head tube angle',
    ],
    gallery: [
      '/images/enduro-beast.jpg',
      '/images/bike-detail-3.jpg',
      '/images/bike-detail-4.jpg',
    ],
  },
];

export const categories = ['All', 'Road', 'Mountain', 'Urban', 'Gravel'] as const;
