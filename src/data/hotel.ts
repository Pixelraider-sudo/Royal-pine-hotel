export const HOTEL = {
  name: 'Royal Pine Cottage Hotel',
  tagline: 'Your Peaceful Escape in the Heart of Ruiru',
  phone: '+254 720 751195',
  phoneRaw: '+254720751195',
  whatsapp: '254720751195',
  email: 'info@royalpinecottage.co.ke',
  address: 'Bamboo Street, Ruiru Sunrise Estate',
  city: 'Ruiru, Kenya',
  checkIn: '2:00 PM',
  checkOut: '11:00 AM',
  rating: 4.2,
  reviewCount: 115,
  startingPrice: 2589,
  currency: 'KSh',
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.4!2d36.96!3d-1.15!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sRuiru+Sunrise+Estate!5e0!3m2!1sen!2ske!4v1',
};

export const AMENITIES = [
  { icon: 'wifi', title: 'Free High-Speed Wi-Fi', desc: 'Stay connected with complimentary fibre broadband throughout the property.' },
  { icon: 'utensils', title: 'Complimentary Breakfast', desc: 'Start each morning with a freshly prepared Kenyan & continental breakfast.' },
  { icon: 'car', title: 'Free Secure Parking', desc: 'Ample secure parking on-site at no extra cost for all guests.' },
  { icon: 'waves', title: 'Swimming Pool', desc: 'Relax and unwind in our pristine outdoor swimming pool.' },
  { icon: 'chef', title: 'Restaurant', desc: 'Enjoy a diverse menu of local and international cuisine at our on-site restaurant.' },
  { icon: 'plane', title: 'Airport Shuttle', desc: 'Convenient airport transfer service to and from JKIA available on request.' },
  { icon: 'dumbbell', title: 'Fitness Center', desc: 'Keep up your workout routine at our well-equipped fitness centre.' },
  { icon: 'paw', title: 'Pet Friendly', desc: 'We welcome well-behaved pets — your furry companions are family too.' },
  { icon: 'baby', title: 'Kid Friendly', desc: 'Family-friendly facilities and activities to keep the little ones happy.' },
  { icon: 'bell', title: 'Room Service', desc: 'In-room dining available throughout the day for your convenience.' },
];

export const ROOMS = [
  {
    id: 'standard',
    name: 'Standard Room',
    desc: 'A cosy, well-appointed room with a comfortable queen bed, en-suite bathroom, and garden view. Perfect for solo travellers or short business stays.',
    price: 2589,
    image: '/images/room-standard.jpg',
    features: ['Queen Bed', 'En-suite Bath', 'Free Wi-Fi', 'TV', 'AC'],
    badge: 'Best Value',
  },
  {
    id: 'deluxe',
    name: 'Deluxe Room',
    desc: 'Elevated comfort with a king-size bed, premium linens, a sitting area, and a tastefully designed bathroom with luxury toiletries.',
    price: 3800,
    image: '/images/room-deluxe.jpg',
    features: ['King Bed', 'Sitting Area', 'Mini-bar', 'Free Wi-Fi', 'AC'],
    badge: 'Popular',
  },
  {
    id: 'executive',
    name: 'Executive Room',
    desc: 'Designed for the discerning traveller — a spacious suite with a dedicated work desk, lounge corner, premium bedding, and forest views.',
    price: 5200,
    image: '/images/room-executive.jpg',
    features: ['King Bed', 'Work Desk', 'Lounge', 'Premium Minibar', 'AC'],
    badge: 'Premium',
  },
  {
    id: 'family',
    name: 'Family Suite',
    desc: 'A generous two-room suite ideal for families, featuring separate sleeping areas, bunk beds for kids, a kitchenette, and a private balcony.',
    price: 6900,
    image: '/images/room-family.jpg',
    features: ['2 Rooms', 'Bunk Beds', 'Kitchenette', 'Balcony', 'AC'],
    badge: 'Family Pick',
  },
];

export const REVIEWS = [
  {
    name: 'James Mwangi',
    avatar: 'JM',
    rating: 5,
    date: 'March 2025',
    text: 'Absolutely wonderful stay. The staff went above and beyond to make us feel at home. The breakfast was delicious and the room was spotlessly clean.',
  },
  {
    name: 'Sarah Odhiambo',
    avatar: 'SO',
    rating: 5,
    date: 'February 2025',
    text: 'Hidden gem! Peaceful, quiet, and very comfortable. The surroundings are beautiful and the hotel has a homely feel despite being well-equipped.',
  },
  {
    name: 'Peter Kimani',
    avatar: 'PK',
    rating: 4,
    date: 'January 2025',
    text: 'Great value for money. Clean rooms, friendly staff, and the location is very convenient — close to Thika Road and Ruiru town. Will definitely be back.',
  },
  {
    name: 'Grace Njoroge',
    avatar: 'GN',
    rating: 5,
    date: 'December 2024',
    text: 'We hosted our company retreat here and everything was perfect. The conference facilities, food, and accommodation exceeded our expectations.',
  },
  {
    name: 'David Otieno',
    avatar: 'DO',
    rating: 4,
    date: 'November 2024',
    text: 'Peaceful environment, secure parking, and very attentive staff. The pool area is lovely in the evenings. Highly recommend for a weekend escape.',
  },
];

export const ATTRACTIONS = [
  { name: 'Ruiru Town Centre', distance: '1.5 km', desc: 'Shopping, markets, and local eateries within easy reach.', icon: 'building' },
  { name: 'Zetech University', distance: '2 km', desc: 'Leading Kenyan university campus nearby.', icon: 'graduation' },
  { name: 'Thika Superhighway', distance: '0.8 km', desc: 'Fast access to Nairobi CBD and beyond.', icon: 'road' },
  { name: 'Garden City Mall', distance: '12 km', desc: 'Premier shopping and entertainment destination.', icon: 'shopping' },
  { name: 'Ruiru Sports Club', distance: '1.2 km', desc: 'Golf course, tennis, and recreation facilities.', icon: 'trophy' },
  { name: 'Jomo Kenyatta Airport', distance: '28 km', desc: 'JKIA accessible via Thika Road in ~35 minutes.', icon: 'plane' },
];

export const STATS = [
  { value: 4.2, label: 'Google Rating', suffix: '/5' },
  { value: 115, label: 'Guest Reviews', suffix: '+' },
  { value: 10, label: 'Years of Service', suffix: '+' },
  { value: 98, label: 'Satisfaction Rate', suffix: '%' },
];

export const WHY_US = [
  { icon: 'leaf', title: 'Peaceful Environment', desc: 'Escape the city noise in our tranquil garden setting in Ruiru Sunrise Estate.' },
  { icon: 'gem', title: 'Affordable Luxury', desc: 'Premium comfort and service starting from just KSh 2,589 per night.' },
  { icon: 'heart', title: 'Warm Kenyan Hospitality', desc: 'Our team treats every guest like family — genuine, attentive, and welcoming.' },
  { icon: 'shield', title: 'Secure Parking', desc: '24-hour guarded parking for complete peace of mind throughout your stay.' },
  { icon: 'briefcase', title: 'Business & Family Ready', desc: 'Conference facilities, fast Wi-Fi, and family suites for every need.' },
  { icon: 'map', title: 'Excellent Location', desc: 'Minutes from Thika Road, Ruiru town, and easy access to Nairobi.' },
  { icon: 'wifi', title: 'High-Speed Internet', desc: 'Reliable fibre broadband keeps you connected whether working or streaming.' },
  { icon: 'utensils', title: 'Restaurant & Breakfast', desc: 'Fresh meals prepared daily — from hearty Kenyan breakfasts to dinner.' },
];
