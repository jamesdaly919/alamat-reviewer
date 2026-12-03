// Alamat's doodle creatures, redrawn in color with a little Christmas flair.
// Each one is based on a drawing he made in the margins of his tests.
(function () {
  const OL = 'stroke="#2a1b3d" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';

  function hat(x, y, rot, s) {
    return `<g class="xmas" transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
      <path d="M-34 6 Q-10 -60 30 -44 Q8 -30 26 6 Z" fill="#e0483e" ${OL}/>
      <circle cx="32" cy="-44" r="10" fill="#fff" ${OL}/>
      <rect x="-40" y="-2" width="72" height="16" rx="8" fill="#fff" ${OL}/>
    </g>`;
  }
  function eye(x, y, r, look) {
    const dx = look || 0;
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" ${OL}/>
      <circle cx="${x + dx}" cy="${y + 1}" r="${r * 0.48}" fill="#2a1b3d"/>
      <circle cx="${x + dx - r * 0.18}" cy="${y - r * 0.2}" r="${r * 0.16}" fill="#fff"/>`;
  }

  const C = {};

  // From the big spiral-mouth monster with horns (Christian Living test, back page).
  C.chomper = {
    name: "Chomper", from: "the round monster with a swirly, toothy mouth",
    bio: "Chomper's swirl mouth can eat a whole bibingka in one bite. He only chomps the WRONG answers.",
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <path d="M52 52 Q40 18 62 14 Q60 34 74 44 Z" fill="#ffd25e" ${OL}/>
      <path d="M148 52 Q160 18 138 14 Q140 34 126 44 Z" fill="#ffd25e" ${OL}/>
      <ellipse cx="100" cy="112" rx="80" ry="74" fill="#22b8a0" ${OL}/>
      <ellipse cx="72" cy="80" rx="18" ry="10" fill="#5fd9c4" opacity=".7"/>
      ${eye(74, 70, 13, 2)}${eye(126, 70, 13, -2)}
      <circle cx="104" cy="128" r="44" fill="#7a1f3d" ${OL}/>
      <path d="M66 112 l8 10 l6 -12 l8 10 l6 -12 l8 10 l6 -12 l8 10 l6 -12 l8 10 l6 -10 M64 146 l8 -9 l7 11 l7 -11 l7 11 l7 -11 l7 11 l7 -11 l7 11 l7 -11 l7 10" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
      <path d="M104 128 m-6 0 a6 6 0 1 1 12 0 a12 12 0 1 1 -24 0 a18 18 0 1 1 36 0" fill="none" stroke="#ff8fa3" stroke-width="5" stroke-linecap="round"/>
      <path d="M28 120 Q8 128 16 150 M172 120 Q192 128 184 150" fill="none" ${OL}/>
      ${hat(100, 42, -8, 0.9)}
    </svg>`
  };

  // From the box-headed creature with six arms and a curly segmented tail (Math quiz).
  C.boxbot = {
    name: "Boxbot Six", from: "the angry box-head with six arms and a curly tail",
    bio: "Six arms means Boxbot can count on twelve hands' worth of fingers. Grumpy face, very good at sums.",
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <path d="M104 150 Q110 176 132 178 Q156 178 150 160 Q146 150 136 156" fill="none" stroke="#2a1b3d" stroke-width="14" stroke-linecap="round"/>
      <path d="M104 150 Q110 176 132 178 Q156 178 150 160 Q146 150 136 156" fill="none" stroke="#b27cf0" stroke-width="8" stroke-linecap="round" stroke-dasharray="6 4"/>
      <g fill="#b27cf0" ${OL}>
        <rect x="84" y="94" width="32" height="16" rx="7"/>
        <rect x="86" y="108" width="28" height="15" rx="7"/>
        <rect x="88" y="121" width="24" height="14" rx="7"/>
        <rect x="91" y="133" width="18" height="14" rx="7"/>
      </g>
      <g fill="none" ${OL}>
        <path d="M86 100 Q66 96 56 82"/><path d="M114 100 Q134 96 144 82"/>
        <path d="M87 114 Q64 116 52 112"/><path d="M113 114 Q136 116 148 112"/>
        <path d="M89 128 Q70 136 60 146"/><path d="M111 128 Q130 136 140 146"/>
      </g>
      <g fill="#ffb15e" ${OL}>
        <circle cx="54" cy="80" r="7"/><circle cx="146" cy="80" r="7"/>
        <circle cx="50" cy="112" r="7"/><circle cx="150" cy="112" r="7"/>
        <circle cx="58" cy="148" r="7"/><circle cx="142" cy="148" r="7"/>
      </g>
      <rect x="56" y="34" width="88" height="62" rx="8" fill="#f08a24" ${OL}/>
      <path d="M56 46 L72 22 L160 22 L144 34" fill="#ffb15e" ${OL}/>
      <path d="M144 34 L160 22 L160 80 L144 96" fill="#c8661a" ${OL}/>
      <rect x="66" y="44" width="68" height="42" rx="5" fill="#fff4dd" ${OL}/>
      <path d="M76 54 L94 62 M124 54 L106 62" ${OL}/>
      <circle cx="88" cy="66" r="5" fill="#2a1b3d"/><circle cx="112" cy="66" r="5" fill="#2a1b3d"/>
      <path d="M88 79 Q100 73 112 79" fill="none" ${OL}/>
      ${hat(108, 22, 10, 0.75)}
    </svg>`
  };

  // From the spiky sun with the sly grin (Math patterns quiz scene).
  C.sunny = {
    name: "Sunny Grin", from: "the spiky sun with the sneaky smile",
    bio: "Sunny watches over Mandaluyong from the sky and knows every festival by heart.",
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <g fill="#ffcf3a" ${OL}>
        ${Array.from({ length: 14 }, (_, i) => {
          const a = (i / 14) * Math.PI * 2, r1 = 58, r2 = 90, w = 0.2;
          const p = (r, t) => `${(104 + r * Math.cos(t)).toFixed(1)} ${(110 + r * Math.sin(t)).toFixed(1)}`;
          return `<path d="M${p(r1, a - w)} L${p(r2, a)} L${p(r1, a + w)} Z"/>`;
        }).join("")}
      </g>
      <circle cx="104" cy="110" r="60" fill="#ffb21e" ${OL}/>
      <circle cx="82" cy="128" r="9" fill="#ff7a59" opacity=".55"/><circle cx="130" cy="128" r="9" fill="#ff7a59" opacity=".55"/>
      <path d="M76 90 L96 98 M134 90 L114 98" ${OL}/>
      <ellipse cx="88" cy="106" rx="6" ry="7" fill="#2a1b3d"/><ellipse cx="120" cy="106" rx="6" ry="7" fill="#2a1b3d"/>
      <path d="M80 128 Q100 150 128 130" fill="#fff" ${OL}/>
      <path d="M118 136 q6 10 -2 14" fill="#ff8fa3" ${OL}/>
      ${hat(110, 56, 14, 0.85)}
    </svg>`
  };

  // From the giant V-headed monster with the little worm friend on top (Math patterns scene).
  C.bigv = {
    name: "Big V & Wormy", from: "the giant muscly V-head guy and the worm riding on his head",
    bio: "Big V is the strongest creature in the crew. He flexes his muscles and does push-ups between science facts. Wormy rides on top and cheers him on.",
    svg: `<svg viewBox="0 -14 200 214" xmlns="http://www.w3.org/2000/svg">
      <g fill="#3e9a34" ${OL}>
        <rect x="70" y="170" width="24" height="28" rx="8"/><rect x="106" y="170" width="24" height="28" rx="8"/>
      </g>
      <path d="M48 100 Q24 104 20 84 L22 58" fill="none" stroke="#2a1b3d" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M48 100 Q24 104 20 84 L22 58" fill="none" class="tube" stroke="#5cc24a" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M152 100 Q176 104 180 84 L178 58" fill="none" stroke="#2a1b3d" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M152 100 Q176 104 180 84 L178 58" fill="none" class="tube" stroke="#5cc24a" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="30" cy="80" rx="13" ry="11" fill="#6fd65c" ${OL}/>
      <ellipse cx="170" cy="80" rx="13" ry="11" fill="#6fd65c" ${OL}/>
      <path d="M24 80 Q30 74 36 80 M164 80 Q170 74 176 80" fill="none" stroke="#3e9a34" stroke-width="3" stroke-linecap="round"/>
      <circle cx="22" cy="52" r="11" fill="#5cc24a" ${OL}/><circle cx="178" cy="52" r="11" fill="#5cc24a" ${OL}/>
      <path d="M16 50 L28 50 M172 50 L184 50" ${OL} stroke-width="3"/>
      <path d="M44 96 Q100 82 156 96 L136 166 L64 166 Z" fill="#5cc24a" ${OL}/>
      <path d="M58 104 Q78 94 98 104 L98 124 Q78 134 62 122 Z" fill="#6fd65c" ${OL}/>
      <path d="M142 104 Q122 94 102 104 L102 124 Q122 134 138 122 Z" fill="#6fd65c" ${OL}/>
      <circle cx="80" cy="118" r="2.6" fill="#2a1b3d"/><circle cx="120" cy="118" r="2.6" fill="#2a1b3d"/>
      <g fill="#6fd65c" stroke="#2a1b3d" stroke-width="3">
        <rect x="86" y="130" width="13" height="9" rx="4"/><rect x="101" y="130" width="13" height="9" rx="4"/>
        <rect x="86" y="141" width="13" height="9" rx="4"/><rect x="101" y="141" width="13" height="9" rx="4"/>
        <rect x="87" y="152" width="12" height="9" rx="4"/><rect x="101" y="152" width="12" height="9" rx="4"/>
      </g>
      <path d="M70 140 Q76 150 72 160 M130 140 Q124 150 128 160" fill="none" stroke="#3e9a34" stroke-width="4" stroke-linecap="round"/>
      <path d="M62 162 L138 162 L134 180 L104 180 L100 172 L96 180 L66 180 Z" fill="#e0483e" ${OL}/>
      <rect x="60" y="158" width="80" height="10" rx="5" fill="#fff" ${OL} stroke-width="3"/>
      <path d="M50 4 Q64 0 76 18 L100 34 L124 18 Q136 0 150 4 Q156 48 136 74 Q120 92 100 92 Q80 92 64 74 Q44 48 50 4 Z" fill="#5cc24a" ${OL}/>
      <path d="M62 24 Q66 40 62 54 M138 24 Q134 40 138 54" fill="none" stroke="#3e9a34" stroke-width="4" stroke-linecap="round"/>
      <path d="M70 40 L90 50 M130 40 L110 50" ${OL}/>
      ${eye(82, 58, 9, 2)}${eye(118, 58, 9, -2)}
      <path d="M80 74 Q100 88 120 74 Z" fill="#fff" ${OL}/>
      <path d="M90 76 L90 81 M100 77 L100 84 M110 76 L110 81" stroke="#2a1b3d" stroke-width="2.5"/>
      <path d="M134 10 Q140 -6 136 -18 Q134 -28 144 -28 Q156 -26 152 -12 Q148 0 148 10" fill="#ff9bb0" ${OL}/>
      <path d="M137 -4 L150 -2" ${OL} stroke-width="3"/>
      <circle cx="141" cy="-20" r="2.2" fill="#2a1b3d"/><circle cx="149" cy="-19" r="2.2" fill="#2a1b3d"/>
      <path d="M141 -14 Q145 -11 149 -14" fill="none" stroke="#2a1b3d" stroke-width="2.5" stroke-linecap="round"/>
      ${hat(146, -27, 12, 0.32)}
    </svg>`
  };

  // From the triangle-headed creature with a curly antenna (English test).
  C.antenna = {
    name: "Captain Curl", from: "the upside-down triangle head with the curly antenna and the big fist",
    bio: "Captain Curl's curly antenna picks up every capital letter and period in a sentence. SWAG detector on!",
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <path d="M100 40 Q94 22 104 14 Q116 8 120 18 Q122 28 112 28 Q106 26 110 20" fill="none" ${OL}/>
      <ellipse cx="100" cy="166" rx="34" ry="24" fill="#ffd25e" ${OL}/>
      <path d="M84 186 L80 198 M116 186 L120 198" ${OL}/>
      <path d="M44 96 Q22 104 24 126" fill="none" stroke="#2a1b3d" stroke-width="12" stroke-linecap="round"/>
      <path d="M44 96 Q22 104 24 126" fill="none" class="tube" stroke="#ffd25e" stroke-width="5" stroke-linecap="round"/>
      <circle cx="24" cy="134" r="13" fill="#ffd25e" ${OL}/>
      <path d="M17 130 L31 130 M17 136 L31 136" ${OL} stroke-width="3"/>
      <path d="M156 96 Q178 90 180 70" fill="none" stroke="#2a1b3d" stroke-width="12" stroke-linecap="round"/>
      <path d="M156 96 Q178 90 180 70" fill="none" class="tube" stroke="#ffd25e" stroke-width="5" stroke-linecap="round"/>
      <circle cx="180" cy="64" r="9" fill="#ffd25e" ${OL}/>
      <path d="M30 42 L170 42 L100 160 Z" fill="#e0483e" ${OL}/>
      <path d="M44 50 L156 50 L144 70 L56 70 Z" fill="#ff7b6e" opacity=".5"/>
      ${eye(78, 74, 11, 2)}${eye(122, 74, 11, -2)}
      <path d="M86 102 L114 102 L100 136 Z" fill="#7a1f3d" ${OL}/>
      <path d="M88 104 L92 112 L96 104 L100 112 L104 104 L108 112 L112 104" fill="#fff" stroke="#2a1b3d" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="110" cy="20" r="0"/>
      ${hat(56, 40, -20, 0.6)}
    </svg>`
  };

  // From the big round creature with zigzag fur (drawn sideways in the notebook).
  C.fuzzball = {
    name: "Fuzzle", from: "the big creature in a tall top hat with zigzag fur",
    bio: "Fuzzle is soft, kind and always the first to say sorry. It never takes off its tall top hat. Hugs are its superpower.",
    svg: `<svg viewBox="0 -24 200 224" xmlns="http://www.w3.org/2000/svg">
      <path d="${(() => {
        let d = ""; const n = 26;
        for (let i = 0; i <= n; i++) {
          const a = (i / n) * Math.PI * 2, r = i % 2 ? 66 : 80;
          d += `${i ? "L" : "M"}${(100 + r * Math.cos(a)).toFixed(1)} ${(112 + r * Math.sin(a)).toFixed(1)} `;
        }
        return d + "Z";
      })()}" fill="#8a5bd6" ${OL}/>
      <circle cx="100" cy="114" r="56" fill="#a983ee"/>
      ${eye(80, 100, 14, 3)}${eye(122, 100, 14, -3)}
      <ellipse cx="68" cy="126" rx="9" ry="6" fill="#ff8fc0" opacity=".7"/><ellipse cx="134" cy="126" rx="9" ry="6" fill="#ff8fc0" opacity=".7"/>
      <path d="M86 130 Q101 146 116 130" fill="#7a1f3d" ${OL}/>
      <path d="M60 176 L56 192 M140 176 L144 192" ${OL}/>
      <g class="xmas">
        <path d="M40 150 Q70 170 100 160 Q130 170 160 150" fill="none" stroke="#4aa53c" stroke-width="10" stroke-linecap="round"/>
        <path d="M40 150 Q70 170 100 160 Q130 170 160 150" fill="none" stroke="#e0483e" stroke-width="10" stroke-linecap="round" stroke-dasharray="10 12"/>
      </g>
      <g transform="rotate(-6 100 30)">
        <rect x="70" y="-20" width="60" height="58" rx="5" fill="#3a2a5c" ${OL}/>
        <rect x="70" y="20" width="60" height="11" fill="#e0483e" ${OL} stroke-width="3"/>
        <rect x="54" y="36" width="92" height="12" rx="6" fill="#3a2a5c" ${OL}/>
        <g class="xmas"><circle cx="118" cy="22" r="4" fill="#e0483e" ${OL} stroke-width="2"/><circle cx="124" cy="25" r="4" fill="#e0483e" ${OL} stroke-width="2"/><path d="M104 24 Q110 14 118 20 Q112 28 104 24 Z" fill="#2f9e57" ${OL} stroke-width="2"/></g>
      </g>
    </svg>`
  };

  // From the toothy dinosaur-jaw creature (Math patterns scene).
  C.dino = {
    name: "Chompasaurus", from: "the dinosaur creature with the giant toothy jaw",
    bio: "With this many teeth, Chompasaurus brushes three times a day. Ask him about toothbrushes!",
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <path d="M60 190 L60 140 Q50 110 70 96 L120 96 Q150 104 146 150 L146 190 Z" fill="#2f7fd8" ${OL}/>
      <path d="M78 120 Q100 112 124 120 M80 140 Q100 132 122 140 M82 160 Q100 152 120 160" fill="none" stroke="#7cb6f2" stroke-width="5" stroke-linecap="round"/>
      <path d="M40 104 Q20 50 70 30 Q130 8 176 44 Q186 60 172 66 L60 76 Z" fill="#4a97e8" ${OL}/>
      <path d="M60 76 L172 66 Q176 90 150 100 L70 106 Q50 104 60 76 Z" fill="#4a97e8" ${OL}/>
      <path d="M62 76 L172 66 L166 84 L72 92 Z" fill="#7a1f3d"/>
      <path d="M66 76 l6 12 l6 -13 l6 12 l6 -13 l6 12 l6 -13 l6 12 l6 -13 l6 12 l6 -13 l6 12 l6 -13 l6 12 l6 -13 l6 12 l6 -13 l6 10" fill="#fff" ${OL} stroke-width="3"/>
      <path d="M72 92 l6 -10 l6 10 l6 -10 l6 10 l6 -10 l6 10 l6 -10 l6 10 l6 -10 l6 10 l6 -10 l6 10 l6 -10 l6 10 l6 -9" fill="#fff" ${OL} stroke-width="3"/>
      ${eye(120, 42, 11, 3)}
      <path d="M106 26 L132 32" ${OL}/>
      <path d="M58 52 Q52 30 70 28" fill="none" stroke="#7cb6f2" stroke-width="5" stroke-linecap="round"/>
      <rect x="150" y="112" width="40" height="8" rx="4" fill="#ffcf3a" ${OL} stroke-width="3" transform="rotate(-30 150 116)"/>
      <rect x="180" y="92" width="10" height="12" rx="3" fill="#fff" ${OL} stroke-width="3" transform="rotate(-30 150 116)"/>
      ${hat(94, 28, -18, 0.75)}
    </svg>`
  };

  window.CREATURES = C;
})();
