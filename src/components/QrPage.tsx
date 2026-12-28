import { useState, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { ArrowLeft, Copy, Check, Download, ExternalLink, Smartphone } from 'lucide-react';

interface QrPageProps {
  onBack: () => void;
}

export function QrPage({ onBack }: QrPageProps) {
  const defaultUrl = typeof window !== 'undefined' ? window.location.origin : 'https://maggi-menu.vercel.app';
  const [url, setUrl] = useState(defaultUrl);
  const [copied, setCopied] = useState(false);
  const qrRef = useRef<HTMLDivElement>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  const handleDownload = () => {
    const svg = qrRef.current?.querySelector('svg');
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      canvas.width = 512;
      canvas.height = 512;
      if (ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 32, 32, 448, 448);
        const pngUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = pngUrl;
        link.download = 'maggi-qr-code.png';
        link.click();
      }
    };

    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
  };

  const isLocalhost = url.includes('localhost') || url.includes('127.0.0.1');

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-400 via-yellow-400 to-red-600 text-neutral-900 flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-6 sm:p-8 border border-white/60">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-700 hover:text-red-600 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Menu
          </button>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-red-100 text-red-700 px-3 py-1 rounded-full">
            <Smartphone className="w-3.5 h-3.5" />
            Scan &amp; Open
          </span>
        </div>

        <div className="text-center mb-6">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-900">
            Scan QR Code
          </h1>
          <p className="text-sm text-neutral-600 mt-1">
            Apne phone ke camera se scan karein aur link directly open karein
          </p>
        </div>

        <div
          ref={qrRef}
          className="bg-white p-5 rounded-2xl shadow-inner border border-neutral-200 flex items-center justify-center mx-auto w-fit mb-6"
        >
          <QRCodeSVG
            value={url || defaultUrl}
            size={220}
            level="H"
            includeMargin={false}
            bgColor="#ffffff"
            fgColor="#171717"
          />
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="qr-url" className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
              Target Link (Editable)
            </label>
            <input
              id="qr-url"
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://your-site.com"
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-neutral-300 bg-neutral-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>

          {isLocalhost && (
            <div className="text-xs bg-amber-50 border border-amber-200 text-amber-800 rounded-xl p-3">
              <strong>Tip:</strong> Phone par open karne ke liye <code>localhost</code> ki jagah apna local Wi-Fi IP (jaise <code>http://192.168.1.x:3000</code>) ya deployed URL daalein.
            </div>
          )}

          <div className="flex items-center justify-between gap-2 bg-neutral-100 rounded-xl px-3.5 py-2.5">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs sm:text-sm font-medium text-red-600 hover:underline truncate flex items-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{url}</span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              onClick={handleCopy}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied!' : 'Copy Link'}
            </button>

            <button
              onClick={handleDownload}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download QR
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
