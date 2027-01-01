import zomatoPromoVideo from '../assets/images/marketing/Maggi Katta Zomato promo_ final composite.mp4';

export function ZomatoPromoVideo() {
  return (
    <div className="mk-zomato-video mt-3 rounded-2xl overflow-hidden bg-black/40 border border-white/20 shadow-xl">
      <video
        src={zomatoPromoVideo}
        autoPlay
        muted
        loop
        playsInline
        controls
        className="w-full aspect-video object-cover block"
      />
    </div>
  );
}
