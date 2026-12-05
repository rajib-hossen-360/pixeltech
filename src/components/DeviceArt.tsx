import { useId } from 'react';
import type { DeviceArtKind } from '@/data/catalog';

interface DeviceArtProps {
  kind: DeviceArtKind;
  colorHex?: string;
  finishHex?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function DeviceArt({
  kind,
  colorHex = '#2c2f34',
  finishHex = '#484d56',
  size = 'md',
}: DeviceArtProps) {
  const uid = useId().replace(/:/g, '');
  const bodyGradId = `body-${uid}`;
  const scrGradId = `scr-${uid}`;
  const cls = `device-art device-art-${size}`;

  if (kind === 'iphone-pro' || kind === 'iphone-std') {
    const isPro = kind === 'iphone-pro';
    return (
      <svg className={cls} viewBox="0 0 180 180" aria-hidden="true">
        <defs>
          <linearGradient id={bodyGradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={finishHex} />
            <stop offset="100%" stopColor={colorHex} />
          </linearGradient>
          <linearGradient id={scrGradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1b263b" />
            <stop offset="50%" stopColor="#31577a" />
            <stop offset="100%" stopColor="#e1f87e" stopOpacity="0.88" />
          </linearGradient>
        </defs>
        {/* Front & back twin-phone studio silhouette */}
        <rect
          x="36"
          y="22"
          width="68"
          height="136"
          rx="14"
          fill={`url(#${bodyGradId})`}
          stroke="rgba(17,18,16,0.18)"
          strokeWidth="2"
        />
        <rect
          x="43"
          y="29"
          width="28"
          height="28"
          rx="7"
          fill="rgba(17,18,16,0.16)"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1"
        />
        <circle cx="51" cy="37" r="4.8" fill="#17181a" stroke="#636973" strokeWidth="1.2" />
        <circle cx="51" cy="49" r="4.8" fill="#17181a" stroke="#636973" strokeWidth="1.2" />
        {isPro && <circle cx="63" cy="43" r="4.8" fill="#17181a" stroke="#636973" strokeWidth="1.2" />}

        <rect x="74" y="24" width="70" height="136" rx="14" fill="#121315" stroke={finishHex} strokeWidth="2.4" />
        <rect x="79" y="29" width="60" height="126" rx="10" fill={`url(#${scrGradId})`} />
        <rect x="99" y="34" width="20" height="5.5" rx="2.75" fill="#0d0e10" />
        <circle cx="109" cy="112" r="14" fill="rgba(255,255,255,0.22)" />
      </svg>
    );
  }

  if (kind === 'galaxy-s' || kind === 'pixel-pro') {
    const isPixel = kind === 'pixel-pro';
    return (
      <svg className={cls} viewBox="0 0 180 180" aria-hidden="true">
        <rect
          x="38"
          y="22"
          width="66"
          height="136"
          rx="12"
          fill={colorHex}
          stroke="rgba(17,18,16,0.16)"
          strokeWidth="2"
        />
        {isPixel ? (
          <>
            <rect x="38" y="42" width="66" height="19" fill="#1b1c1f" />
            <circle cx="53" cy="51.5" r="4.5" fill="#3a3d45" />
            <circle cx="66" cy="51.5" r="4.5" fill="#3a3d45" />
            <circle cx="79" cy="51.5" r="3.5" fill="#525763" />
          </>
        ) : (
          <>
            <circle cx="50" cy="36" r="4.5" fill="#161719" stroke="#787c85" strokeWidth="1.2" />
            <circle cx="50" cy="48" r="4.5" fill="#161719" stroke="#787c85" strokeWidth="1.2" />
            <circle cx="50" cy="60" r="4.5" fill="#161719" stroke="#787c85" strokeWidth="1.2" />
          </>
        )}
        <rect x="76" y="24" width="68" height="136" rx="11" fill="#141518" stroke={finishHex} strokeWidth="2.2" />
        <rect x="80" y="28" width="60" height="128" rx="8" fill="#23374d" />
        <circle cx="110" cy="34" r="2.2" fill="#0d0e10" />
        <path d="M80 116 Q110 78 140 105 L140 156 L80 156 Z" fill="#82c09a" opacity="0.72" />
      </svg>
    );
  }

  if (kind === 'macbook-air' || kind === 'macbook-pro' || kind === 'windows-laptop') {
    const isPro = kind === 'macbook-pro';
    return (
      <svg className={cls} viewBox="0 0 180 180" aria-hidden="true">
        <rect x="28" y="42" width="124" height="80" rx="8" fill="#151618" stroke={finishHex} strokeWidth="3" />
        <rect
          x="34"
          y="48"
          width="112"
          height="68"
          rx="4"
          fill={isPro ? '#1c2838' : '#244658'}
        />
        <path d="M34 92 C60 66, 110 110, 146 72 L146 116 L34 116 Z" fill="#e1f87e" opacity="0.58" />
        {kind !== 'windows-laptop' && <rect x="83" y="48" width="14" height="4" rx="1.5" fill="#151618" />}
        <path d="M16 125 L164 125 L154 137 C152 139 149 140 146 140 L34 140 C31 140 28 139 26 137 Z" fill={finishHex} stroke="rgba(17,18,16,0.18)" strokeWidth="1.5" />
        <rect x="74" y="125" width="32" height="3.5" rx="1.75" fill="rgba(17,18,16,0.22)" />
      </svg>
    );
  }

  if (kind === 'ipad-air' || kind === 'ipad-std' || kind === 'galaxy-tab') {
    return (
      <svg className={cls} viewBox="0 0 180 180" aria-hidden="true">
        <rect x="38" y="24" width="104" height="132" rx="12" fill="#16171a" stroke={finishHex} strokeWidth="3.5" />
        <rect x="46" y="32" width="88" height="116" rx="6" fill="#223b54" />
        <circle cx="90" cy="86" r="26" fill="#e1f87e" opacity="0.82" />
        <circle cx="105" cy="96" r="18" fill="#9a8fe0" opacity="0.78" />
      </svg>
    );
  }

  if (kind === 'apple-watch' || kind === 'garmin-watch') {
    const isRound = kind === 'garmin-watch';
    return (
      <svg className={cls} viewBox="0 0 180 180" aria-hidden="true">
        <rect x="70" y="18" width="40" height="34" rx="8" fill={colorHex} />
        <rect x="70" y="128" width="40" height="34" rx="8" fill={colorHex} />
        {isRound ? (
          <>
            <circle cx="90" cy="90" r="42" fill={finishHex} stroke="#1a1c1f" strokeWidth="4" />
            <circle cx="90" cy="90" r="32" fill="#131619" />
            <circle cx="90" cy="90" r="24" fill="none" stroke="#e1f87e" strokeWidth="3.5" strokeDasharray="110 42" />
            <text x="90" y="95" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700">10:09</text>
          </>
        ) : (
          <>
            <rect x="54" y="45" width="72" height="90" rx="22" fill={finishHex} stroke="rgba(17,18,16,0.18)" strokeWidth="2.5" />
            <rect x="125" y="68" width="7" height="16" rx="3" fill={finishHex} />
            <rect x="61" y="52" width="58" height="76" rx="16" fill="#111214" />
            <circle cx="90" cy="90" r="19" fill="none" stroke="#e1f87e" strokeWidth="4" strokeDasharray="90 30" />
            <circle cx="90" cy="90" r="12" fill="none" stroke="#78c2ad" strokeWidth="3.5" />
          </>
        )}
      </svg>
    );
  }

  if (kind === 'airpods-pro') {
    return (
      <svg className={cls} viewBox="0 0 180 180" aria-hidden="true">
        <rect x="44" y="44" width="92" height="74" rx="26" fill="#ffffff" stroke="#d0d3d0" strokeWidth="2.5" />
        <path d="M44 70 L136 70" stroke="#e1e3e0" strokeWidth="2" />
        <rect x="78" y="65" width="24" height="5" rx="2.5" fill="#c7cbc7" />
        <circle cx="90" cy="86" r="2.5" fill="#51a351" />
        <rect x="52" y="102" width="16" height="32" rx="8" fill="#ffffff" stroke="#d0d3d0" strokeWidth="2" />
        <rect x="112" y="102" width="16" height="32" rx="8" fill="#ffffff" stroke="#d0d3d0" strokeWidth="2" />
      </svg>
    );
  }

  if (kind === 'sony-headphones') {
    return (
      <svg className={cls} viewBox="0 0 180 180" aria-hidden="true">
        <path d="M46 95 C46 42, 134 42, 134 95" fill="none" stroke={colorHex} strokeWidth="10" strokeLinecap="round" />
        <rect x="34" y="88" width="26" height="46" rx="13" fill={finishHex} stroke="rgba(17,18,16,0.2)" strokeWidth="2" />
        <rect x="120" y="88" width="26" height="46" rx="13" fill={finishHex} stroke="rgba(17,18,16,0.2)" strokeWidth="2" />
      </svg>
    );
  }

  if (kind === 'ps5-console') {
    return (
      <svg className={cls} viewBox="0 0 180 180" aria-hidden="true">
        <path d="M64 26 C72 22, 108 22, 116 26 L122 150 L58 150 Z" fill="#18191c" />
        <path d="M54 24 C66 42, 66 122, 56 152 L72 152 L72 24 Z" fill="#f7f8fa" stroke="#d5d8de" strokeWidth="1.5" />
        <path d="M126 24 C114 42, 114 122, 124 152 L108 152 L108 24 Z" fill="#f7f8fa" stroke="#d5d8de" strokeWidth="1.5" />
        <line x1="72" y1="36" x2="72" y2="96" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="108" y1="36" x2="108" y2="96" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === 'switch-oled') {
    return (
      <svg className={cls} viewBox="0 0 180 180" aria-hidden="true">
        <path d="M26 56 C26 48, 32 44, 40 44 L46 44 L46 136 L40 136 C32 136, 26 132, 26 124 Z" fill={colorHex} />
        <path d="M154 56 C154 48, 148 44, 140 44 L134 44 L134 136 L140 136 C148 136, 154 132, 154 124 Z" fill={finishHex} />
        <rect x="46" y="44" width="88" height="92" fill="#181a1d" />
        <rect x="52" y="50" width="76" height="80" rx="3" fill="#2d4c6b" />
        <circle cx="36" cy="70" r="5" fill="#1c1e22" />
        <circle cx="144" cy="96" r="5" fill="#1c1e22" />
      </svg>
    );
  }

  if (kind === 'mirrorless-camera') {
    return (
      <svg className={cls} viewBox="0 0 180 180" aria-hidden="true">
        <rect x="28" y="52" width="124" height="82" rx="10" fill={colorHex} />
        <path d="M62 52 L72 36 L108 36 L118 52 Z" fill={finishHex} />
        <circle cx="96" cy="94" r="32" fill="#151618" stroke="#858b94" strokeWidth="4" />
        <circle cx="96" cy="94" r="20" fill="#22364c" stroke="#475569" strokeWidth="2" />
        <circle cx="102" cy="88" r="5" fill="#93c5fd" opacity="0.55" />
        <rect x="38" y="45" width="18" height="7" rx="2" fill="#8b9098" />
      </svg>
    );
  }

  // magsafe-kit or stylus-pen fallback
  return (
    <svg className={cls} viewBox="0 0 180 180" aria-hidden="true">
      <circle cx="76" cy="92" r="34" fill="#ffffff" stroke="#cfd4dc" strokeWidth="3" />
      <circle cx="76" cy="92" r="22" fill="none" stroke="#e4e7ec" strokeWidth="2" />
      <rect x="116" y="66" width="38" height="50" rx="8" fill="#ffffff" stroke="#cfd4dc" strokeWidth="2.5" />
      <rect x="129" y="116" width="12" height="10" rx="2" fill="#9ca3af" />
    </svg>
  );
}
