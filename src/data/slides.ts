export interface MaggiSlide {
  id: 'masala' | 'cheese' | 'schezwan';
  variant: string;
  spec: string;
  price: string;
  bgColor: string;
  accentColor: string;
  label: string;
  smallImage: string;
  bigImage: string;
}

export const SLIDES: MaggiSlide[] = [
  {
    id: 'masala',
    variant: 'Masala',
    spec: 'Masala + Veggies + Butter + Magic',
    price: '₹29',
    bgColor: '#C83E3B',
    accentColor: '#FFE3DC',
    label: 'Masala Maggi noodle bowl',
    smallImage: '/src/assets/images/maggi_masala_small.png',
    bigImage: '/src/assets/images/maggi_masala_big.png',
  },
  {
    id: 'cheese',
    variant: 'Cheese',
    spec: 'Cheddar + Mozzarella + Oregano + Corn',
    price: '₹49',
    bgColor: '#D9822B',
    accentColor: '#FFF4EA',
    label: 'Cheese Maggi noodle bowl',
    smallImage: '/src/assets/images/maggi_cheese_small.png',
    bigImage: '/src/assets/images/maggi_cheese_big.png',
  },
  {
    id: 'schezwan',
    variant: 'Schezwan',
    spec: 'Schezwan + Chilli + Garlic + Capsicum',
    price: '₹39',
    bgColor: '#7C5CBF',
    accentColor: '#F3ECFF',
    label: 'Schezwan Maggi noodle bowl',
    smallImage: '/src/assets/images/maggi_schezwan_small.png',
    bigImage: '/src/assets/images/maggi_schezwan_big.png',
  },
];

export const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'Story', href: '#story' },
  { label: 'Visit', href: '#visit' },
  { label: 'Order', href: '#order' },
] as const;

export const PILLS = ['2-Min Fresh', 'Hot & Spicy'] as const;

export const HERO_COPY = {
  brand: 'Maggi Katta',
  titlePrefix: 'Maggi Bowl /',
  wordTop: 'Maggi',
  wordBottom: 'Katta',
  paragraph:
    'We craft steaming 2-minute bowls with bold Indian masala, melted cheese, and fresh veggies — because better cravings taste amazing.',
  backLabel: 'Back',
  ctaLabel: 'Order Now',
} as const;
