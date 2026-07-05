const fs = require('fs');
const path = './src/app/page.module.css';
let css = fs.readFileSync(path, 'utf8');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 800" width="400" height="800">
  <defs>
    <linearGradient id="bezel" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#e0e0e0"/>
      <stop offset="50%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#999999"/>
    </linearGradient>
    <filter id="shadow">
      <feDropShadow dx="0" dy="25" stdDeviation="25" flood-color="#000" flood-opacity="0.3"/>
    </filter>
  </defs>
  
  <rect x="4" y="180" width="10" height="40" rx="3" fill="#a0a0a0"/>
  <rect x="4" y="240" width="10" height="80" rx="3" fill="#a0a0a0"/>
  <rect x="4" y="330" width="10" height="80" rx="3" fill="#a0a0a0"/>
  <rect x="386" y="270" width="10" height="110" rx="3" fill="#a0a0a0"/>

  <rect x="10" y="10" width="380" height="780" rx="55" ry="55" fill="none" stroke="url(#bezel)" stroke-width="16" filter="url(#shadow)"/>
  
  <rect x="18" y="18" width="364" height="764" rx="48" ry="48" fill="none" stroke="#000000" stroke-width="22"/>

  <rect x="130" y="29" width="140" height="35" rx="17.5" ry="17.5" fill="#000000"/>
  <circle cx="240" cy="46.5" r="7" fill="#111111"/>
  <circle cx="242" cy="48.5" r="2" fill="#333333"/>
  <circle cx="150" cy="46.5" r="4" fill="#1a1a1a"/>
</svg>`;

const b64 = Buffer.from(svg).toString('base64');
css = css.replace(/background-image: url\("data:image\/svg\+xml;charset=UTF-8,[^"]+"\);/, `background-image: url("data:image/svg+xml;base64,${b64}");`);

fs.writeFileSync(path, css);
