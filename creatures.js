// Alamat's doodle creatures, redrawn in color with a little Christmas flair.
// Each one is based on a drawing he made in the margins of his tests.
(function () {
  const OL = 'stroke="#2a1b3d" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';

  function hat(x, y, rot, s) {
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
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
    name: "Big V & Wormy", from: "the giant V-head monster and the worm riding on it",
    bio: "Big V is huge but gentle and loves plants. Wormy rides on top and shouts science facts.",
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <path d="M40 182 L40 150 Q40 128 64 126 L136 126 Q160 128 160 150 L160 182 Z" fill="#3e9a34" ${OL}/>
      <circle cx="80" cy="158" r="4" fill="#2a1b3d"/><circle cx="120" cy="158" r="4" fill="#2a1b3d"/>
      <path d="M36 36 Q60 30 76 52 L100 70 L124 52 Q140 30 164 36 Q172 90 148 124 Q124 146 100 146 Q76 146 52 124 Q28 90 36 36 Z" fill="#5cc24a" ${OL}/>
      <path d="M52 60 Q60 80 54 100 M148 60 Q140 80 146 100" fill="none" stroke="#3e9a34" stroke-width="5" stroke-linecap="round"/>
      <path d="M66 82 L88 92 M134 82 L112 92" ${OL}/>
      ${eye(80, 100, 10, 2)}${eye(120, 100, 10, -2)}
      <path d="M78 122 Q100 138 122 122" fill="#fff" ${OL}/>
      <path d="M140 52 Q146 30 142 14 Q140 2 150 2 Q162 4 158 18 Q152 34 152 50" fill="#ff9bb0" ${OL}/>
      <path d="M142 26 L156 28 M144 38 L154 40" ${OL} stroke-width="3"/>
      <circle cx="148" cy="8" r="2.2" fill="#2a1b3d"/><circle cx="156" cy="9" r="2.2" fill="#2a1b3d"/>
      <path d="M148 14 Q152 17 156 14" fill="none" stroke="#2a1b3d" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M44 34 Q50 14 70 20 Q66 30 76 40" fill="#e0483e" ${OL}/>
      <circle cx="44" cy="30" r="7" fill="#fff" ${OL}/>
    </svg>`
  };

  // From the triangle-headed creature with a curly antenna (English test).
  C.antenna = {
    name: "Captain Curl", from: "the triangle-head with the curly antenna",
    bio: "Captain Curl's antenna picks up every capital letter and period in a sentence. SWAG detector on!",
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <path d="M100 40 Q96 20 108 16 Q122 14 120 28 Q118 38 108 34 Q102 30 108 26" fill="none" ${OL}/>
      <circle cx="108" cy="26" r="0" />
      <path d="M100 42 L160 140 Q100 156 40 140 Z" fill="#e0483e" ${OL}/>
      <path d="M100 42 L120 76 L80 76 Z" fill="#ff7b6e" opacity=".55"/>
      <rect x="64" y="140" width="72" height="34" rx="14" fill="#ffd25e" ${OL}/>
      <path d="M74 174 L70 190 M126 174 L130 190" ${OL}/>
      <path d="M58 128 Q30 120 26 100" fill="none" ${OL}/>
      <circle cx="24" cy="94" r="11" fill="#ffd25e" ${OL}/>
      <path d="M142 128 Q172 132 176 150" fill="none" ${OL}/>
      <circle cx="177" cy="156" r="9" fill="#ffd25e" ${OL}/>
      ${eye(86, 108, 11, 2)}${eye(116, 108, 11, -2)}
      <path d="M86 128 Q101 138 116 128" fill="none" ${OL}/>
      <path d="M58 140 Q100 150 142 140" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="2 10" stroke-linecap="round"/>
      <circle cx="114" cy="22" r="7" fill="#ffd25e" ${OL}/>
    </svg>`
  };

  // From the big round creature with zigzag fur (drawn sideways in the notebook).
  C.fuzzball = {
    name: "Fuzzle", from: "the big round creature with zigzag fur",
    bio: "Fuzzle is soft, kind and always the first to say sorry. Hugs are its superpower.",
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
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
      <path d="M40 150 Q70 170 100 160 Q130 170 160 150" fill="none" stroke="#4aa53c" stroke-width="10" stroke-linecap="round"/>
      <path d="M40 150 Q70 170 100 160 Q130 170 160 150" fill="none" stroke="#e0483e" stroke-width="10" stroke-linecap="round" stroke-dasharray="10 12"/>
      ${hat(104, 50, -6, 0.85)}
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
