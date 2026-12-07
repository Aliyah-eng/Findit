import { Coordinates, PlaceCategory } from '@/types';

export interface RealPlaceEntry {
  id: string;
  name: string;
  category: PlaceCategory;
  lat: number;
  lng: number;
  address: string;
  city: string;
  rating: number;
  reviewCount: number;
  openingHours: string;
  phone?: string;
  website?: string;
  brand?: string;
  tags: string[];
}

export interface CityHub {
  name: string;
  aliases: string[];
  lat: number;
  lng: number;
  label: string;
}

export const CITY_HUBS: CityHub[] = [
  { name: 'Abeokuta', aliases: ['abeokuta', 'abk', 'panseke', 'oke ilewo', 'oke-ilewo', 'kuto', 'adatan', 'lafenwa', 'idi aba', 'lantoro', 'ita oshin', 'obantoko', 'funaab'], lat: 7.1475, lng: 3.3619, label: 'Abeokuta, Ogun State' },
  { name: 'Panseke', aliases: ['panseke'], lat: 7.1394, lng: 3.3372, label: 'Panseke, Abeokuta' },
  { name: 'Oke-Ilewo', aliases: ['oke ilewo', 'oke-ilewo'], lat: 7.1422, lng: 3.3401, label: 'Oke-Ilewo, Abeokuta' },
  { name: 'Kuto', aliases: ['kuto'], lat: 7.1444, lng: 3.3471, label: 'Kuto, Abeokuta' },
  { name: 'Adatan', aliases: ['adatan'], lat: 7.1636, lng: 3.3617, label: 'Adatan, Abeokuta' },
  { name: 'Lafenwa', aliases: ['lafenwa'], lat: 7.1528, lng: 3.3210, label: 'Lafenwa, Abeokuta' },
  { name: 'Ibadan', aliases: ['ibadan', 'bodija', 'dugbe', 'ring road', 'challenge', 'akobo', 'iwo road', 'mokola', 'samonda', 'agbowo', 'jericho', 'apata', 'oluyole'], lat: 7.3775, lng: 3.9470, label: 'Ibadan, Oyo State' },
  { name: 'Bodija', aliases: ['bodija'], lat: 7.4237, lng: 3.9135, label: 'Bodija, Ibadan' },
  { name: 'Dugbe', aliases: ['dugbe'], lat: 7.3879, lng: 3.8797, label: 'Dugbe, Ibadan' },
  { name: 'Ring Road', aliases: ['ring road'], lat: 7.3627, lng: 3.8648, label: 'Ring Road, Ibadan' },
  { name: 'Akobo', aliases: ['akobo'], lat: 7.4314, lng: 3.9412, label: 'Akobo, Ibadan' },
  { name: 'Challenge', aliases: ['challenge'], lat: 7.3455, lng: 3.8768, label: 'Challenge, Ibadan' },
  { name: 'Lagos', aliases: ['lagos', 'ikeja', 'lekki', 'victoria island', 'vi', 'surulere', 'yaba', 'ajah', 'festac', 'oshodi', 'maryland', 'ikoyi', 'egbeda'], lat: 6.5244, lng: 3.3792, label: 'Lagos, Lagos State' },
  { name: 'Ikeja', aliases: ['ikeja', 'alausa'], lat: 6.6018, lng: 3.3515, label: 'Ikeja, Lagos' },
  { name: 'Lekki', aliases: ['lekki'], lat: 6.4474, lng: 3.4723, label: 'Lekki Phase 1, Lagos' },
  { name: 'Abuja', aliases: ['abuja', 'wuse', 'garki', 'maitama', 'jabi', 'gwarinpa', 'asokoro'], lat: 9.0765, lng: 7.3986, label: 'Abuja, FCT' },
  { name: 'Port Harcourt', aliases: ['port harcourt', 'ph', 'portharcourt'], lat: 4.8156, lng: 7.0498, label: 'Port Harcourt, Rivers' },
  { name: 'Ilorin', aliases: ['ilorin'], lat: 8.4966, lng: 4.5421, label: 'Ilorin, Kwara' },
  { name: 'Akure', aliases: ['akure'], lat: 7.2571, lng: 5.2058, label: 'Akure, Ondo' },
  { name: 'Osogbo', aliases: ['osogbo', 'oshogbo'], lat: 7.7827, lng: 4.5418, label: 'Osogbo, Osun' },
  { name: 'Benin City', aliases: ['benin', 'benin city'], lat: 6.3350, lng: 5.6037, label: 'Benin City, Edo' },
  { name: 'Sagamu', aliases: ['sagamu', 'shagamu'], lat: 6.8485, lng: 3.6463, label: 'Sagamu, Ogun' },
  { name: 'Ijebu Ode', aliases: ['ijebu ode', 'ijebu'], lat: 6.8194, lng: 3.9173, label: 'Ijebu Ode, Ogun' },
  { name: 'Ogbomoso', aliases: ['ogbomoso', 'ogbomosho'], lat: 8.1333, lng: 4.2500, label: 'Ogbomoso, Oyo' },
  { name: 'London', aliases: ['london'], lat: 51.5074, lng: -0.1278, label: 'London, UK' },
  { name: 'New York', aliases: ['new york', 'nyc'], lat: 40.7128, lng: -74.0060, label: 'New York, USA' },
];

export const REAL_PLACES_DIRECTORY: RealPlaceEntry[] = [
  // ==================== ABEOKUTA, OGUN STATE ====================
  {
    id: 'real-abk-justrite-panseke',
    name: 'Justrite Superstore (Panseke)',
    category: 'shop',
    lat: 7.1394,
    lng: 3.3372,
    address: 'Panseke Road, Abeokuta, Ogun State',
    city: 'Abeokuta',
    rating: 4.6,
    reviewCount: 1420,
    openingHours: 'Open · 8:00 AM - 9:00 PM',
    phone: '+234 800 587 8748',
    website: 'https://justritesuperstore.com',
    brand: 'Justrite',
    tags: ['Superstore', 'Groceries', 'Mart', 'Bakery', 'Panseke'],
  },
  {
    id: 'real-abk-justrite-adatan',
    name: 'Justrite Superstore (Adatan)',
    category: 'shop',
    lat: 7.1636,
    lng: 3.3617,
    address: 'Adatan Car Wash Road, Abeokuta, Ogun State',
    city: 'Abeokuta',
    rating: 4.5,
    reviewCount: 980,
    openingHours: 'Open · 8:00 AM - 9:00 PM',
    phone: '+234 800 587 8748',
    website: 'https://justritesuperstore.com',
    brand: 'Justrite',
    tags: ['Supermarket', 'Mart', 'Household Goods', 'Adatan'],
  },
  {
    id: 'real-abk-justrite-lafenwa',
    name: 'Justrite Superstore (Lafenwa)',
    category: 'shop',
    lat: 7.1528,
    lng: 3.3210,
    address: 'Lafenwa-Ayetoro Road, Abeokuta, Ogun State',
    city: 'Abeokuta',
    rating: 4.4,
    reviewCount: 740,
    openingHours: 'Open · 8:00 AM - 9:00 PM',
    brand: 'Justrite',
    tags: ['Superstore', 'Provisions', 'Mart', 'Lafenwa'],
  },
  {
    id: 'real-abk-kuto-market',
    name: 'Kuto Market & Shopping Complex',
    category: 'kiosk_market',
    lat: 7.1444,
    lng: 3.3471,
    address: 'Kuto Roundabout, Abeokuta, Ogun State',
    city: 'Abeokuta',
    rating: 4.3,
    reviewCount: 2150,
    openingHours: 'Open · 6:30 AM - 7:30 PM',
    tags: ['Market', 'Provisions', 'Fresh Produce', 'Shops', 'Kuto'],
  },
  {
    id: 'real-abk-panseke-market',
    name: 'Panseke Market & Shops',
    category: 'kiosk_market',
    lat: 7.1387,
    lng: 3.3358,
    address: 'Panseke, Abeokuta, Ogun State',
    city: 'Abeokuta',
    rating: 4.2,
    reviewCount: 1120,
    openingHours: 'Open · 7:00 AM - 8:00 PM',
    tags: ['Market', 'Stores', 'POS', 'Clothing', 'Foodstuffs'],
  },
  {
    id: 'real-abk-itoku-market',
    name: 'Itoku Adire & Textile Market',
    category: 'shop',
    lat: 7.1578,
    lng: 3.3422,
    address: 'Itoku, Abeokuta, Ogun State',
    city: 'Abeokuta',
    rating: 4.5,
    reviewCount: 1840,
    openingHours: 'Open · 7:30 AM - 6:30 PM',
    tags: ['Adire', 'Fabrics', 'Wholesale Shops', 'Itoku'],
  },
  {
    id: 'real-abk-opic-plaza',
    name: 'OPIC Plaza & Shopping Complex (Oke-Ilewo)',
    category: 'shop',
    lat: 7.1422,
    lng: 3.3401,
    address: 'Ibrahim Babangida Boulevard, Oke-Ilewo, Abeokuta',
    city: 'Abeokuta',
    rating: 4.4,
    reviewCount: 640,
    openingHours: 'Open · 8:00 AM - 8:00 PM',
    tags: ['Shopping Plaza', 'Boutiques', 'Offices', 'Oke-Ilewo'],
  },
  {
    id: 'real-abk-oopl',
    name: 'Olusegun Obasanjo Presidential Library (OOPL) & Mall',
    category: 'shop',
    lat: 7.1292,
    lng: 3.3563,
    address: 'Presidential Boulevard, Oke-Mosan, Abeokuta',
    city: 'Abeokuta',
    rating: 4.7,
    reviewCount: 3420,
    openingHours: 'Open · 9:00 AM - 6:00 PM',
    tags: ['Mall', 'Cinema', 'Restaurant', 'Museum', 'Oke-Mosan'],
  },
  {
    id: 'real-abk-medplus-okeilewo',
    name: 'Medplus Pharmacy (Oke-Ilewo)',
    category: 'pharmacy',
    lat: 7.1425,
    lng: 3.3407,
    address: 'Oke-Ilewo, Abeokuta, Ogun State',
    city: 'Abeokuta',
    rating: 4.6,
    reviewCount: 310,
    openingHours: 'Open · 8:00 AM - 9:30 PM',
    brand: 'Medplus',
    tags: ['Pharmacy', 'Chemist', 'Prescriptions', 'Cosmetics'],
  },
  {
    id: 'real-abk-chicken-republic',
    name: 'Chicken Republic (Oke-Ilewo / Panseke)',
    category: 'restaurant',
    lat: 7.1408,
    lng: 3.3396,
    address: 'Quarry / Panseke Rd, Oke-Ilewo, Abeokuta',
    city: 'Abeokuta',
    rating: 4.4,
    reviewCount: 1290,
    openingHours: 'Open · 8:00 AM - 10:00 PM',
    brand: 'Chicken Republic',
    tags: ['Fast Food', 'Jollof Rice', 'Crispy Chicken', 'Restaurant'],
  },
  {
    id: 'real-abk-sweet-sensation',
    name: 'Sweet Sensation & Grill (Oke-Ilewo)',
    category: 'restaurant',
    lat: 7.1415,
    lng: 3.3412,
    address: 'Oke-Ilewo Commercial Way, Abeokuta',
    city: 'Abeokuta',
    rating: 4.3,
    reviewCount: 540,
    openingHours: 'Open · 8:00 AM - 9:30 PM',
    tags: ['Eatery', 'Meat Pie', 'Amala', 'Fried Rice'],
  },
  {
    id: 'real-abk-gtb-okeilewo',
    name: 'GTBank & 24/7 ATM Gallery (Oke-Ilewo)',
    category: 'atm',
    lat: 7.1428,
    lng: 3.3398,
    address: 'Lalubu Street, Oke-Ilewo, Abeokuta',
    city: 'Abeokuta',
    rating: 4.2,
    reviewCount: 410,
    openingHours: 'Open 24 Hours (ATM)',
    brand: 'GTBank',
    tags: ['ATM', 'Bank', 'Cash Withdrawal'],
  },
  {
    id: 'real-abk-fmc-idiaba',
    name: 'Federal Medical Centre (FMC) Idi-Aba',
    category: 'hospital',
    lat: 7.1419,
    lng: 3.3812,
    address: 'Bisi Onabanjo Way, Idi-Aba, Abeokuta',
    city: 'Abeokuta',
    rating: 4.3,
    reviewCount: 890,
    openingHours: 'Open 24 Hours (Emergency)',
    tags: ['Hospital', 'Emergency', 'Clinic', 'Idi-Aba'],
  },
  {
    id: 'real-abk-sacred-heart',
    name: 'Sacred Heart Hospital (Lantoro)',
    category: 'hospital',
    lat: 7.1563,
    lng: 3.3489,
    address: 'Lantoro Road, Abeokuta, Ogun State',
    city: 'Abeokuta',
    rating: 4.5,
    reviewCount: 620,
    openingHours: 'Open 24 Hours',
    tags: ['Hospital', 'Maternity', 'Dental', 'Eye Clinic'],
  },
  {
    id: 'real-abk-bovas-kuto',
    name: 'Bovas Filling Station (Kuto)',
    category: 'gas_station',
    lat: 7.1458,
    lng: 3.3462,
    address: 'Kuto-Mosan Road, Abeokuta',
    city: 'Abeokuta',
    rating: 4.4,
    reviewCount: 380,
    openingHours: 'Open · 6:00 AM - 10:00 PM',
    brand: 'Bovas',
    tags: ['Fuel Station', 'Petrol', 'Diesel'],
  },

  // ==================== IBADAN, OYO STATE ====================
  {
    id: 'real-ibd-palms-mall',
    name: 'The Palms Shopping Mall (Shoprite Ring Road)',
    category: 'shop',
    lat: 7.3627,
    lng: 3.8648,
    address: 'MKO Abiola Way (Ring Road), Ibadan',
    city: 'Ibadan',
    rating: 4.6,
    reviewCount: 5400,
    openingHours: 'Open · 9:00 AM - 9:00 PM',
    brand: 'Shoprite',
    tags: ['Shopping Mall', 'Shoprite', 'Cinema', 'Supermarket', 'Mart'],
  },
  {
    id: 'real-ibd-heritage-mall',
    name: 'Heritage Mall & Cocoa Mall (Shoprite Dugbe)',
    category: 'shop',
    lat: 7.3879,
    lng: 3.8797,
    address: 'Dugbe Commercial Area, Ibadan',
    city: 'Ibadan',
    rating: 4.5,
    reviewCount: 4100,
    openingHours: 'Open · 9:00 AM - 8:30 PM',
    brand: 'Shoprite',
    tags: ['Shopping Mall', 'Supermarket', 'Electronics', 'Dugbe'],
  },
  {
    id: 'real-ibd-ventura-mall',
    name: 'Ventura Mall & Filmhouse (Samonda)',
    category: 'shop',
    lat: 7.4201,
    lng: 3.8965,
    address: 'Sango-UI Road, Samonda, Ibadan',
    city: 'Ibadan',
    rating: 4.5,
    reviewCount: 2890,
    openingHours: 'Open · 9:00 AM - 10:00 PM',
    tags: ['Mall', 'Arcade', 'Cinema', 'Shops', 'Samonda'],
  },
  {
    id: 'real-ibd-foodco-bodija',
    name: 'FoodCo Supermarket & Mart (Bodija)',
    category: 'shop',
    lat: 7.4237,
    lng: 3.9135,
    address: 'Awolowo Avenue, Old Bodija, Ibadan',
    city: 'Ibadan',
    rating: 4.6,
    reviewCount: 2350,
    openingHours: 'Open · 8:00 AM - 9:30 PM',
    brand: 'FoodCo',
    tags: ['Supermarket', 'Mart', 'Bakery', 'Fast Food', 'Bodija'],
  },
  {
    id: 'real-ibd-foodco-ringroad',
    name: 'FoodCo Supermarket & Pharmacy (Ring Road)',
    category: 'shop',
    lat: 7.3672,
    lng: 3.8689,
    address: 'Adeoyo / Ring Road, Ibadan',
    city: 'Ibadan',
    rating: 4.5,
    reviewCount: 1890,
    openingHours: 'Open · 8:00 AM - 9:30 PM',
    brand: 'FoodCo',
    tags: ['Supermarket', 'Pharmacy', 'Bakery', 'Ring Road'],
  },
  {
    id: 'real-ibd-foodco-akobo',
    name: 'FoodCo Supermarket & Mall (Akobo)',
    category: 'shop',
    lat: 7.4314,
    lng: 3.9412,
    address: 'General Gas Road, Akobo, Ibadan',
    city: 'Ibadan',
    rating: 4.6,
    reviewCount: 1640,
    openingHours: 'Open · 8:00 AM - 9:30 PM',
    brand: 'FoodCo',
    tags: ['Supermarket', 'Mart', 'Electronics', 'Akobo'],
  },
  {
    id: 'real-ibd-foodco-jericho',
    name: 'FoodCo Supermarket (Jericho)',
    category: 'shop',
    lat: 7.3921,
    lng: 3.8643,
    address: 'Magazine Road, Jericho, Ibadan',
    city: 'Ibadan',
    rating: 4.5,
    reviewCount: 1410,
    openingHours: 'Open · 8:00 AM - 9:30 PM',
    brand: 'FoodCo',
    tags: ['Supermarket', 'Groceries', 'Mart', 'Jericho'],
  },
  {
    id: 'real-ibd-ace-bodija',
    name: 'Ace Supermarket & Mall (Bodija)',
    category: 'shop',
    lat: 7.4184,
    lng: 3.9102,
    address: 'Awolowo Way, Bodija, Ibadan',
    city: 'Ibadan',
    rating: 4.5,
    reviewCount: 1920,
    openingHours: 'Open · 8:00 AM - 9:30 PM',
    brand: 'Ace Mall',
    tags: ['Supermarket', 'Cinema', 'Department Store', 'Mart'],
  },
  {
    id: 'real-ibd-feedwell-challenge',
    name: 'Feedwell Supermarket & Mart (Challenge)',
    category: 'shop',
    lat: 7.3455,
    lng: 3.8768,
    address: 'Challenge Junction, Ibadan',
    city: 'Ibadan',
    rating: 4.3,
    reviewCount: 870,
    openingHours: 'Open · 8:00 AM - 9:00 PM',
    tags: ['Supermarket', 'Mart', 'Provisions', 'Challenge'],
  },
  {
    id: 'real-ibd-bodija-market',
    name: 'Bodija International Market',
    category: 'kiosk_market',
    lat: 7.4352,
    lng: 3.9154,
    address: 'Bodija Market Road, Ibadan',
    city: 'Ibadan',
    rating: 4.3,
    reviewCount: 3800,
    openingHours: 'Open · 6:30 AM - 7:30 PM',
    tags: ['Market', 'Wholesale', 'Provisions', 'Foodstuffs'],
  },
  {
    id: 'real-ibd-uch',
    name: 'University College Hospital (UCH)',
    category: 'hospital',
    lat: 7.4017,
    lng: 3.9019,
    address: 'Queen Elizabeth II Road, Ibadan',
    city: 'Ibadan',
    rating: 4.4,
    reviewCount: 2100,
    openingHours: 'Open 24 Hours',
    brand: 'UCH',
    tags: ['Hospital', 'Emergency', 'Teaching Hospital'],
  },
  {
    id: 'real-ibd-medplus-bodija',
    name: 'Medplus Pharmacy (Bodija)',
    category: 'pharmacy',
    lat: 7.4222,
    lng: 3.9128,
    address: 'Awolowo Avenue, Bodija, Ibadan',
    city: 'Ibadan',
    rating: 4.6,
    reviewCount: 410,
    openingHours: 'Open · 8:00 AM - 9:30 PM',
    brand: 'Medplus',
    tags: ['Pharmacy', 'Chemist', 'Health', 'Wellness'],
  },
  {
    id: 'real-ibd-amala-skye',
    name: 'Amala Skye & Buka (Bodija)',
    category: 'restaurant',
    lat: 7.4208,
    lng: 3.9114,
    address: 'Oyo Road / Bodija, Ibadan',
    city: 'Ibadan',
    rating: 4.7,
    reviewCount: 2450,
    openingHours: 'Open · 9:00 AM - 8:30 PM',
    tags: ['Amala', 'Ewedu', 'Gbegiri', 'Buka', 'Local Food'],
  },
  {
    id: 'real-ibd-chicken-republic',
    name: 'Chicken Republic (Ring Road)',
    category: 'restaurant',
    lat: 7.3654,
    lng: 3.8673,
    address: 'Ring Road, Ibadan',
    city: 'Ibadan',
    rating: 4.4,
    reviewCount: 1620,
    openingHours: 'Open · 8:00 AM - 10:00 PM',
    brand: 'Chicken Republic',
    tags: ['Chicken', 'Jollof', 'Fast Food'],
  },
  {
    id: 'real-ibd-total-dugbe',
    name: 'TotalEnergies Service Station (Dugbe)',
    category: 'gas_station',
    lat: 7.3865,
    lng: 3.8770,
    address: 'Fajuyi Road, Dugbe, Ibadan',
    city: 'Ibadan',
    rating: 4.3,
    reviewCount: 480,
    openingHours: 'Open · 6:00 AM - 10:00 PM',
    brand: 'TotalEnergies',
    tags: ['Fuel', 'Petrol', 'Mart', 'POS'],
  },

  // ==================== LAGOS & ABUJA MAJOR STORES & MALLS ====================
  {
    id: 'real-lag-icm',
    name: 'Ikeja City Mall (Shoprite Alausa)',
    category: 'shop',
    lat: 6.6143,
    lng: 3.3581,
    address: 'Obafemi Awolowo Way, Alausa, Ikeja, Lagos',
    city: 'Lagos',
    rating: 4.7,
    reviewCount: 12400,
    openingHours: 'Open · 9:00 AM - 9:00 PM',
    brand: 'Shoprite',
    tags: ['Mall', 'Shoprite', 'Supermarket', 'Stores', 'Ikeja'],
  },
  {
    id: 'real-lag-jendol',
    name: 'Jendol Superstore (Egbeda)',
    category: 'shop',
    lat: 6.6056,
    lng: 3.2981,
    address: 'Idimu-Egbeda Road, Lagos',
    city: 'Lagos',
    rating: 4.5,
    reviewCount: 3100,
    openingHours: 'Open · 8:00 AM - 9:30 PM',
    brand: 'Jendol',
    tags: ['Superstore', 'Mart', 'Groceries', 'Wholesale'],
  },
  {
    id: 'real-lag-bokku',
    name: 'Bokku Mart (Ikeja)',
    category: 'shop',
    lat: 6.6018,
    lng: 3.3515,
    address: 'Allen Avenue, Ikeja, Lagos',
    city: 'Lagos',
    rating: 4.4,
    reviewCount: 820,
    openingHours: 'Open · 8:00 AM - 9:00 PM',
    brand: 'Bokku Mart',
    tags: ['Mart', 'Grocery', 'Discount Store', 'Bread'],
  },
  {
    id: 'real-lag-ebeano-lekki',
    name: 'Prince Ebeano Supermarket (Lekki Phase 1)',
    category: 'shop',
    lat: 6.4474,
    lng: 3.4723,
    address: 'Admiralty Way, Lekki Phase 1, Lagos',
    city: 'Lagos',
    rating: 4.6,
    reviewCount: 4700,
    openingHours: 'Open · 8:00 AM - 10:00 PM',
    brand: 'Ebeano',
    tags: ['Supermarket', 'Bakery', 'Mart', 'Lekki'],
  },
  {
    id: 'real-lag-hubmart-vi',
    name: 'Hubmart Stores (Victoria Island)',
    category: 'shop',
    lat: 6.4318,
    lng: 3.4216,
    address: 'Adeola Odeku Street, Victoria Island, Lagos',
    city: 'Lagos',
    rating: 4.5,
    reviewCount: 2210,
    openingHours: 'Open · 8:00 AM - 9:30 PM',
    brand: 'Hubmart',
    tags: ['Store', 'Supermarket', 'Mart', 'Victoria Island'],
  },
  {
    id: 'real-abj-jabi-mall',
    name: 'Jabi Lake Mall (Shoprite)',
    category: 'shop',
    lat: 9.0761,
    lng: 7.4253,
    address: 'Bala Sokoto Way, Jabi, Abuja',
    city: 'Abuja',
    rating: 4.7,
    reviewCount: 8900,
    openingHours: 'Open · 9:00 AM - 9:00 PM',
    brand: 'Shoprite',
    tags: ['Shopping Mall', 'Shoprite', 'Lake', 'Stores', 'Abuja'],
  },
  {
    id: 'real-abj-next-cash',
    name: 'NEXT Cash and Carry Superstore',
    category: 'shop',
    lat: 9.0867,
    lng: 7.4218,
    address: 'Ahmadu Bello Way, Kado, Abuja',
    city: 'Abuja',
    rating: 4.6,
    reviewCount: 5300,
    openingHours: 'Open · 8:30 AM - 9:00 PM',
    tags: ['Superstore', 'Wholesale', 'Electronics', 'Mart'],
  },
  {
    id: 'real-abj-hmedix',
    name: 'H-Medix Pharmacy & Supermarket (Wuse II)',
    category: 'pharmacy',
    lat: 9.0789,
    lng: 7.4743,
    address: 'Adetokunbo Ademola Crescent, Wuse II, Abuja',
    city: 'Abuja',
    rating: 4.6,
    reviewCount: 2450,
    openingHours: 'Open · 8:00 AM - 10:30 PM',
    brand: 'H-Medix',
    tags: ['Pharmacy', 'Supermarket', 'Mart', 'Wuse II'],
  },
];

export interface ParsedSearchTarget {
  cleanQuery: string;
  targetCity?: CityHub;
  locationPhrase?: string;
}

export function parseCrossCityQuery(rawQuery: string): ParsedSearchTarget {
  const trimmed = rawQuery.trim();
  if (!trimmed) return { cleanQuery: '' };

  const lower = trimmed.toLowerCase();

  const prepMatch = trimmed.match(/^(.+?)\s+(?:in|at|near|around)\s+([a-zA-Z\s,-]+)$/i);
  if (prepMatch) {
    const itemPart = prepMatch[1].trim();
    const locPart = prepMatch[2].trim();
    const matchedHub = CITY_HUBS.find((hub) =>
      hub.aliases.some((alias) => locPart.toLowerCase().includes(alias))
    );
    return {
      cleanQuery: itemPart,
      targetCity: matchedHub,
      locationPhrase: locPart,
    };
  }

  const allAliasEntries: Array<{ alias: string; hub: CityHub }> = [];
  CITY_HUBS.forEach((hub) => {
    hub.aliases.forEach((alias) => {
      allAliasEntries.push({ alias, hub });
    });
  });
  allAliasEntries.sort((a, b) => b.alias.length - a.alias.length);

  for (const { alias, hub } of allAliasEntries) {
    const wordRegex = new RegExp(`\\b${alias.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')}\\b`, 'i');
    if (wordRegex.test(lower)) {
      const stripped = trimmed.replace(wordRegex, '').replace(/\s+/g, ' ').trim();
      return {
        cleanQuery: stripped,
        targetCity: hub,
        locationPhrase: hub.label,
      };
    }
  }

  return { cleanQuery: trimmed };
}

export function buildGoogleMapsPlaceUrl(place: { name: string; address: string; lat: number; lng: number }): string {
  const queryText = place.address ? `${place.name}, ${place.address}` : `${place.lat},${place.lng}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(queryText)}`;
}

export function buildGoogleMapsDirectionsUrl(
  origin: Coordinates,
  dest: { lat: number; lng: number; name?: string },
  mode: 'walking' | 'driving' = 'walking'
): string {
  return `https://www.google.com/maps/dir/?api=1&origin=${origin.lat},${origin.lng}&destination=${dest.lat},${dest.lng}&travelmode=${mode}`;
}
