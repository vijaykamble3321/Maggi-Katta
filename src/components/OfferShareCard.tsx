import { Gift, Share2, Sparkles } from 'lucide-react';

export function OfferShareCard() {
  const siteUrl = typeof window !== 'undefined' ? window.location.origin : 'https://maggi-katta.vercel.app';
  const shareText = encodeURIComponent(
    `🔥 Maggi Katta Combo Offer! Order steaming 2-min Masala, Cheese & Schezwan Maggi bowls & get an instant discount! Check it out: ${siteUrl}`
  );
  const whatsappShareUrl = `https://wa.me/?text=${shareText}`;

  return (
    <div className="mk-offer-card mt-3">
      <a
        href={whatsappShareUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block rounded-2xl bg-black/30 hover:bg-black/40 active:scale-[0.99] backdrop-blur-md border border-white/25 p-3 text-white transition-all shadow-xl"
      >
        <div className="flex items-center gap-2.5 mb-2">
          <div className="w-9 h-9 rounded-xl bg-amber-400 text-neutral-950 flex items-center justify-center shrink-0 shadow-md">
            <Gift className="w-5 h-5" />
          </div>
          <div>
            <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-widest text-amber-300 leading-none">
              <Sparkles className="w-3 h-3" />
              Combo Offer
            </span>
            <h3 className="text-sm font-extrabold leading-tight text-white">
              Share &amp; Get 15% OFF!
            </h3>
          </div>
        </div>

        <p className="text-[11px] text-white/85 mb-2 leading-snug">
          WhatsApp groups mein share karein aur instant discount paayein.
        </p>

        <div className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-extrabold uppercase tracking-wider shadow-md">
          <Share2 className="w-3.5 h-3.5" />
          Share in WhatsApp Groups
        </div>
      </a>
    </div>
  );
}
