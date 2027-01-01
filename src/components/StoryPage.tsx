import { ArrowLeft } from 'lucide-react';
import storyVideo from '../assets/video/Agent Video - Photorealistic live-action footage, single continuous take, no cuts, shot on a full-fr.mp4';
import owner1Img from '../assets/images/owner1.jpg';
import owner2Img from '../assets/images/owner2.jpg';

interface StoryPageProps {
  onBack: () => void;
}

const OWNERS = [
  {
    src: owner1Img,
    name: 'Chaitanya Brother',
    align: 'left' as const,
  },
  {
    src: owner2Img,
    name: 'Chaitanya',
    align: 'right' as const,
  },
];

export function StoryPage({ onBack }: StoryPageProps) {
  return (
    <div className="min-h-screen bg-neutral-950 text-white pb-24 overflow-x-hidden">
      <style>{`
        @keyframes mkSlideLeft {
          from { opacity: 0; transform: translateX(-28px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes mkSlideRight {
          from { opacity: 0; transform: translateX(28px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .mk-anim-left {
          animation: mkSlideLeft 0.75s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .mk-anim-right {
          animation: mkSlideRight 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both;
        }
      `}</style>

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

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/50" />

        {/* Overlaid Top Navigation */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 pt-5 sm:pt-7 flex items-center justify-between">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-medium text-white transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Menu
          </button>

          <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-white/90 bg-black/35 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15">
            Maggi Katta Story
          </span>
        </div>

        {/* Overlaid Hero Headline (Bottom-Left) */}
        <div className="absolute inset-x-0 bottom-0 z-10 max-w-6xl mx-auto px-4 sm:px-8 pb-8 sm:pb-12">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
            रात्रीची भूक?
            <br />
            <span className="text-amber-400">मॅगी कट्टा आहे ना!</span>
          </h1>
          <p className="text-xs sm:text-base text-white/85 mt-3 max-w-md leading-relaxed">
            संध्याकाळी ७ ते रात्री २ वाजेपर्यंत — मित्रांची गप्पांची मैफिल आणि गरमागरम मॅगीची चव.
          </p>
        </div>
      </section>

      {/* Alternating Owners Showcase */}
      <section className="max-w-5xl mx-auto px-4 sm:px-8 pt-10 sm:pt-14 space-y-8 sm:space-y-12">
        {OWNERS.map((owner) => {
          const isRight = owner.align === 'right';
          return (
            <div
              key={owner.name}
              className={`flex items-center gap-4 sm:gap-10 ${
                isRight ? 'flex-row-reverse' : 'flex-row'
              }`}
            >
              <div
                className={`w-1/2 sm:w-5/12 rounded-3xl overflow-hidden bg-neutral-900 border border-white/10 aspect-[3/4] shadow-2xl ${
                  isRight ? 'mk-anim-right' : 'mk-anim-left'
                }`}
              >
                <img
                  src={owner.src}
                  alt={owner.name}
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div
                className={`w-1/2 sm:w-7/12 ${
                  isRight ? 'text-right mk-anim-left' : 'text-left mk-anim-right'
                }`}
              >
                <span className="inline-block w-8 h-0.5 bg-amber-400 mb-3" />
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                  {owner.name}
                </h2>
                <p className="text-xs sm:text-sm text-neutral-400 mt-1.5">
                  Maggi Katta
                </p>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
