import { ArrowLeft } from 'lucide-react';
import storyVideo from '../assets/video/Agent Video - Photorealistic live-action footage, single continuous take, no cuts, shot on a full-fr.mp4';
import masalaImg from '../assets/images/maggi_masala_big.png';
import cheeseImg from '../assets/images/maggi_cheese_big.png';
import schezwanImg from '../assets/images/maggi_schezwan_big.png';

interface StoryPageProps {
  onBack: () => void;
}

const GALLERY_ITEMS = [
  {
    src: masalaImg,
    title: 'Classic Masala',
    tag: 'Signature',
  },
  {
    src: cheeseImg,
    title: 'Melted Cheese',
    tag: 'Bestseller',
  },
  {
    src: schezwanImg,
    title: 'Schezwan Fire',
    tag: 'Spicy',
  },
];

export function StoryPage({ onBack }: StoryPageProps) {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* Full-bleed Hero Video Section */}
      <section className="relative w-full h-[85svh] sm:h-[90svh] overflow-hidden bg-black">
        <video
          src={storyVideo}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Subtle dark gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/50" />



        {/* Overlaid Hero Headline (Bottom-Left) */}
        <div className="absolute inset-x-0 bottom-0 z-10 max-w-6xl mx-auto px-4 sm:px-8 pb-8 sm:pb-12">
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-[1.08]">
            Steaming bowls.
            <br />
            Katta moments.
          </h1>
          <p className="text-xs sm:text-base text-white/80 mt-3 max-w-md leading-relaxed">
            Late-night cravings, bold Indian masala, and fresh veggies — crafted hot in 2 minutes.
          </p>
        </div>
      </section>

      {/* Compact Signature Bowls Strip Below */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400 mb-4">
          Signature Bowls
        </h2>

        <div className="grid grid-cols-3 gap-3 sm:gap-5">
          {GALLERY_ITEMS.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 p-3 sm:p-5 flex flex-col items-center text-center transition-all"
            >
              <img
                src={item.src}
                alt={item.title}
                className="w-16 h-16 sm:w-28 sm:h-28 object-contain mb-2.5 drop-shadow-lg group-hover:scale-105 transition-transform"
              />
              <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-400 mb-0.5">
                {item.tag}
              </span>
              <h3 className="text-xs sm:text-sm font-semibold text-white leading-tight">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
