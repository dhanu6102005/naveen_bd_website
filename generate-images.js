const fs = require('fs');
const path = require('path');

const images = [
  {
    name: 'memory-1.svg',
    title: 'Childhood Adventures',
    subtitle: 'Where it all began • Timeless Memories',
    accent: '#FFD700',
    bg1: '#1a103c', bg2: '#080812',
    icon: '🚀',
    quote: 'From toy cars to building dreams together.'
  },
  {
    name: 'memory-2.svg',
    title: 'The Unstoppable Duo',
    subtitle: 'Partners In Crime • Laughter & Chaos',
    accent: '#713FE3',
    bg1: '#261245', bg2: '#080812',
    icon: '⚡',
    quote: 'Double the trouble, ten times the fun!'
  },
  {
    name: 'memory-3.svg',
    title: 'Epic Mountain Road Trip',
    subtitle: 'Chasing Sunsets • Brotherhood Journey',
    accent: '#FFAC1C',
    bg1: '#361527', bg2: '#080812',
    icon: '🏔️',
    quote: 'Every road is an adventure when you ride shotgun.'
  },
  {
    name: 'memory-4.svg',
    title: 'Milestones & Proud Sibling',
    subtitle: 'Your Wins Are My Greatest Pride',
    accent: '#4ADE80',
    bg1: '#0e2b26', bg2: '#080812',
    icon: '🎓',
    quote: 'Nobody deserved this success more than you.'
  },
  {
    name: 'memory-5.svg',
    title: 'Late Night Talks & Big Dreams',
    subtitle: 'Under The Starlit Midnight Sky',
    accent: '#38BDF8',
    bg1: '#0f233a', bg2: '#080812',
    icon: '🌌',
    quote: 'The midnight talks that made us who we are.'
  },
  {
    name: 'memory-6.svg',
    title: 'Forever My Superhero',
    subtitle: 'The Greatest Brother In The Universe',
    accent: '#F43F5E',
    bg1: '#351125', bg2: '#080812',
    icon: '👑',
    quote: 'More than a brother, my lifelong anchor and hero.'
  }
];

const outDir = path.join(__dirname, 'assets', 'images');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

images.forEach(img => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%">
  <defs>
    <linearGradient id="bg_${img.name.replace(/[^a-zA-Z0-9]/g, '')}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${img.bg1}"/>
      <stop offset="100%" stop-color="${img.bg2}"/>
    </linearGradient>
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FFF3A7"/>
      <stop offset="50%" stop-color="#FFD700"/>
      <stop offset="100%" stop-color="#B38728"/>
    </linearGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="10" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
    <radialGradient id="orb_${img.name.replace(/[^a-zA-Z0-9]/g, '')}" cx="50%" cy="38%" r="50%">
      <stop offset="0%" stop-color="${img.accent}" stop-opacity="0.38"/>
      <stop offset="100%" stop-color="${img.accent}" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- Deep luxury backdrop -->
  <rect width="800" height="600" rx="20" fill="url(#bg_${img.name.replace(/[^a-zA-Z0-9]/g, '')})"/>
  <circle cx="400" cy="240" r="240" fill="url(#orb_${img.name.replace(/[^a-zA-Z0-9]/g, '')})"/>

  <!-- Ornate Luxury Double Border -->
  <rect x="25" y="25" width="750" height="550" rx="16" fill="none" stroke="rgba(255, 215, 0, 0.22)" stroke-width="1.5" stroke-dasharray="6 4"/>
  <rect x="35" y="35" width="730" height="530" rx="12" fill="none" stroke="rgba(113, 63, 227, 0.35)" stroke-width="1"/>

  <!-- Corner Golden Accents -->
  <circle cx="35" cy="35" r="4.5" fill="#FFD700"/>
  <circle cx="765" cy="35" r="4.5" fill="#FFD700"/>
  <circle cx="35" cy="565" r="4.5" fill="#FFD700"/>
  <circle cx="765" cy="565" r="4.5" fill="#FFD700"/>

  <!-- Decorative Stars -->
  <g fill="#FFD700" opacity="0.65">
    <circle cx="120" cy="90" r="2.5"/>
    <circle cx="210" cy="160" r="1.5"/>
    <circle cx="670" cy="110" r="2"/>
    <circle cx="700" cy="230" r="1.5"/>
    <circle cx="110" cy="450" r="2"/>
    <circle cx="680" cy="480" r="2.5"/>
  </g>

  <!-- Center Emblem -->
  <g transform="translate(400, 220)">
    <circle cx="0" cy="0" r="85" fill="rgba(255, 255, 255, 0.03)" stroke="${img.accent}" stroke-width="2" filter="url(#glow)"/>
    <circle cx="0" cy="0" r="72" fill="rgba(8, 8, 18, 0.7)" stroke="rgba(255, 215, 0, 0.3)" stroke-width="1.5"/>
    <text x="0" y="16" font-size="56" text-anchor="middle" dominant-baseline="central">${img.icon}</text>
  </g>

  <!-- Title & Subtitle -->
  <text x="400" y="365" font-family="'Playfair Display', Georgia, serif" font-size="34" font-weight="700" fill="url(#goldGrad)" text-anchor="middle" letter-spacing="1">${img.title}</text>
  <text x="400" y="405" font-family="'Poppins', sans-serif" font-size="14" font-weight="600" fill="#C4B5FD" text-anchor="middle" letter-spacing="2">${img.subtitle.toUpperCase()}</text>

  <!-- Heartfelt Quote Pill -->
  <g transform="translate(400, 470)">
    <rect x="-260" y="-22" width="520" height="44" rx="22" fill="rgba(255, 255, 255, 0.05)" stroke="rgba(255, 215, 0, 0.25)" stroke-width="1"/>
    <text x="0" y="5" font-family="'Poppins', sans-serif" font-size="15" font-style="italic" fill="#F8F9FA" text-anchor="middle">“${img.quote}”</text>
  </g>

  <!-- Footer Tip -->
  <text x="400" y="535" font-family="'Poppins', sans-serif" font-size="12" fill="rgba(255, 255, 255, 0.45)" text-anchor="middle">✦ Click to view high-res memory • Replace anytime in assets/images/ ✦</text>
</svg>`;

  fs.writeFileSync(path.join(outDir, img.name), svg, 'utf8');
});

console.log('Successfully generated all 6 memory placeholder SVGs.');

