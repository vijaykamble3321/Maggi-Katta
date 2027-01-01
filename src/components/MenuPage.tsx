import { useState } from 'react';
import { ArrowLeft, ChevronRight, Leaf, Clock, Zap, Plus, Minus, Send } from 'lucide-react';
import masalaImg from '../assets/images/maggi_masala_big.png';
import menuHeaderBowlImg from '../assets/images/menu-header-bowl.jpg';
import cheeseImg from '../assets/images/maggi_cheese_big.png';
import schezwanImg from '../assets/images/maggi_schezwan_big.png';
import pizzaImg from '../assets/images/pizza.jpg';
import teaImg from '../assets/images/tea.jpg';
import coffeeImg from '../assets/images/coffee.jpg';
import pulaoImg from '../assets/images/pulao.jpg';
import chipsImg from '../assets/images/chips.jpg';
import waterImg from '../assets/images/water.jpg';
import pastaImg from '../assets/images/pasta.jpg';

interface MenuPageProps {
  onBack: () => void;
}

type Category = 'All' | 'Maggi' | 'Pizza' | 'Tea & More';

interface MenuItem {
  name: string;
  price: number;
  category: Exclude<Category, 'All'>;
  image: string;
}

const MENU_ITEMS: MenuItem[] = [
  // Maggi
  { name: 'Plain Maggi', price: 40, category: 'Maggi', image: masalaImg },
  { name: 'Veg Maggi', price: 50, category: 'Maggi', image: masalaImg },
  { name: 'Masala Maggi', price: 60, category: 'Maggi', image: masalaImg },
  { name: 'Pizza Maggi', price: 100, category: 'Maggi', image: cheeseImg },
  { name: 'Cheese Maggi', price: 60, category: 'Maggi', image: cheeseImg },
  { name: 'Butter Maggi', price: 60, category: 'Maggi', image: masalaImg },
  { name: 'Paneer Maggi', price: 60, category: 'Maggi', image: cheeseImg },
  { name: 'Schezwan Maggi', price: 60, category: 'Maggi', image: schezwanImg },
  { name: 'Sweetcorn Maggi', price: 50, category: 'Maggi', image: cheeseImg },
  { name: 'Cheese Corn Maggi', price: 60, category: 'Maggi', image: cheeseImg },
  { name: 'Maggi Katta Special', price: 70, category: 'Maggi', image: schezwanImg },
  { name: 'Chinese Maggi', price: 70, category: 'Maggi', image: schezwanImg },

  // Pizza
  { name: 'Veg Cheese Pizza', price: 120, category: 'Pizza', image: pizzaImg },
  { name: 'Sweetcorn Pizza', price: 120, category: 'Pizza', image: pizzaImg },
  { name: 'Tandoor Paneer Pizza', price: 140, category: 'Pizza', image: pizzaImg },
  { name: 'Paneer Makhani Pizza', price: 150, category: 'Pizza', image: pizzaImg },
  { name: 'Veg BBQ Pizza', price: 160, category: 'Pizza', image: pizzaImg },
  { name: 'Garden Pizza', price: 180, category: 'Pizza', image: pizzaImg },

  // Tea & More
  { name: 'Chaha (Tea)', price: 10, category: 'Tea & More', image: teaImg },
  { name: 'Coffee', price: 20, category: 'Tea & More', image: coffeeImg },
  { name: 'Veg Pulao', price: 60, category: 'Tea & More', image: pulaoImg },
  { name: 'Veg Pasta', price: 70, category: 'Tea & More', image: pastaImg },
  { name: 'Cheese Pasta', price: 70, category: 'Tea & More', image: pastaImg },
  { name: 'Chips', price: 5, category: 'Tea & More', image: chipsImg },
  { name: 'Bisleri', price: 20, category: 'Tea & More', image: waterImg },
];

const CATEGORIES: { label: Category; image: string }[] = [
  { label: 'All', image: masalaImg },
  { label: 'Maggi', image: cheeseImg },
  { label: 'Pizza', image: pizzaImg },
  { label: 'Tea & More', image: teaImg },
];

export function MenuPage({ onBack }: MenuPageProps) {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [cart, setCart] = useState<Record<string, number>>({});
  const [customerPhone, setCustomerPhone] = useState(
    () => (typeof window !== 'undefined' ? localStorage.getItem('mk_user_phone') || '' : '')
  );

  const updateQty = (name: string, delta: number) => {
    setCart((prev) => {
      const nextQty = (prev[name] || 0) + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      }
      return { ...prev, [name]: nextQty };
    });
  };

  const handlePhoneChange = (val: string) => {
    setCustomerPhone(val);
    try {
      localStorage.setItem('mk_user_phone', val);
    } catch {
      // ignore
    }
  };

  const cartItems = MENU_ITEMS.filter((item) => (cart[item.name] || 0) > 0);
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * (cart[item.name] || 0),
    0
  );

  const handleSendWhatsAppOrder = () => {
    const lines = cartItems.map(
      (item) => `• ${item.name} x${cart[item.name]} = ₹${item.price * cart[item.name]}`
    );
    const msg = [
      '🍜 *New Maggi Katta Order*',
      '',
      ...lines,
      '',
      `💰 *Overall Total: ₹${totalAmount}/-*`,
      `📞 *Customer No: ${customerPhone.trim() || 'Not provided'}*`,
    ].join('\n');

    window.open(`https://wa.me/918483022465?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const filteredItems =
    activeCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-neutral-950 text-white pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-5">
        {/* Framed Dark-Gold Header Card */}
        <div className="rounded-3xl bg-gradient-to-br from-neutral-900 via-black to-amber-950/35 border border-amber-500/35 p-4 sm:p-6 shadow-2xl mb-5">
          {/* Top Bar */}
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={onBack}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs sm:text-sm font-medium text-white transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Home
            </button>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/50 px-2.5 py-1 rounded-full">
                <Leaf className="w-3 h-3" />
                Pure Veg
              </span>
              <span className="text-[11px] font-bold bg-red-600 text-white px-3 py-1 rounded-full">
                Zomato
              </span>
            </div>
          </div>

          {/* Hero Header with Bowl */}
          <div className="flex items-center justify-between gap-3">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-white">
                Maggi Katta
                <br />
                Menu
              </h1>
              <p
                style={{ fontFamily: "'Kaushan Script', cursive" }}
                className="text-base sm:text-lg text-amber-400 mt-1"
              >
                Taste the Happiness...
              </p>
            </div>
            <img
              src={menuHeaderBowlImg}
              alt="Maggi Katta Bowl"
              className="w-32 h-32 sm:w-36 sm:h-36 object-cover rounded-2xl shrink-0 mix-blend-lighten"
            />
          </div>

          <div className="flex items-center gap-5 mt-4 pt-3 border-t border-white/10 text-xs text-neutral-300">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              7:00 PM – 2:00 AM
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              Ready in 10 mins
            </span>
          </div>
        </div>

        {/* Category Icon Tabs */}
        <div className="grid grid-cols-4 gap-2.5 mb-5">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.label;
            return (
              <button
                key={cat.label}
                type="button"
                onClick={() => setActiveCategory(cat.label)}
                className={`rounded-2xl py-3 px-2 flex flex-col items-center justify-center gap-2 transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-amber-400 text-neutral-950 border-amber-300 shadow-lg shadow-amber-400/30'
                    : 'bg-neutral-900/90 text-white border-white/10 hover:bg-neutral-800'
                }`}
              >
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="w-12 h-12 rounded-xl object-contain"
                />
                <span className="text-xs font-extrabold leading-none whitespace-nowrap">
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* White Rounded Menu Cards List */}
        <div className="space-y-2.5">
          {filteredItems.map((item) => {
            const qty = cart[item.name] || 0;

            return (
              <div
                key={item.name}
                className="flex items-center justify-between gap-3 rounded-2xl bg-white text-neutral-900 px-3.5 py-2.5 shadow-md transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 rounded-xl object-cover shrink-0 bg-neutral-100"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="w-3.5 h-3.5 rounded-sm border border-emerald-600 flex items-center justify-center shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                      </span>
                      <h2 className="text-sm sm:text-base font-extrabold text-neutral-900 truncate">
                        {item.name}
                      </h2>
                    </div>
                    <span className="text-[11px] font-medium text-neutral-500 pl-5 block">
                      {item.category}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <span className="text-sm sm:text-base font-extrabold text-neutral-900">
                    ₹{item.price}/-
                  </span>

                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => updateQty(item.name, 1)}
                      aria-label={`Add ${item.name}`}
                      className="w-8 h-8 rounded-full bg-amber-400 hover:bg-amber-300 text-neutral-950 flex items-center justify-center shadow-sm cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                    </button>
                  ) : (
                    <div className="flex items-center gap-1.5 bg-neutral-900 text-white rounded-full px-2 py-1">
                      <button
                        type="button"
                        onClick={() => updateQty(item.name, -1)}
                        className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold min-w-[14px] text-center">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.name, 1)}
                        className="w-5 h-5 rounded-full bg-amber-400 text-neutral-950 flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* WhatsApp Order Summary Bar */}
        {cartItems.length > 0 && (
          <div className="mt-5 rounded-2xl bg-neutral-900 border border-amber-400/40 p-4 shadow-2xl space-y-3">
            <div className="flex items-center justify-between text-sm font-bold">
              <span>{cartItems.length} item(s) selected</span>
              <span className="text-amber-400 text-base">Overall Total: ₹{totalAmount}/-</span>
            </div>

            <input
              type="tel"
              value={customerPhone}
              onChange={(e) => handlePhoneChange(e.target.value)}
              placeholder="Enter your mobile number"
              className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-800 border border-white/15 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
            />

            <button
              type="button"
              onClick={handleSendWhatsAppOrder}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:scale-[0.99] text-white text-sm font-extrabold transition-all shadow-lg cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Send Order on WhatsApp (₹{totalAmount}/-)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
