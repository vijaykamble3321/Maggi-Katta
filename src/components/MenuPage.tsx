import { ArrowLeft, MessageCircle, Flame, Sparkles } from 'lucide-react';
import masalaImg from '../assets/images/maggi_masala_big.png';
import cheeseImg from '../assets/images/maggi_cheese_big.png';
import schezwanImg from '../assets/images/maggi_schezwan_big.png';

interface MenuPageProps {
  onBack: () => void;
}

const MENU_ITEMS = [
  {
    name: 'Classic Masala Maggi',
    price: 29,
    tag: 'Signature',
    desc: 'Masala + Veggies + Butter + Magic',
    image: masalaImg,
    accent: 'from-red-500/25 to-amber-500/15',
  },
  {
    name: 'Cheese Corn Maggi',
    price: 49,
    tag: 'Bestseller',
    desc: 'Cheddar + Mozzarella + Oregano + Corn',
    image: cheeseImg,
    accent: 'from-amber-500/25 to-yellow-500/15',
  },
  {
    name: 'Schezwan Fire Maggi',
    price: 39,
    tag: 'Hot & Spicy',
    desc: 'Schezwan + Chilli + Garlic + Capsicum',
    image: schezwanImg,
    accent: 'from-purple-500/25 to-pink-500/15',
  },
  {
    name: 'Butter Tadka Maggi',
    price: 45,
    tag: 'Street Style',
    desc: 'Amul Butter + Roasted Garlic + Coriander',
    image: masalaImg,
    accent: 'from-orange-500/25 to-red-500/15',
  },
  {
    name: 'Peri-Peri Cheese Maggi',
    price: 59,
    tag: 'Chef Special',
    desc: 'Peri-Peri Spice + Double Cheese + Herbs',
    image: cheeseImg,
    accent: 'from-rose-500/25 to-orange-500/15',
  },
  {
    name: 'Double Masala Katta',
    price: 55,
    tag: 'Extra Bold',
    desc: 'Double Masala + Green Chilli + Onion',
    image: schezwanImg,
    accent: 'from-indigo-500/25 to-purple-500/15',
  },
];

export function MenuPage({ onBack }: MenuPageProps) {
  return (
    <div className="min-h-screen bg-neutral-950 text-white pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs sm:text-sm font-medium text-white transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-amber-400">
            <Sparkles className="w-3.5 h-3.5" />
            Freshly Made
          </span>
        </div>

        {/* Header */}
        <div className="mb-7">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Maggi Katta Menu
          </h1>
          <p className="text-xs sm:text-base text-neutral-400 mt-1.5">
            Apna favorite Maggi bowl chunein aur directly WhatsApp par order karein.
          </p>
        </div>

        {/* Menu Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MENU_ITEMS.map((item) => {
            const waText = encodeURIComponent(
              `Hi Maggi Katta! I want to order: ${item.name} (₹${item.price})`
            );
            const waUrl = `https://wa.me/919999999999?text=${waText}`;

            return (
              <div
                key={item.name}
                className={`rounded-3xl bg-gradient-to-br ${item.accent} bg-neutral-900 border border-white/15 p-4 flex flex-col justify-between shadow-xl hover:border-white/30 transition-all`}
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 sm:w-24 sm:h-24 object-contain shrink-0 drop-shadow-xl"
                  />
                  <div className="min-w-0">
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-300 bg-black/30 px-2 py-0.5 rounded-full mb-1">
                      <Flame className="w-3 h-3" />
                      {item.tag}
                    </span>
                    <h2 className="text-base sm:text-lg font-extrabold leading-tight text-white">
                      {item.name}
                    </h2>
                    <p className="text-[11px] sm:text-xs text-white/75 mt-1 leading-snug">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/10">
                  <span className="text-xl font-extrabold text-white">
                    ₹{item.price}
                  </span>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-white text-xs font-bold transition-all shadow-md"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Order Now
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
