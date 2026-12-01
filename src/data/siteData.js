export const SITE_INFO = {
  brandName: 'Angelic Braids 5D',
  phone: '(410) 598-6572',
  email: 'angelicbraidsd@gmail.com',
  address: '8700 Liberty Plaza #116, Randallstown, MD, 21133',
  instagramUrl: 'https://www.instagram.com/angelicbraid5d/',
  tiktokUrl: 'https://www.tiktok.com/@angelic.braids.5d',
};

export const BANNER_SLIDES = [
  {
    id: 1,
    image: '/images/slider-angelic.jpg',
    alt: 'banner_img1',
    isRightAligned: false,
  },
  {
    id: 2,
    image: '/images/angelic-slider-2.jpg',
    alt: 'banner_img2',
    isRightAligned: true,
  },
];

export const HOME_SERVICES_TOP = [
  {
    title: 'Stich Cornrows',
    price: '$160',
    image: '/images/service-1.png',
  },
  {
    title: 'Small Bohemian Knotless',
    price: '$250 & UP',
    image: '/images/service-2.png',
  },
  {
    title: 'Small Braids',
    price: '$400',
    image: '/images/service-5.png',
  },
  {
    title: 'Medium Knotless',
    price: '180 & UP',
    image: '/images/service-6.png',
  },
];

export const HOME_SERVICES_BOTTOM = [
  {
    title: 'Spring Twists',
    price: '180 & UP',
    image: '/images/service-7.png',
  },
  {
    title: 'Invisible Braids',
    price: '$300 & UP',
    image: '/images/service-8.png',
  },
  {
    title: 'Fluffy Twists',
    price: '$180 & UP',
    image: '/images/service-9.png',
  },
  {
    title: 'Butterfly Locs',
    price: '$220 & UP',
    image: '/images/service-14.png',
  },
];

export const ALL_SERVICES = [
  { id: 1, title: 'Stich Cornrows', price: '$160', category: 'Braids', image: '/images/service-1.png' },
  { id: 2, title: 'Small Bohemian Knotless', price: '$250 & UP', category: 'Knotless', image: '/images/service-2.png' },
  { id: 3, title: 'Bantu Knot', price: '$140 & UP', category: 'Braids', image: '/images/service-3.png' },
  { id: 4, title: 'Small Knotless', price: '$350', category: 'Knotless', image: '/images/service-4.png' },
  { id: 5, title: 'Small Braids', price: '$400', category: 'Braids', image: '/images/service-5.png' },
  { id: 6, title: 'Medium Knotless', price: '180 & UP', category: 'Knotless', image: '/images/service-6.png' },
  { id: 7, title: 'Spring Twists', price: '180 & UP', category: 'Twists', image: '/images/service-7.png' },
  { id: 8, title: 'Invisible Braids', price: '$300 & UP', category: 'Braids', image: '/images/service-8.png' },
  { id: 9, title: 'Fluffy Twists', price: '$180 & UP', category: 'Twists', image: '/images/service-9.png' },
  { id: 10, title: 'Senegalese Twists, Little Princess', price: '$180 & UP', category: 'Twists', image: '/images/service-10.png' },
  { id: 11, title: 'Bohemian Knotless Burst Length', price: '$220 & UP', category: 'Knotless', image: '/images/service-11.png' },
  { id: 12, title: 'Invisible Twist Bantu', price: '$220', category: 'Twists', image: '/images/service-12.png' },
  { id: 13, title: 'Stich Cornrows', price: '$20 A BRAID', category: 'Braids', image: '/images/service-13.png' },
  { id: 14, title: 'Butterfly Locs', price: '$220 & UP', category: 'Locs', image: '/images/service-14.png' },
  { id: 15, title: 'Senegalese Twists', price: '$180 & UP', category: 'Twists', image: '/images/service-15.png' },
  { id: 16, title: 'Soft Locs', price: '$220 - $250', category: 'Locs', image: '/images/service-16.png' },
  { id: 17, title: 'Faux Locs', price: '$200 & UP', category: 'Locs', image: '/images/service-17.png' },
  { id: 18, title: 'Box Braids', price: '$180 & UP', category: 'Braids', image: '/images/service-18.png' },
  { id: 19, title: 'Tribe Braids', price: '$160 & UP', category: 'Braids', image: '/images/service-19.png' },
  { id: 20, title: 'Two Strand Twists', price: '$50 & UP', category: 'Twists', image: '/images/service-20.png' },
];

export const SERVICE_CATEGORIES = ['All', 'Braids', 'Knotless', 'Twists', 'Locs'];

export const ALL_SERVICE_ROWS = [
  ALL_SERVICES.slice(0, 4),
  ALL_SERVICES.slice(4, 8),
  ALL_SERVICES.slice(8, 12),
  ALL_SERVICES.slice(12, 16),
  ALL_SERVICES.slice(16, 20),
];

export const HOME_TESTIMONIALS = [
  {
    id: 1,
    name: 'Alexa M.',
    initials: 'AM',
    service: 'Knotless Braids',
    text: 'Absolutely mesmerizing! Angelic Braids 5D exceeded all expectations. The attention to detail and artistry is unmatched. My braids are not just a hairstyle; they’re a masterpiece. The team’s expertise and warm service make every visit a delight. I’m a customer for life!',
  },
  {
    id: 2,
    name: 'Camila S.',
    initials: 'CS',
    service: 'Bohemian Braids',
    text: 'Awe-inspiring braids! Angelic Braids 5D turned my vision into reality. The team’s skill and dedication shine through in every detail. The variety of styles is impressive, and the results speak for themselves. Professional, friendly, and simply the best. I’m a client for life!',
  },
  {
    id: 3,
    name: 'Maria R.',
    initials: 'MR',
    service: 'Box Braids',
    text: 'Absolutely love my box braids from Angelic Braids 5D! Perfectly done, neat parts, lightweight feel, and the complimentary consultation was so helpful. I get compliments everywhere I go. Highly recommend!',
  },
  {
    id: 4,
    name: 'Olivia T.',
    initials: 'OT',
    service: 'Senegalese Twists',
    text: 'Incredible service! Got my Senegalese twists done here, and they turned out even better than I imagined. Warm atmosphere, meticulous technique, and long-lasting results. Will definitely be back!',
  },
];

export const REVIEWS_LIST = [
  {
    id: 1,
    name: 'Maria Rodriguez',
    initials: 'MR',
    service: 'Box Braids',
    text: 'Absolutely love my box braids from Angelic Braids 5D! Perfectly done, and the consultation was so helpful. Highly recommend!',
  },
  {
    id: 2,
    name: 'Olivia Taylor',
    initials: 'OT',
    service: 'Senegalese Twists',
    text: 'Incredible service! Got my Senegalese twists done here, and they turned out even better than I imagined. Will definitely be back!',
  },
  {
    id: 3,
    name: 'Alicia Martinez',
    initials: 'AM',
    service: 'Butterfly Twists',
    text: 'The team at Angelic Braids 5D is top-notch. I had my butterfly twists done, and they are stunning. Professional, friendly, and skilled!',
  },
  {
    id: 4,
    name: 'Emily Davis',
    initials: 'ED',
    service: 'Fluffy Twists',
    text: 'So happy with my fluffy twists! Angelic Braids 5D truly knows their stuff. Great communication and attention to detail.',
  },
  {
    id: 5,
    name: 'Jessica Williams',
    initials: 'JW',
    service: "Kids' Cornrows",
    text: "Visited Angelic Braids 5D for my son's cornrows, and they did an amazing job. He loves his new look! Highly recommend for kids' styles too.",
  },
  {
    id: 6,
    name: 'Lauren Garcia',
    initials: 'LG',
    service: 'Faux Locs',
    text: 'Exceeded my expectations! Got faux locs done here, and they look so natural. Will definitely be a returning customer.',
  },
];

export const REVIEWS_ROWS = [REVIEWS_LIST.slice(0, 3), REVIEWS_LIST.slice(3, 6)];

export const HOME_GALLERY_IMAGES = [
  { src: '/images/gallery-angelic-1.png', alt: 'project-thumbnail' },
  { src: '/images/gallery-angelic-2.png', alt: 'project-thumbnail' },
  { src: '/images/gallery-angelic-3.png', alt: 'project-thumbnail' },
  { src: '/images/gallery-angelic-4.png', alt: 'project-thumbnail' },
  { src: '/images/gallery-angelic-5.png', alt: 'project-thumbnail' },
];

export const PORTFOLIO_IMAGES = ALL_SERVICES.map((service) => ({
  id: service.id,
  src: service.image,
  alt: `${service.title} — Angelic Braids 5D`,
  title: service.title,
  category: service.category,
}));
