/* Custom inline SVG illustrations in the warm-earth palette. Decorative → aria-hidden. */

type P = { className?: string };

function Waveform({ x, y, width, height, bars = 48, color = "#E98A4B", seed = 1 }: {
  x: number; y: number; width: number; height: number; bars?: number; color?: string; seed?: number;
}) {
  const gap = width / bars;
  return (
    <g fill={color}>
      {Array.from({ length: bars }, (_, i) => {
        const t = i / (bars - 1);
        const env = Math.sin(Math.PI * t) ** 0.8;
        const n = Math.abs(Math.sin(i * 1.7 * seed) * 0.6 + Math.sin(i * 0.53 + seed) * 0.4);
        const h = Math.max(3, height * env * (0.25 + 0.75 * n));
        return <rect key={i} x={x + i * gap} y={y - h / 2} width={gap * 0.5} height={h} rx={gap * 0.25} />;
      })}
    </g>
  );
}

export function HeroIllustration({ className }: P) {
  return (
    <svg viewBox="0 0 480 340" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="h-red" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F0644A" />
          <stop offset="1" stopColor="#B93220" />
        </linearGradient>
        <linearGradient id="h-band" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7A3B22" />
          <stop offset="1" stopColor="#3E1C11" />
        </linearGradient>
        <linearGradient id="h-cup" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F5D2AE" />
          <stop offset="1" stopColor="#C98A5A" />
        </linearGradient>
        <linearGradient id="h-file" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFDF9" />
          <stop offset="1" stopColor="#F6E3CF" />
        </linearGradient>
        <radialGradient id="h-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#F3A26A" stopOpacity="0.55" />
          <stop offset="1" stopColor="#F3A26A" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="300" cy="170" rx="190" ry="160" fill="url(#h-glow)" />
      <path d="M40 300 C 140 250, 260 320, 460 270 L 460 340 L 40 340 Z" fill="#8F4426" opacity="0.35" />
      <path d="M0 320 C 120 285, 300 335, 480 300 L 480 340 L 0 340 Z" fill="#6B301C" opacity="0.45" />

      {/* Headphones */}
      <path d="M268 190 C 262 70, 452 60, 452 190" fill="none" stroke="url(#h-band)" strokeWidth="22" strokeLinecap="round" />
      <path d="M276 176 C 276 92, 444 86, 444 176" fill="none" stroke="#A9592F" strokeWidth="5" strokeLinecap="round" opacity="0.6" />
      <rect x="246" y="168" width="54" height="104" rx="24" fill="#4A2214" />
      <rect x="254" y="176" width="44" height="90" rx="20" fill="url(#h-cup)" />
      <rect x="420" y="168" width="54" height="104" rx="24" fill="#4A2214" />
      <rect x="422" y="176" width="44" height="90" rx="20" fill="url(#h-cup)" />

      {/* MP3 file */}
      <g transform="rotate(8 360 175)">
        <path d="M312 102 h72 l30 30 v110 a10 10 0 0 1 -10 10 h-92 a10 10 0 0 1 -10 -10 v-130 a10 10 0 0 1 10 -10z" fill="url(#h-file)" stroke="#E2C2A2" strokeWidth="2" />
        <path d="M384 102 v22 a8 8 0 0 0 8 8 h22" fill="#EED6BE" />
        <path d="M344 150 v34 a10 10 0 1 1 -6 -9 v-30 l34 -8 v32 a10 10 0 1 1 -6 -9 v-20z" fill="#C65B24" />
        <text x="362" y="232" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="26" fill="#71351F">
          MP3
        </text>
      </g>

      {/* Play button */}
      <g>
        <rect x="70" y="96" width="140" height="104" rx="30" fill="#8A2A18" opacity="0.35" transform="translate(4 8)" />
        <rect x="70" y="96" width="140" height="104" rx="30" fill="url(#h-red)" />
        <rect x="78" y="102" width="124" height="30" rx="15" fill="#fff" opacity="0.12" />
        <path d="M126 124 v48 l40 -24z" fill="#fff" />
      </g>

      {/* Arrow */}
      <path d="M222 148 h34" stroke="#E98A4B" strokeWidth="8" strokeLinecap="round" />
      <path d="M250 134 l16 14 -16 14" fill="none" stroke="#E98A4B" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />

      <Waveform x={60} y={262} width={360} height={56} bars={60} color="#F0A06A" seed={1.3} />
      <circle cx="56" cy="262" r="3" fill="#F0A06A" />
      <circle cx="430" cy="262" r="3" fill="#F0A06A" />
    </svg>
  );
}

export function HeadphonesIllustration({ className }: P) {
  return (
    <svg viewBox="0 0 260 220" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="hp-band" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8A4426" />
          <stop offset="1" stopColor="#4A2214" />
        </linearGradient>
        <linearGradient id="hp-cup" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F6D9BB" />
          <stop offset="1" stopColor="#CF9566" />
        </linearGradient>
      </defs>
      <ellipse cx="130" cy="200" rx="100" ry="10" fill="#71351F" opacity="0.15" />
      <path d="M48 130 C 40 20, 220 20, 212 130" fill="none" stroke="url(#hp-band)" strokeWidth="18" strokeLinecap="round" />
      <path d="M58 120 C 56 44, 204 44, 202 120" fill="none" stroke="#C07040" strokeWidth="4" opacity="0.5" strokeLinecap="round" />
      <rect x="22" y="112" width="56" height="86" rx="24" fill="#4A2214" />
      <rect x="34" y="120" width="44" height="72" rx="20" fill="url(#hp-cup)" />
      <rect x="182" y="112" width="56" height="86" rx="24" fill="#4A2214" />
      <rect x="182" y="120" width="44" height="72" rx="20" fill="url(#hp-cup)" />
      <Waveform x={92} y={160} width={80} height={44} bars={12} color="#D9793D" seed={2.1} />
    </svg>
  );
}

export function CalculatorIllustration({ className }: P) {
  return (
    <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="c-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E98A4B" />
          <stop offset="1" stopColor="#B24E1E" />
        </linearGradient>
      </defs>
      <ellipse cx="112" cy="204" rx="78" ry="9" fill="#71351F" opacity="0.15" />
      <g transform="rotate(-10 110 110)">
        <rect x="46" y="22" width="128" height="170" rx="20" fill="#7A3519" transform="translate(5 6)" />
        <rect x="46" y="22" width="128" height="170" rx="20" fill="url(#c-body)" />
        <rect x="60" y="36" width="100" height="40" rx="8" fill="#FFF3E6" />
        <text x="150" y="64" textAnchor="end" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="18" fill="#71351F">8.58</text>
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => (
            <rect key={`${r}${c}`} x={60 + c * 35} y={88 + r * 32} width="28" height="24" rx="6" fill={r === 2 && c === 2 ? "#542719" : "#FCE8D8"} />
          )),
        )}
      </g>
    </svg>
  );
}

export function QuestionIllustration({ className }: P) {
  return (
    <svg viewBox="0 0 220 200" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="q-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F2A15F" />
          <stop offset="1" stopColor="#C65B24" />
        </linearGradient>
      </defs>
      <ellipse cx="112" cy="188" rx="70" ry="8" fill="#71351F" opacity="0.15" />
      <path d="M110 18 a72 66 0 1 1 -40 121 l-28 18 10 -32 a66 66 0 0 1 58 -107z" fill="#8A3E1E" transform="translate(5 6)" />
      <path d="M110 18 a72 66 0 1 1 -40 121 l-28 18 10 -32 a66 66 0 0 1 58 -107z" fill="url(#q-b)" />
      <ellipse cx="88" cy="48" rx="30" ry="10" fill="#fff" opacity="0.2" transform="rotate(-20 88 48)" />
      <text x="112" y="116" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="86" fill="#fff">?</text>
    </svg>
  );
}

export function LaptopIllustration({ className }: P) {
  return (
    <svg viewBox="0 0 300 220" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="l-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E98A4B" />
          <stop offset="1" stopColor="#A8461C" />
        </linearGradient>
      </defs>
      <ellipse cx="150" cy="200" rx="130" ry="10" fill="#71351F" opacity="0.15" />
      <rect x="52" y="22" width="196" height="136" rx="12" fill="#3E1C11" />
      <rect x="62" y="32" width="176" height="116" rx="6" fill="url(#l-screen)" />
      <path d="M136 66 v44 l38 -22z" fill="#fff" opacity="0.95" />
      <Waveform x={80} y={132} width={140} height={14} bars={30} color="#FFE2C8" seed={0.7} />
      <path d="M24 160 h252 l-14 24 a8 8 0 0 1 -7 4 h-210 a8 8 0 0 1 -7 -4z" fill="#71351F" />
      <rect x="126" y="162" width="48" height="6" rx="3" fill="#542719" />
    </svg>
  );
}

export function ClapperIllustration({ className }: P) {
  return (
    <svg viewBox="0 0 240 200" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="cl-n" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F2A15F" />
          <stop offset="1" stopColor="#C65B24" />
        </linearGradient>
      </defs>
      <ellipse cx="120" cy="188" rx="100" ry="8" fill="#71351F" opacity="0.15" />
      <g transform="rotate(-6 100 110)">
        <rect x="24" y="66" width="150" height="104" rx="10" fill="#3E1C11" />
        <path d="M24 66 l146 -34 6 26 -146 34z" fill="#542719" />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${44 + i * 34} ${61 - i * 8} l20 -5 -14 26 -20 5z`} fill="#F4E7D8" />
        ))}
        <path d="M86 96 v44 l36 -22z" fill="#E98A4B" />
      </g>
      <g transform="rotate(10 186 120)">
        <rect x="150" y="78" width="70" height="86" rx="12" fill="url(#cl-n)" />
        <path d="M178 98 v30 a9 9 0 1 1 -5 -8 v-26 l26 -6 v28 a9 9 0 1 1 -5 -8 v-16z" fill="#fff" />
        <text x="185" y="156" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="15" fill="#fff">MP3</text>
      </g>
    </svg>
  );
}

export function FormatsIllustration({ className }: P) {
  const files = [
    { x: 20, label: "WAV", c: "#85874C", r: -10 },
    { x: 80, label: "MP3", c: "#C65B24", r: 0 },
    { x: 140, label: "M4A", c: "#71351F", r: 10 },
  ];
  return (
    <svg viewBox="0 0 240 200" className={className} aria-hidden="true">
      <ellipse cx="120" cy="186" rx="100" ry="8" fill="#71351F" opacity="0.15" />
      {files.map((f) => (
        <g key={f.label} transform={`rotate(${f.r} ${f.x + 40} 110)`}>
          <path d={`M${f.x} 50 h56 l24 24 v96 a8 8 0 0 1 -8 8 h-72 a8 8 0 0 1 -8 -8 v-112 a8 8 0 0 1 8 -8z`} fill="#FFFAF4" stroke="#E2C2A2" strokeWidth="2" />
          <rect x={f.x + 8} y={128} width="64" height="28" rx="6" fill={f.c} />
          <text x={f.x + 40} y={148} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="15" fill="#fff">{f.label}</text>
          <Waveform x={f.x + 12} y={98} width={56} height={30} bars={10} color={f.c} seed={f.x / 40 + 1} />
        </g>
      ))}
    </svg>
  );
}

export { Waveform };
