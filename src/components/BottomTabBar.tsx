import { Home, UtensilsCrossed, MapPin, BookOpen } from 'lucide-react';

interface BottomTabBarProps {
  onNavigate?: (to: string) => void;
}

export function BottomTabBar({ onNavigate }: BottomTabBarProps) {
  const goTo = (path: string) => {
    if (onNavigate) {
      onNavigate(path);
    } else {
      window.location.href = path;
    }
  };

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="mk-bottom-tabs fixed bottom-3 inset-x-4 z-50"
    >
      <div className="grid grid-cols-4 gap-1.5 bg-neutral-900/85 backdrop-blur-xl border border-white/20 rounded-2xl p-1.5 shadow-2xl">
        <button
          type="button"
          onClick={() => goTo('/')}
          className="flex flex-col items-center justify-center gap-1 py-2 rounded-xl text-white/85 hover:text-white hover:bg-white/15 active:scale-95 transition-all cursor-pointer"
        >
          <Home className="w-4 h-4" />
          <span className="text-[11px] font-semibold leading-none">Home</span>
        </button>

        <button
          type="button"
          onClick={() => goTo('/menu')}
          className="flex flex-col items-center justify-center gap-1 py-2 rounded-xl text-white/85 hover:text-white hover:bg-white/15 active:scale-95 transition-all cursor-pointer"
        >
          <UtensilsCrossed className="w-4 h-4" />
          <span className="text-[11px] font-semibold leading-none">Menu</span>
        </button>

        <a
          href="https://maps.google.com/?q=Maggi+Katta"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 py-2 rounded-xl text-white/85 hover:text-white hover:bg-white/15 active:scale-95 transition-all"
        >
          <MapPin className="w-4 h-4" />
          <span className="text-[11px] font-semibold leading-none">Map</span>
        </a>

        <button
          type="button"
          onClick={() => goTo('/story')}
          className="flex flex-col items-center justify-center gap-1 py-2 rounded-xl text-white/85 hover:text-white hover:bg-white/15 active:scale-95 transition-all cursor-pointer"
        >
          <BookOpen className="w-4 h-4" />
          <span className="text-[11px] font-semibold leading-none">Story</span>
        </button>
      </div>
    </nav>
  );
}
