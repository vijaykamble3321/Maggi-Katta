import { useState } from 'react';
import { X } from 'lucide-react';
import zomatoPosterImg from '../assets/images/marketing/zomato-poster.jpg';

export function PromoPopupModal() {
  const [open, setOpen] = useState(
    () => typeof window !== 'undefined' && sessionStorage.getItem('mk_promo_closed') !== '1'
  );

  const handleClose = () => {
    sessionStorage.setItem('mk_promo_closed', '1');
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-sm rounded-3xl overflow-hidden bg-neutral-900 border border-white/20 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close poster"
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center border border-white/25 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <img
          src={zomatoPosterImg}
          alt="Maggi Katta — Now Available on Zomato"
          className="w-full h-auto object-cover block"
        />
      </div>
    </div>
  );
}
