import { Instagram, MessageCircle, Phone } from 'lucide-react';

const SOCIAL_LINKS = {
  instagram: 'https://instagram.com/maggikatta',
  whatsapp: 'https://wa.me/918483022465?text=Hi%20Maggi%20Katta!%20I%20would%20like%20to%20place%20an%20order.',
  phone: 'tel:+918483022465',
};

export function QuickConnectBar() {
  return (
    <div
      className="mk-connect flex flex-wrap items-center gap-2.5 z-20"
      aria-label="Quick connect links"
    >
      <a
        href={SOCIAL_LINKS.instagram}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-400 hover:to-rose-400 active:scale-95 text-white text-xs sm:text-sm font-bold tracking-wide transition-all shadow-lg shadow-black/20 border border-white/25"
      >
        <Instagram className="w-4 h-4 shrink-0" />
        <span>Instagram</span>
      </a>

      <a
        href={SOCIAL_LINKS.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-white text-xs sm:text-sm font-bold tracking-wide transition-all shadow-lg shadow-black/20 border border-white/25"
      >
        <MessageCircle className="w-4 h-4 shrink-0" />
        <span>WhatsApp</span>
      </a>

      <a
        href={SOCIAL_LINKS.phone}
        className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-neutral-100 active:scale-95 text-neutral-900 text-xs sm:text-sm font-bold tracking-wide transition-all shadow-lg shadow-black/20"
      >
        <Phone className="w-4 h-4 shrink-0 text-red-600" />
        <span>Contact</span>
      </a>
    </div>
  );
}
