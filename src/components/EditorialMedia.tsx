import { useState } from 'react';
import type { ServiceSlug } from '../types';

const LOGO_URL =
  'https://static.wixstatic.com/media/562968_24e3ee6f775a407fab14e705cc688350~mv2.png/v1/fill/w_150,h_150,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Screenshot_20261128-191739_Chrome_edited.png';

export function BrandMark({ className = 'w-10 h-10' }: { className?: string }) {
  const [imgError, setImgError] = useState(false);

  if (!imgError) {
    return (
      <span
        className={`inline-flex items-center justify-center overflow-hidden rounded-md bg-white shrink-0 ${className}`}
      >
        <img
          src={LOGO_URL}
          alt="YES KOSHER FRIENDSHIP logo"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-contain"
        />
      </span>
    );
  }

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="1.5" y="1.5" width="37" height="37" rx="8" stroke="#1D3E6E" strokeWidth="1.5" fill="#FAF9F6" />
      <path
        d="M11 30V18.5C11 13.2533 15.0294 9 20 9C24.9706 9 29 13.2533 29 18.5V30"
        stroke="#1D3E6E"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M20 14L22.2 18.8L27 21L22.2 23.2L20 28L17.8 23.2L13 21L17.8 18.8L20 14Z"
        stroke="#8C6829"
        strokeWidth="1.4"
        fill="#F6F0E4"
      />
      <line x1="9" y1="30" x2="31" y2="30" stroke="#1D3E6E" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

interface SafePhotoProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  caption?: string;
  priority?: boolean;
}

export function SafePhoto({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  caption,
  priority = false,
}: SafePhotoProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="m-0">
      <div className={`relative overflow-hidden bg-[#EAE5DC] ${aspectClass} ${className}`}>
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setHasError(true)}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F2EFE9] via-[#EBF0F7] to-[#EAE5DC]">
            <BrandMark className="w-10 h-10 mb-3 opacity-80" />
            <p className="text-xs font-medium text-[#3E434E] max-w-xs">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs font-serif italic text-[#646A76] leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * Museum-editorial archival illustration plates for the six service areas.
 * Ensures all 6 cards share a cohesive, refined visual language with fine-line ink craftsmanship.
 */
export function ServicePlateIllustration({ slug }: { slug: ServiceSlug }) {
  const plateStyles: Record<ServiceSlug, { bg: string; border: string; accent: string }> = {
    'zichron-shloimy-library': { bg: '#F2EFE9', border: '#DDD6C8', accent: '#1D3E6E' },
    'judaica-gemach': { bg: '#EDF1F6', border: '#D4DFEC', accent: '#8C6829' },
    'the-kosher-box': { bg: '#F5EFE5', border: '#E4D8C4', accent: '#3C5242' },
    'youth-jharts': { bg: '#EEF2EE', border: '#D4DFD5', accent: '#1D3E6E' },
    'seniors-sisterhood': { bg: '#F4EFEA', border: '#E1D6CA', accent: '#8C6829' },
    'community-micro-grants': { bg: '#EDF1F5', border: '#D3DDEA', accent: '#3C5242' },
  };

  const style = plateStyles[slug];

  return (
    <div
      className="relative w-full aspect-[16/10] overflow-hidden flex items-center justify-center border-b border-[#181A20]/10"
      style={{ backgroundColor: style.bg }}
      aria-hidden="true"
    >
      {/* Subtle architectural double-frame border */}
      <div
        className="absolute inset-3 border pointer-events-none"
        style={{ borderColor: style.border }}
      />

      {slug === 'zichron-shloimy-library' && (
        <svg viewBox="0 0 240 140" className="w-4/5 h-4/5" fill="none">
          {/* Open archival manuscript book + stacked volumes */}
          <path
            d="M52 102H188"
            stroke="#1D3E6E"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Left open page */}
          <path
            d="M120 98C105 90 82 90 66 95V42C82 37 105 37 120 46V98Z"
            fill="#FAF9F6"
            stroke="#1D3E6E"
            strokeWidth="1.6"
          />
          {/* Right open page */}
          <path
            d="M120 98C135 90 158 90 174 95V42C158 37 135 37 120 46V98Z"
            fill="#FAF9F6"
            stroke="#1D3E6E"
            strokeWidth="1.6"
          />
          {/* Text lines & archival motif */}
          <line x1="78" y1="54" x2="108" y2="54" stroke="#8C6829" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="78" y1="63" x2="108" y2="63" stroke="#1D3E6E" strokeWidth="1.1" strokeOpacity="0.45" strokeLinecap="round" />
          <line x1="78" y1="72" x2="104" y2="72" stroke="#1D3E6E" strokeWidth="1.1" strokeOpacity="0.45" strokeLinecap="round" />
          <line x1="78" y1="81" x2="100" y2="81" stroke="#1D3E6E" strokeWidth="1.1" strokeOpacity="0.45" strokeLinecap="round" />
          {/* Archival seal on right page */}
          <circle cx="147" cy="64" r="14" stroke="#8C6829" strokeWidth="1.3" fill="#F6F0E4" />
          <path d="M147 55L149.2 61.8L156 64L149.2 66.2L147 73L144.8 66.2L138 64L144.8 61.8L147 55Z" stroke="#1D3E6E" strokeWidth="1.1" />
          <line x1="133" y1="84" x2="161" y2="84" stroke="#1D3E6E" strokeWidth="1.1" strokeOpacity="0.45" strokeLinecap="round" />
          {/* Bookmark ribbon */}
          <path d="M120 46V110L115 104L110 110V94" stroke="#8C6829" strokeWidth="1.3" fill="#F6F0E4" />
        </svg>
      )}

      {slug === 'judaica-gemach' && (
        <svg viewBox="0 0 240 140" className="w-4/5 h-4/5" fill="none">
          {/* Pair of Shabbat candlesticks & ceremonial kiddush vessel */}
          <line x1="56" y1="108" x2="184" y2="108" stroke="#1D3E6E" strokeWidth="1.5" strokeLinecap="round" />
          {/* Left Candlestick */}
          <path d="M84 108H104L98 98V68H90V98L84 108Z" fill="#FAF9F6" stroke="#1D3E6E" strokeWidth="1.5" />
          <rect x="86" y="62" width="16" height="6" rx="1.5" fill="#F6F0E4" stroke="#1D3E6E" strokeWidth="1.4" />
          <rect x="91" y="45" width="6" height="17" fill="#FAF9F6" stroke="#1D3E6E" strokeWidth="1.3" />
          <path d="M94 31C96.8 35.2 98 38.5 94 42.5C90 38.5 91.2 35.2 94 31Z" fill="#F6F0E4" stroke="#8C6829" strokeWidth="1.4" />
          {/* Right Candlestick */}
          <path d="M136 108H156L150 98V68H142V98L136 108Z" fill="#FAF9F6" stroke="#1D3E6E" strokeWidth="1.5" />
          <rect x="138" y="62" width="16" height="6" rx="1.5" fill="#F6F0E4" stroke="#1D3E6E" strokeWidth="1.4" />
          <rect x="143" y="45" width="6" height="17" fill="#FAF9F6" stroke="#1D3E6E" strokeWidth="1.3" />
          <path d="M146 31C148.8 35.2 150 38.5 146 42.5C142 38.5 143.2 35.2 146 31Z" fill="#F6F0E4" stroke="#8C6829" strokeWidth="1.4" />
          {/* Center Kiddush Cup */}
          <path d="M111 108H129L124 98V86H116V98L111 108Z" fill="#F6F0E4" stroke="#8C6829" strokeWidth="1.5" />
          <path d="M108 58H132L129 76C128.4 81.5 124.8 86 120 86C115.2 86 111.6 81.5 111 76L108 58Z" fill="#FAF9F6" stroke="#1D3E6E" strokeWidth="1.5" />
          {/* Warm radiance halo */}
          <path d="M74 36C82 22 100 18 120 18C140 18 158 22 166 36" stroke="#8C6829" strokeWidth="1.1" strokeDasharray="3 4" />
        </svg>
      )}

      {slug === 'the-kosher-box' && (
        <svg viewBox="0 0 240 140" className="w-4/5 h-4/5" fill="none">
          {/* Woven wooden kosher basket with braided challah, pomegranate & olive sprig */}
          <line x1="50" y1="108" x2="190" y2="108" stroke="#3C5242" strokeWidth="1.5" strokeLinecap="round" />
          {/* Crate / Basket body */}
          <path d="M70 72H170L162 108H78L70 72Z" fill="#FAF9F6" stroke="#1D3E6E" strokeWidth="1.6" />
          <line x1="73" y1="84" x2="167" y2="84" stroke="#8C6829" strokeWidth="1.2" />
          <line x1="76" y1="96" x2="164" y2="96" stroke="#8C6829" strokeWidth="1.2" />
          {/* Braided challah silhouette */}
          <path d="M84 72C84 55 98 46 116 46C134 46 146 55 146 72" fill="#F6F0E4" stroke="#8C6829" strokeWidth="1.6" />
          <path d="M98 49C105 56 105 64 100 72" stroke="#8C6829" strokeWidth="1.3" />
          <path d="M115 46C122 55 122 64 117 72" stroke="#8C6829" strokeWidth="1.3" />
          <path d="M132 50C137 57 137 64 133 72" stroke="#8C6829" strokeWidth="1.3" />
          {/* Pomegranate */}
          <circle cx="152" cy="60" r="12" fill="#FAF9F6" stroke="#1D3E6E" strokeWidth="1.5" />
          <path d="M148 48L150 43L152 47L154 43L156 48" stroke="#1D3E6E" strokeWidth="1.4" strokeLinejoin="round" />
          {/* Olive sprig */}
          <path d="M84 68C74 58 68 48 64 36" stroke="#3C5242" strokeWidth="1.5" strokeLinecap="round" />
          <ellipse cx="73" cy="52" rx="6" ry="3" transform="rotate(-35 73 52)" fill="#EEF2EE" stroke="#3C5242" strokeWidth="1.2" />
          <ellipse cx="66" cy="43" rx="5.5" ry="2.8" transform="rotate(20 66 43)" fill="#EEF2EE" stroke="#3C5242" strokeWidth="1.2" />
          <ellipse cx="78" cy="45" rx="5.5" ry="2.8" transform="rotate(-55 78 45)" fill="#EEF2EE" stroke="#3C5242" strokeWidth="1.2" />
        </svg>
      )}

      {slug === 'youth-jharts' && (
        <svg viewBox="0 0 240 140" className="w-4/5 h-4/5" fill="none">
          {/* Geometric heritage tile & botanical art canvas with paintbrush */}
          <rect x="74" y="28" width="92" height="82" rx="2" fill="#FAF9F6" stroke="#1D3E6E" strokeWidth="1.6" />
          {/* Eight-point heritage art rosette */}
          <circle cx="120" cy="69" r="24" stroke="#8C6829" strokeWidth="1.2" strokeDasharray="3 3" />
          <rect x="103" y="52" width="34" height="34" stroke="#1D3E6E" strokeWidth="1.4" fill="#EBF0F7" fillOpacity="0.6" />
          <rect
            x="103"
            y="52"
            width="34"
            height="34"
            transform="rotate(45 120 69)"
            stroke="#8C6829"
            strokeWidth="1.4"
            fill="#F6F0E4"
            fillOpacity="0.7"
          />
          <circle cx="120" cy="69" r="6" fill="#FAF9F6" stroke="#1D3E6E" strokeWidth="1.4" />
          {/* Artist brush resting diagonally */}
          <path d="M56 106L96 80" stroke="#3C5242" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M96 80L103 75.5C105.5 74 106.5 77 104 79.5L98 83L96 80Z" fill="#8C6829" stroke="#8C6829" strokeWidth="1" />
          {/* Small olive leaf flourish */}
          <path d="M174 96C180 84 184 74 184 62" stroke="#3C5242" strokeWidth="1.4" strokeLinecap="round" />
          <ellipse cx="180" cy="78" rx="5" ry="2.5" transform="rotate(-40 180 78)" fill="#EEF2EE" stroke="#3C5242" strokeWidth="1.2" />
          <ellipse cx="188" cy="72" rx="5" ry="2.5" transform="rotate(35 188 72)" fill="#EEF2EE" stroke="#3C5242" strokeWidth="1.2" />
        </svg>
      )}

      {slug === 'seniors-sisterhood' && (
        <svg viewBox="0 0 240 140" className="w-4/5 h-4/5" fill="none">
          {/* Interlocking friendship rings, embroidery hoop & teacup */}
          <circle cx="98" cy="66" r="28" fill="#FAF9F6" stroke="#1D3E6E" strokeWidth="1.6" />
          <circle cx="98" cy="66" r="23" stroke="#8C6829" strokeWidth="1.1" strokeDasharray="3 3" />
          {/* Embroidered botanical sprig inside hoop */}
          <path d="M98 82V50" stroke="#3C5242" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M98 70C91 66 88 61 88 57" stroke="#3C5242" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M98 64C105 60 108 55 108 51" stroke="#3C5242" strokeWidth="1.3" strokeLinecap="round" />
          <circle cx="98" cy="48" r="3" fill="#F6F0E4" stroke="#8C6829" strokeWidth="1.3" />
          {/* Teacup & saucer beside embroidery hoop */}
          <path d="M134 94H178" stroke="#1D3E6E" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M138 70H170L166 88C165 92 160 94 154 94C148 94 143 92 142 88L138 70Z" fill="#FAF9F6" stroke="#1D3E6E" strokeWidth="1.5" />
          <path d="M169 74H174C177 74 179 76.5 179 79.5C179 82.5 177 85 174 85H167" stroke="#1D3E6E" strokeWidth="1.5" />
          {/* Gentle steam */}
          <path d="M149 62C147 58 151 54 149 50" stroke="#8C6829" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M158 62C156 58 160 54 158 50" stroke="#8C6829" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      )}

      {slug === 'community-micro-grants' && (
        <svg viewBox="0 0 240 140" className="w-4/5 h-4/5" fill="none">
          {/* Architectural community arch framing a growing botanical sapling */}
          <path
            d="M84 108V66C84 46.1177 100.118 30 120 30C139.882 30 156 46.1177 156 66V108"
            fill="#FAF9F6"
            stroke="#1D3E6E"
            strokeWidth="1.6"
          />
          <path
            d="M91 108V67C91 50.9837 103.984 38 120 38C136.016 38 149 50.9837 149 67V108"
            stroke="#8C6829"
            strokeWidth="1.1"
            strokeDasharray="3 3"
          />
          <line x1="64" y1="108" x2="176" y2="108" stroke="#1D3E6E" strokeWidth="1.6" strokeLinecap="round" />
          {/* Rooted tree / growing plant */}
          <path d="M120 108V60" stroke="#3C5242" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M120 88C110 84 104 77 104 70C112 71 118 77 120 86Z" fill="#EEF2EE" stroke="#3C5242" strokeWidth="1.4" />
          <path d="M120 80C130 76 136 69 136 62C128 63 122 69 120 78Z" fill="#EEF2EE" stroke="#3C5242" strokeWidth="1.4" />
          <path d="M120 66C114 58 114 50 120 45C126 50 126 58 120 66Z" fill="#F6F0E4" stroke="#8C6829" strokeWidth="1.4" />
        </svg>
      )}
    </div>
  );
}
