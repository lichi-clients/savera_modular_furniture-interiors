// All website text lives here. Edit, then run `node build/build.mjs` to regenerate the HTML pages.
// Source: Savera sales profile, kitchen and wardrobe project PDFs, and the client lead sheet.

export const site = {
  name: 'Savera Modular Furniture & Interiors',
  legal: 'Savera Modular Furniture and Interiors Pvt Ltd',
  short: 'Savera',
  tagline: 'Sunrise to modern living',
  url: 'https://your-site.vercel.app', // replace with the real domain when live (used in sitemap and SEO tags)
  // WhatsApp number that receives website enquiries (digits only, with 91).
  whatsapp: '919717559066',
  phones: [
    { label: 'Gautam', number: '+91 97175 59066' },
    { label: 'Office', number: '+91 96509 90445' },
    { label: 'Office', number: '+91 88609 75687' },
  ],
  email: 'savera180918@gmail.com',
  address: 'Khasra No. 15, Habibpur (near Bhudev Sharma Market), Main Chauganpur Road, Ecotech III, Greater Noida, Gautam Buddha Nagar, Uttar Pradesh 201306',
  addressShort: 'Ecotech III, Greater Noida',
  mapLink: 'https://share.google/6dGfV8oLxMkNy9hJv',
  mapEmbedQuery: 'Savera Modular Furniture and Interiors, Habibpur, Ecotech III, Greater Noida',
};

export const stats = [
  { n: '50+', l: 'years of combined leadership experience' },
  { n: '15+', l: 'cities in India and abroad' },
  { n: '300+', l: 'wardrobes for a single builder project' },
  { n: 'Own', l: 'modular furniture factory in Greater Noida' },
];

export const clients = ['L&T Construction', 'Adani Airports', 'Bharti Airtel', 'Tech Mahindra', 'Tata Projects', 'ICICI Bank',
  'Mahindra Lifespaces', 'Sheraton Mauritius', 'OYO', 'Mahagun', 'ATS Homekraft', 'MediBuddy', 'Jakson', 'CSC (Govt. of India)', 'Sterling Holidays', 'Ekvity'];

// Services: id, title, short line, intro, groups of detailed points, photos (slugs from photos.json), related projects.
export const services = [
  {
    id: 'modular-kitchens', icon: 'kitchen', title: 'Modular Kitchens',
    line: 'Kitchens designed around how you cook — made to measure in our factory.',
    intro: 'From compact parallel kitchens in Mumbai apartments to large island kitchens in Kanpur and Bengaluru, every Savera kitchen is designed for your space, manufactured on our own panel saws and edge banders, and installed by our team.',
    groups: [
      ['Layouts', ['L-shaped and U-shaped', 'Parallel and galley', 'Island and peninsula', 'Straight and open-plan kitchens', 'Breakfast and bar counters']],
      ['Finishes', ['Laminate — matte, gloss and wood-grain', 'PU paint finish', 'Glass and fluted-glass shutters', 'Profile and built-in handles', 'Dual-tone combinations']],
      ['Storage & details', ['Tall units and appliance towers', 'Glass display uppers with lighting', 'Open wooden shelves', 'Drawers, corner and pull-out units', 'Loft storage up to the ceiling']],
    ],
    photos: ['kitchen-kanpur-island', 'kitchen-chandivali-teal', 'kitchen-dadar-blue', 'kitchen-ncr-fluted', 'kitchen-bengaluru-open', 'kitchen-matunga-galley'],
  },
  {
    id: 'wardrobes', icon: 'wardrobe', title: 'Wardrobes & Walk-ins',
    line: 'Floor-to-ceiling wardrobes, walk-ins and storage in finishes you will love.',
    intro: 'We have built hundreds of wardrobes — including 300+ for Mahagun Mezzaria in Noida — in every finish from simple laminate to PU, fabric glass, cane, leather laminate and wallpaper.',
    groups: [
      ['Types', ['Hinged floor-to-ceiling wardrobes', 'Walk-in wardrobes with open shelving', 'Wardrobes with dresser or study unit', 'Window seats and bedroom storage', 'Hide-away (wall) double beds']],
      ['Finishes', ['Laminate and dual laminate', 'Laminate with grooves', 'PU paint finish', 'Glass and fabric glass', 'Cane, leather laminate and wallpaper', 'Panel shutters']],
      ['Inside', ['Hanging, shelves and drawers planned for you', 'Lofts for seasonal storage', 'Built-in or profile handles', 'Mirrors and lighting', 'Soft, smooth hardware']],
    ],
    photos: ['wardrobe-pu-classic', 'wardrobe-walkin-fabric', 'wardrobe-cane', 'wardrobe-wallpaper', 'wardrobe-bronze-glass', 'wardrobe-gk2-wood'],
  },
  {
    id: 'home-interiors', icon: 'home', title: 'Complete Home Interiors',
    line: 'End-to-end interiors for apartments, villas and builder floors.',
    intro: 'One team for the whole home: design, false ceiling, painting, furniture, doors and finishing. We have delivered premium homes at Prateek Edifice and Blossom County in Noida and Gulmohar Enclave in New Delhi, and kitchens and wardrobes for complete builder floors in Dwarka.',
    groups: [
      ['Rooms', ['Living and dining rooms', 'Bedrooms and kids rooms', 'TV units, crockery and pooja units', 'Study and work-from-home corners', 'Wall panelling and partitions']],
      ['Works', ['False ceilings with cove lighting', 'Painting and wall decoration', 'Premium doors with PU paint finish', 'Loose and built-in furniture', 'Tiling and finishing coordination']],
      ['For builders', ['Bulk kitchens and wardrobes for projects', 'Sample flats and show units', 'Consistent quality across every unit', 'Project scheduling and site management']],
    ],
    photos: ['home-blossom-living', 'home-gulmohar-living', 'home-prateek-living', 'home-blossom-bedroom', 'home-blossom-kids', 'home-hideaway-bed'],
  },
  {
    id: 'office-furniture', icon: 'office', title: 'Office & Commercial Furniture',
    line: 'Workstations, cabins, storage and conference furniture for growing teams.',
    intro: 'Savera has furnished offices for Bharti Airtel in Pune, Bengaluru, Noida and Gurgaon, Tech Mahindra, ICICI Bank, Mahindra Lifespaces, Ekvity, MediBuddy, Jakson Generators and CSC centres across north India — modular and loose furniture, made in our factory.',
    groups: [
      ['Furniture', ['Linear and cluster workstations', 'Cabins and cubicles', 'Conference and meeting tables', 'Storage, lockers and pedestals', 'Reception desks', 'Cafeteria and breakout furniture']],
      ['Interiors', ['Complete office interiors', 'Glass partitions and glass doors', 'Quiet rooms and phone booths', 'Acoustic panels', 'Call-centre and training rooms']],
      ['Sectors', ['Corporate offices and IT parks', 'Banks and financial offices', 'Schools and training centres', 'Malls and retail', 'Government offices']],
    ],
    photos: ['office-airtel-nxtra-lounge', 'office-airtel-bengaluru', 'office-wynk-quiet-room', 'office-icici', 'office-ekvity-conference', 'office-noida-one'],
  },
  {
    id: 'hospitality', icon: 'hotel', title: 'Hotels, Hospitality & Retail',
    line: 'Furniture and interiors for hotels, homestays, lounges and shops.',
    intro: 'We have manufactured furniture for the Sheraton Hotel in Mauritius, executed interiors for OYO homes in Delhi, Pune and Lonavla, built a VR gaming zone in Vrindavan, and delivered shops and the VIP lounge at major airports.',
    groups: [
      ['Hospitality', ['Hotel room furniture and vanities', 'Homestay and serviced-apartment interiors', 'Lounges and waiting areas', 'Reception and front desks']],
      ['Retail & leisure', ['Shop structures and fit-outs', 'Counters and display units', 'Gaming and entertainment zones', 'Food court seating']],
    ],
    photos: ['hosp-sheraton-furniture', 'hosp-oyo-pune', 'infra-lucknow-vip', 'hosp-jadooz-vr', 'hosp-oyo-lonavla', 'infra-t1-arrival-shops'],
  },
  {
    id: 'ceilings', icon: 'ceiling', title: 'False Ceilings',
    line: 'Gypsum, grid, metal and veneer ceilings — from homes to airport terminals.',
    intro: 'Our ceiling teams have worked at Delhi Airport Terminal 1, Goa Mopa Airport, Adani Lucknow Airport, all 10 floors of the Tech Mahindra office in Noida SEZ, and the CCS Building in New Delhi.',
    groups: [
      ['Ceiling types', ['Gypsum board false ceilings', 'Mineral fibre grid ceilings', 'Metal ceilings', 'Veneer and wooden ceilings', 'Silhouette and design ceilings', 'MR board ceilings']],
      ['Details', ['Bulkheads and pilasters', 'Pelmets and curtain boxes', 'Cove and profile lighting', 'Access panels and service openings']],
    ],
    photos: ['infra-t1-ceiling', 'infra-lucknow-aocc', 'home-blossom-dining', 'office-techm-noida'],
  },
  {
    id: 'partitions', icon: 'partition', title: 'Dry Walls & Partitions',
    line: 'Fast, clean partitions — including 2-hour fire-rated dry walls.',
    intro: 'We build gypsum partitions, fire-rated dry walls, glass partitions and cladding for offices, homes and airports — including gypsum partitions at the Prime Minister\'s Office (with L&T) and 2-hour fire-rated dry walls at Delhi Airport Terminal 1.',
    groups: [
      ['Partitions', ['Gypsum board dry walls', '2-hour fire-rated dry walls', 'Gypsum partitions in wooden frames', 'Glass partitions and doors', 'Acoustic partitions']],
      ['Wall finishes', ['WPC panelling', 'Framing and cladding', 'Decorative wall features', 'Corian and MS works']],
    ],
    photos: ['infra-lucknow-meeting', 'office-cf-global', 'office-pvcs'],
  },
  {
    id: 'painting-doors', icon: 'paint', title: 'Painting, Doors & Finishing',
    line: 'Painting, premium doors, toilet cubicles, flooring and finishing works.',
    intro: 'The finishing works that make a space complete — from painting whole residential towers (Mahindra Nestalgia, Pune) to PU-finished doors in Mumbai homes and toilet cubicles for Tech Mahindra in Noida.',
    groups: [
      ['Painting', ['Interior and exterior painting', 'Texture and decorative finishes', 'PU paint for doors and frames']],
      ['Doors & washrooms', ['Flush and designer doors with frames', 'Toilet cubicles and washroom partitions', 'Vanity units']],
      ['Flooring & civil', ['False (raised) flooring', 'Tiling', 'Electrical coordination for interiors']],
    ],
    photos: ['home-mumbai-door', 'infra-toilet-cubicles', 'hosp-sheraton-vanity'],
  },
];

export const process = [
  ['Talk to us', 'Call or WhatsApp us, or send the enquiry form. Tell us about your space, your needs and your budget.'],
  ['Site visit & measurement', 'We visit your home, office or site, take exact measurements and understand how you will use the space.'],
  ['Design & 3D view', 'We prepare the layout and a 3D view, and help you choose materials, finishes and hardware.'],
  ['Made in our factory', 'Panels are cut, edge-banded and drilled on our own machines in Greater Noida — for precise, consistent quality.'],
  ['Installation & handover', 'Our team installs everything on site, checks every shutter and drawer, and hands over a finished space.'],
];

export const machines = ['Panel saws with 45° tilt (2 nos.)', 'Automatic edge bander (top category)', 'Manual edge bander', 'Double-head multi-boring machine', 'Cold press', 'Dust collectors', 'Air compressor'];

export const directors = [
  { name: 'Vivake Kumar', role: 'Director', years: '39 years', points: ['B.Tech (Electrical), Ramaiah College, Bengaluru', 'Retired as Additional General Manager, NTPC Limited', 'Also worked with Uptron', 'Experience across the commercial side of the industry', 'Believes in quality work and an innovative approach to execution'] },
  { name: 'Siddharth Tripathi', role: 'Director', years: '13 years', points: ['B.Tech (Civil), NIT Durgapur; MBA in Advanced Construction Management, NICMAR Pune', 'Former AGM at Karrdias, heading company operations', 'Project coordinator at Fairwood (VCM, TATA Center, Wave City Center, Deserve Elite)', 'Worked with L&T ECC', 'Hands-on project management, planning and technical due diligence'] },
];

// Notable completed projects (from the sales profile). [client / project, location, scope, category]
export const projectList = [
  ['Delhi Airport Terminal 1 (for L&T ECC)', 'New Delhi', 'Shops in Departure and Arrival halls, airline counters, Medanta medical centre, conference and training rooms, 2-hr fire-rated dry walls, gypsum and grid ceilings, tiling, Corian and MS works', 'Airports & infrastructure'],
  ['Adani — Lucknow International Airport', 'Lucknow', 'Complete interiors for AOCC, SOCC and RLCC and the VIP lounge — false flooring, false ceiling, dry wall, WPC panelling, glass partitions, doors, veneer ceiling, tiling, electrical', 'Airports & infrastructure'],
  ['Goa Mopa Airport', 'Goa', 'Metal ceiling, mineral fibre grid ceiling and gypsum board false ceiling', 'Airports & infrastructure'],
  ['Prime Minister\'s Office (for L&T)', 'New Delhi', 'Gypsum partitions', 'Airports & infrastructure'],
  ['CCS Building (for L&T)', 'New Delhi', 'False ceiling and pelmet works', 'Airports & infrastructure'],
  ['Tech Mahindra office (for Tata Projects)', 'Noida SEZ', 'False ceilings on all 10 floors — silhouette, mineral fibre grid, MR board and gypsum', 'Offices'],
  ['Airtel Nxtra', 'Hinjewadi, Pune', 'Modular and loose furniture', 'Offices'],
  ['Airtel, Divyashree Towers', 'Bannerghatta, Bengaluru', 'Modular and loose furniture', 'Offices'],
  ['Airtel, Sector 59', 'Noida', 'Modular and loose furniture', 'Offices'],
  ['Bharti Foundation & WYNK Music (Bharti Airtel)', 'Gurgaon', 'Modular and loose furniture, gypsum partitions, glass doors, quiet rooms, acoustic panels', 'Offices'],
  ['Tech Mahindra', 'Hinjewadi, Pune', 'Modular and loose furniture', 'Offices'],
  ['Mahindra Lifespaces sales office', 'Wagholi, Pune', 'Workstations and storages', 'Offices'],
  ['ICICI Bank', 'Gurgaon', 'Interior works and complete modular furniture', 'Offices'],
  ['Ekvity', 'Mumbai', 'Workstations, cubicles, storages and conference room', 'Offices'],
  ['Jakson Generators', 'Greater Noida', 'Complete modular furniture', 'Offices'],
  ['C-110, Noida One', 'Sector 62, Noida', 'Interiors execution and complete modular furniture', 'Offices'],
  ['MediBuddy', 'Okhla Phase 3, New Delhi', 'Modular and loose furniture', 'Offices'],
  ['CSC (Government of India undertaking)', 'New Delhi, Panipat, Kurukshetra, Sohna, Narnaul', 'Interior works and modular furniture at multiple locations', 'Offices'],
  ['CF Global · Sterling Holidays · PVCS', 'Dwarka · Gurgaon · Greater Noida', 'Office interiors and complete office furniture', 'Offices'],
  ['Sheraton Hotel', 'Mauritius', 'Hotel furniture and vanity units', 'Hospitality'],
  ['OYO Homes', 'GK-II, NFC, Jangpura, Sainik Farm, CR Park, Hari Nagar (New Delhi), Hinjewadi (Pune), Lonavla', 'Interiors execution and furniture', 'Hospitality'],
  ['JADOOZ VR Zone', 'Vrindavan', 'Interiors execution with furniture', 'Hospitality'],
  ['Mahagun Mezzaria (awarded by the builder)', 'Noida', '300+ wardrobes', 'Homes'],
  ['Premium home interiors', 'Prateek Edifice & Blossom County (Noida), Gulmohar Enclave (New Delhi)', 'Interiors execution with furniture', 'Homes'],
  ['Builder floors — 4 flats', 'Dwarka, New Delhi', 'Kitchens and wardrobes', 'Homes'],
  ['Premium kitchens, wardrobes and doors', 'Mumbai, Bengaluru, Kanpur, Delhi NCR', 'Modular kitchens, wardrobes and PU-finished doors', 'Homes'],
  ['Mahindra Nestalgia, Towers A & C', 'Pune', 'Painting work', 'Homes'],
  ['CRC The Flagship', '—', 'Framing and cladding work', 'Offices'],
  ['ATS Homekraft', '—', 'Gypsum partitions and wall decoration', 'Homes'],
];

export const categories = [
  ['all', 'All work'], ['kitchens', 'Kitchens'], ['wardrobes', 'Wardrobes'], ['homes', 'Homes'],
  ['offices', 'Offices'], ['hospitality', 'Hospitality'], ['infrastructure', 'Airports & infrastructure'],
];
