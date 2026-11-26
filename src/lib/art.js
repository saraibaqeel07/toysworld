/* =========================================================
   Illustration generator — used when a product has no photo.
   ========================================================= */
export const ART = (() => {
  const O = "#1F2A55"; // outline
  const shade = (hex, amt) => {
    const n = parseInt(hex.slice(1), 16);
    let r = (n >> 16) + amt, g = ((n >> 8) & 255) + amt, b = (n & 255) + amt;
    r = Math.max(0, Math.min(255, r)); g = Math.max(0, Math.min(255, g)); b = Math.max(0, Math.min(255, b));
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  };
  const wheel = (cx, cy, r) =>
    `<g class="art-wheel" style="transform-origin:${cx}px ${cy}px">
       <circle cx="${cx}" cy="${cy}" r="${r}" fill="#2A2F45" stroke="${O}" stroke-width="3"/>
       <circle cx="${cx}" cy="${cy}" r="${r * 0.45}" fill="#D9DEEA"/>
       <path d="M${cx - r * 0.45} ${cy}h${r * 0.9}M${cx} ${cy - r * 0.45}v${r * 0.9}" stroke="#8A93AD" stroke-width="2.5"/>
     </g>`;
  const spoke = (cx, cy, r, c) =>
    `<g class="art-wheel" style="transform-origin:${cx}px ${cy}px">
       <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${O}" stroke-width="5"/>
       <circle cx="${cx}" cy="${cy}" r="${r - 4}" fill="none" stroke="${c}" stroke-width="2"/>
       <path d="M${cx - r} ${cy}h${r * 2}M${cx} ${cy - r}v${r * 2}M${cx - r * .7} ${cy - r * .7}l${r * 1.4} ${r * 1.4}M${cx + r * .7} ${cy - r * .7}l${-r * 1.4} ${r * 1.4}" stroke="#9AA3BC" stroke-width="1.5"/>
       <circle cx="${cx}" cy="${cy}" r="4" fill="${O}"/>
     </g>`;
  const shadow = `<ellipse cx="120" cy="178" rx="92" ry="8" fill="#1F2A55" opacity=".12"/>`;

  const shapes = {
    car: c => `${shadow}
      <path d="M30 120c0-14 10-22 26-22h20l18-24c4-5 9-7 15-7h34c8 0 14 3 19 9l18 22h20c15 0 24 9 24 22v20c0 6-4 10-10 10H40c-6 0-10-4-10-10z" fill="${c}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M100 78h20v22H84zM128 78h18c5 0 8 2 11 6l12 16h-41z" fill="#BFE3FF" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M40 116c4-6 10-8 18-8h120" stroke="${shade(c, 50)}" stroke-width="5" stroke-linecap="round" fill="none"/>
      <circle cx="204" cy="118" r="7" fill="#FFF3B0" stroke="${O}" stroke-width="3"/>
      <rect x="28" y="116" width="10" height="8" rx="3" fill="#F25C54" stroke="${O}" stroke-width="2"/>
      ${wheel(70, 152, 22)}${wheel(176, 152, 22)}`,

    jeep: c => `${shadow}
      <path d="M86 58h50c6 0 10 4 10 10v22H76V68c0-6 4-10 10-10z" fill="none" stroke="${O}" stroke-width="5"/>
      <path d="M86 62h48v26H84z" fill="#BFE3FF" opacity=".7"/>
      <path d="M26 98h170c14 0 22 8 22 20v20c0 6-4 10-10 10H32c-6 0-10-4-10-10v-36c0-2 2-4 4-4z" fill="${c}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <rect x="160" y="104" width="44" height="12" rx="4" fill="${shade(c, -40)}" stroke="${O}" stroke-width="2"/>
      <path d="M166 104v12M174 104v12M182 104v12M190 104v12M198 104v12" stroke="${O}" stroke-width="1.5"/>
      <circle cx="210" cy="124" r="6" fill="#FFF3B0" stroke="${O}" stroke-width="3"/>
      <path d="M32 112h110" stroke="${shade(c, 50)}" stroke-width="5" stroke-linecap="round"/>
      ${wheel(62, 150, 26)}${wheel(176, 150, 26)}`,

    bike: c => `${shadow}
      ${spoke(64, 140, 34, c)}${spoke(178, 140, 34, c)}
      <path d="M64 140l40-52h62l12 52M104 88l18 52 44-52M122 140l-18-52" fill="none" stroke="${c}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M96 76h26" stroke="${O}" stroke-width="8" stroke-linecap="round"/>
      <path d="M166 88l-6-26h20" fill="none" stroke="${O}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="122" cy="140" r="9" fill="${shade(c, -40)}" stroke="${O}" stroke-width="3"/>
      <rect x="168" y="66" width="28" height="18" rx="4" fill="#FFF3B0" stroke="${O}" stroke-width="3"/>`,

    trike: c => `${shadow}
      ${spoke(170, 136, 38, c)}${wheel(56, 158, 16)}${wheel(90, 158, 16)}
      <path d="M72 150l28-50h40l30 36" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M86 92c0-10 6-16 16-16h18c8 0 12 6 12 14v12H86z" fill="${shade(c, -30)}" stroke="${O}" stroke-width="4"/>
      <path d="M170 136l-12-64" stroke="${O}" stroke-width="6" stroke-linecap="round"/>
      <path d="M144 70h30" stroke="${O}" stroke-width="8" stroke-linecap="round"/>
      <path d="M60 96l-10-50" stroke="${O}" stroke-width="5" stroke-linecap="round"/>
      <path d="M30 44c20-22 70-22 90 0z" fill="#FFC928" stroke="${O}" stroke-width="3" opacity=".9"/>`,

    scooter: c => `${shadow}
      ${wheel(56, 158, 16)}${wheel(186, 158, 16)}
      <path d="M50 146h120c8 0 12-4 14-10l2-6" fill="none" stroke="${c}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M186 158l-14-110" stroke="${O}" stroke-width="7" stroke-linecap="round"/>
      <path d="M150 46h44" stroke="${c}" stroke-width="10" stroke-linecap="round"/>
      <path d="M150 46h8M186 46h8" stroke="${O}" stroke-width="10" stroke-linecap="round"/>
      <circle cx="56" cy="158" r="20" fill="none" stroke="#FFC928" stroke-width="3" opacity=".7" class="art-glow"/>
      <circle cx="186" cy="158" r="20" fill="none" stroke="#FFC928" stroke-width="3" opacity=".7" class="art-glow"/>`,

    toy: c => `${shadow}
      <circle cx="78" cy="48" r="20" fill="${c}" stroke="${O}" stroke-width="4"/>
      <circle cx="162" cy="48" r="20" fill="${c}" stroke="${O}" stroke-width="4"/>
      <circle cx="78" cy="48" r="9" fill="${shade(c, 50)}"/><circle cx="162" cy="48" r="9" fill="${shade(c, 50)}"/>
      <ellipse cx="120" cy="138" rx="56" ry="40" fill="${c}" stroke="${O}" stroke-width="4"/>
      <ellipse cx="120" cy="144" rx="30" ry="24" fill="${shade(c, 50)}"/>
      <circle cx="120" cy="80" r="46" fill="${c}" stroke="${O}" stroke-width="4"/>
      <ellipse cx="120" cy="96" rx="20" ry="15" fill="${shade(c, 55)}"/>
      <circle cx="102" cy="72" r="6" fill="${O}"/><circle cx="138" cy="72" r="6" fill="${O}"/>
      <circle cx="104" cy="70" r="2" fill="#fff"/><circle cx="140" cy="70" r="2" fill="#fff"/>
      <ellipse cx="120" cy="90" rx="7" ry="5" fill="${O}"/>
      <path d="M112 100q8 7 16 0" fill="none" stroke="${O}" stroke-width="3" stroke-linecap="round"/>
      <path d="M100 118l20 8 20-8-6 14h-28z" fill="#F25C54" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`,

    doll: c => `${shadow}
      <path d="M40 92l80-56 80 56z" fill="${shade(c, -20)}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <rect x="54" y="90" width="132" height="84" fill="#FFF4F8" stroke="${O}" stroke-width="4"/>
      <path d="M54 132h132" stroke="${O}" stroke-width="3"/>
      <rect x="70" y="100" width="28" height="24" rx="3" fill="#BFE3FF" stroke="${O}" stroke-width="3"/>
      <rect x="142" y="100" width="28" height="24" rx="3" fill="#BFE3FF" stroke="${O}" stroke-width="3"/>
      <rect x="70" y="142" width="28" height="22" rx="3" fill="#FFE27A" stroke="${O}" stroke-width="3" class="art-glow"/>
      <path d="M110 174v-30c0-6 4-10 10-10s10 4 10 10v30z" fill="${c}" stroke="${O}" stroke-width="3"/>
      <circle cx="120" cy="70" r="10" fill="#FFE27A" stroke="${O}" stroke-width="3"/>`,

    blocks: c => `${shadow}
      <rect x="44" y="118" width="56" height="56" rx="8" fill="#F25C54" stroke="${O}" stroke-width="4"/>
      <rect x="104" y="118" width="56" height="56" rx="8" fill="#3F7FD1" stroke="${O}" stroke-width="4"/>
      <rect x="164" y="118" width="40" height="56" rx="8" fill="#4CC38A" stroke="${O}" stroke-width="4"/>
      <rect x="74" y="58" width="56" height="56" rx="8" fill="#FFC928" stroke="${O}" stroke-width="4" class="art-bob"/>
      <rect x="134" y="58" width="56" height="56" rx="8" fill="${c}" stroke="${O}" stroke-width="4"/>
      <text x="72" y="158" font-family="Baloo 2, sans-serif" font-weight="800" font-size="34" fill="#fff" text-anchor="middle">A</text>
      <text x="132" y="158" font-family="Baloo 2, sans-serif" font-weight="800" font-size="34" fill="#fff" text-anchor="middle">B</text>
      <text x="102" y="98" font-family="Baloo 2, sans-serif" font-weight="800" font-size="34" fill="${O}" text-anchor="middle" class="art-bob">C</text>
      <text x="162" y="98" font-family="Baloo 2, sans-serif" font-weight="800" font-size="30" fill="#fff" text-anchor="middle">1</text>`,
  };

  return function render(type, color = "#3F7FD1", label = "") {
    const fn = shapes[type] || shapes.toy;
    return `<svg class="art" viewBox="0 0 240 190" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${fn(color)}</svg>`;
  };
})();
