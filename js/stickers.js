(function () {
  function defs(idPrefix) {
    return `
      <defs>
        <filter id="${idPrefix}-diecut" x="-18%" y="-18%" width="136%" height="136%">
          <feMorphology in="SourceAlpha" result="DILATED" operator="dilate" radius="5.5" />
          <feFlood flood-color="#fffdfb" flood-opacity="0.97" result="WHITE" />
          <feComposite in="WHITE" in2="DILATED" operator="in" result="OUTLINE" />
          <feDropShadow dx="0" dy="8" stdDeviation="7" flood-color="#1a0514" flood-opacity="0.48" in="OUTLINE" result="SHADOW" />
          <feMerge>
            <feMergeNode in="SHADOW" />
            <feMergeNode in="OUTLINE" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="${idPrefix}-white" cx="42%" cy="32%" r="68%">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="68%" stop-color="#fff6f4" />
          <stop offset="100%" stop-color="#eedde0" />
        </radialGradient>
        <radialGradient id="${idPrefix}-dudu" cx="40%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#a8494c" />
          <stop offset="62%" stop-color="#843035" />
          <stop offset="100%" stop-color="#611e23" />
        </radialGradient>
        <radialGradient id="${idPrefix}-muzzle" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stop-color="#f5cfc6" />
          <stop offset="100%" stop-color="#dfaba1" />
        </radialGradient>
        <linearGradient id="${idPrefix}-heart" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ff6b9d" />
          <stop offset="100%" stop-color="#e81d5c" />
        </linearGradient>
        <linearGradient id="${idPrefix}-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffe799" />
          <stop offset="100%" stop-color="#f5a623" />
        </linearGradient>
      </defs>
    `;
  }

  function heartPath(cx, cy, s, fill, cls = "") {
    return `<path class="${cls}" d="M ${cx} ${cy + s * 0.42}
      C ${cx - s * 1.15} ${cy - s * 0.25}, ${cx - s * 0.65} ${cy - s * 1.15}, ${cx} ${cy - s * 0.42}
      C ${cx + s * 0.65} ${cy - s * 1.15}, ${cx + s * 1.15} ${cy - s * 0.25}, ${cx} ${cy + s * 0.42} Z"
      fill="${fill}" stroke="#3b2322" stroke-width="2.4" stroke-linejoin="round" />`;
  }

  function sparkle(cx, cy, r, fill = "#ffd873", cls = "stk-twinkle") {
    return `<path class="${cls}" d="M ${cx} ${cy - r} Q ${cx} ${cy} ${cx + r} ${cy} Q ${cx} ${cy} ${cx} ${cy + r} Q ${cx} ${cy} ${cx - r} ${cy} Q ${cx} ${cy} ${cx} ${cy - r} Z" fill="${fill}" />`;
  }

  const STICKERS = {
    hug(id) {
      return `
      <svg class="bubu-svg stk-hug" viewBox="0 0 290 235" role="img" aria-label="Cute white and dark red bears hugging with birthday gift">
        ${defs(id)}
        <g filter="url(#${id}-diecut)">
          <!-- Floating Hearts -->
          <g class="stk-float-1">${heartPath(146, 34, 15, `url(#${id}-heart)`)}</g>
          <g class="stk-float-2">${heartPath(110, 48, 10, "#ff8fb5")}</g>
          <g class="stk-float-3">${heartPath(184, 46, 10, "#ff5c8a")}</g>
          ${sparkle(60, 56, 8)}
          ${sparkle(234, 62, 7)}

          <!-- Soft ground shadow -->
          <ellipse cx="145" cy="206" rx="88" ry="12" fill="rgba(59,35,34,0.16)" />

          <!-- DUDU (Dark Red Bear - Right) -->
          <g class="stk-sway-right">
            <!-- Ears -->
            <circle cx="152" cy="78" r="16" fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.8" />
            <circle cx="153" cy="79" r="7.5" fill="#c97b78" />
            <circle cx="216" cy="80" r="16" fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.8" />
            <circle cx="215" cy="81" r="7.5" fill="#c97b78" />
            <!-- Chubby Body -->
            <path d="M 148 134 C 142 158, 144 196, 168 202 C 186 206, 212 204, 222 194 C 232 182, 232 152, 220 132 Z"
              fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.8" stroke-linejoin="round" />
            <!-- Feet -->
            <ellipse cx="168" cy="202" rx="14" ry="9" fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.6" />
            <ellipse cx="206" cy="202" rx="14" ry="9" fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.6" />
            <!-- Head -->
            <path d="M 140 112 C 140 78, 228 78, 228 112 C 228 140, 212 152, 184 152 C 156 152, 140 140, 140 112 Z"
              fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.8" />
            <!-- Muzzle -->
            <ellipse cx="182" cy="126" rx="18" ry="13" fill="url(#${id}-muzzle)" />
            <!-- Happy Eyes -->
            <path d="M 159 113 Q 165 106 171 113" fill="none" stroke="#3b2322" stroke-width="3.6" stroke-linecap="round" />
            <path d="M 193 113 Q 199 106 205 113" fill="none" stroke="#3b2322" stroke-width="3.6" stroke-linecap="round" />
            <!-- Rosy Cheeks -->
            <ellipse cx="154" cy="123" rx="9" ry="5.5" fill="#ff7d9e" opacity="0.72" />
            <ellipse cx="211" cy="123" rx="9" ry="5.5" fill="#ff7d9e" opacity="0.72" />
            <!-- Nose & Happy Smile -->
            <ellipse cx="182" cy="120" rx="4.8" ry="3.4" fill="#3b2322" />
            <path d="M 176 126 Q 182 133 188 126" fill="none" stroke="#3b2322" stroke-width="3" stroke-linecap="round" />

            <!-- Birthday Gift Box held on right -->
            <g transform="translate(192, 152) rotate(8)">
              <rect x="0" y="10" width="44" height="36" rx="7" fill="#ff6b9d" stroke="#3b2322" stroke-width="3.4" />
              <rect x="-3" y="4" width="50" height="12" rx="5" fill="#ff8ab3" stroke="#3b2322" stroke-width="3.4" />
              <rect x="18" y="4" width="8" height="42" fill="url(#${id}-gold)" stroke="#3b2322" stroke-width="2.4" />
              <path d="M 22 4 C 10 -8, 4 2, 16 6 M 22 4 C 34 -8, 40 2, 28 6" fill="url(#${id}-gold)" stroke="#3b2322" stroke-width="2.6" stroke-linejoin="round" />
            </g>
            <!-- Dudu hugging arm wrapping Bubu -->
            <path d="M 152 152 C 132 152, 122 166, 134 174 C 145 180, 158 170, 162 162"
              fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.6" stroke-linecap="round" />
          </g>

          <!-- BUBU (White Bear - Left) -->
          <g class="stk-sway-left">
            <!-- Ears -->
            <circle cx="76" cy="82" r="16" fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.8" />
            <circle cx="77" cy="83" r="7.5" fill="#ffd2dc" />
            <circle cx="138" cy="80" r="16" fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.8" />
            <circle cx="137" cy="81" r="7.5" fill="#ffd2dc" />
            <!-- Party Hat -->
            <g class="stk-hat-bob" transform="translate(88, 36) rotate(-14)">
              <path d="M 16 0 L 0 42 Q 16 48 32 42 Z" fill="#ff5c93" stroke="#3b2322" stroke-width="3.4" stroke-linejoin="round" />
              <path d="M 7 24 Q 16 28 25 24" fill="none" stroke="#ffd873" stroke-width="4" stroke-linecap="round" />
              <circle cx="16" cy="-2" r="7" fill="url(#${id}-gold)" stroke="#3b2322" stroke-width="3" />
            </g>
            <!-- Chubby Body -->
            <path d="M 68 134 C 58 156, 62 194, 82 202 C 102 207, 134 205, 144 192 C 154 176, 150 150, 138 132 Z"
              fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.8" stroke-linejoin="round" />
            <!-- Feet -->
            <ellipse cx="86" cy="202" rx="14" ry="9" fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.6" />
            <ellipse cx="126" cy="202" rx="14" ry="9" fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.6" />
            <!-- Head -->
            <path d="M 64 114 C 64 80, 150 80, 150 114 C 150 142, 135 154, 107 154 C 79 154, 64 142, 64 114 Z"
              fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.8" />
            <!-- Sparkling Eyes -->
            <g class="stk-blink">
              <circle cx="91" cy="116" r="4.8" fill="#3b2322" />
              <circle cx="89.5" cy="114.2" r="1.7" fill="#ffffff" />
              <circle cx="124" cy="116" r="4.8" fill="#3b2322" />
              <circle cx="122.5" cy="114.2" r="1.7" fill="#ffffff" />
            </g>
            <!-- Rosy Cheeks -->
            <ellipse cx="80" cy="126" rx="10" ry="6" fill="#ff9bb5" opacity="0.78" />
            <ellipse cx="135" cy="126" rx="10" ry="6" fill="#ff9bb5" opacity="0.78" />
            <!-- Cute Bear Nose & Smile -->
            <ellipse cx="107.5" cy="122" rx="4.6" ry="3.2" fill="#3b2322" />
            <path d="M 101 128 Q 104.5 133 107.5 129 Q 110.5 133 114 128" fill="none" stroke="#3b2322" stroke-width="2.9" stroke-linecap="round" />
            <!-- Bubu Hugging Arm reaching across to Dudu -->
            <path d="M 136 150 C 158 148, 174 158, 166 170 C 158 179, 140 174, 130 166"
              fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.6" stroke-linecap="round" />
            <path d="M 72 152 C 58 160, 62 178, 76 176"
              fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.6" stroke-linecap="round" />
          </g>
        </g>
      </svg>`;
    },

    kiss(id) {
      return `
      <svg class="bubu-svg stk-kiss" viewBox="0 0 290 235" role="img" aria-label="Dark red bear kissing blushing white bear on the cheek">
        ${defs(id)}
        <g filter="url(#${id}-diecut)">
          <!-- Popping Kiss Hearts -->
          <g class="stk-float-1">${heartPath(148, 42, 16, `url(#${id}-heart)`)}</g>
          <g class="stk-float-2">${heartPath(184, 58, 11, "#ff7aa8")}</g>
          <g class="stk-float-3">${heartPath(112, 54, 10, "#ff4d7d")}</g>
          ${sparkle(64, 72, 8)}
          ${sparkle(232, 74, 8)}

          <ellipse cx="145" cy="206" rx="86" ry="11" fill="rgba(59,35,34,0.16)" />

          <!-- BUBU (White Bear - Right, blushing shyly!) -->
          <g class="stk-blush-bounce">
            <circle cx="152" cy="80" r="16" fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.8" />
            <circle cx="153" cy="81" r="7.5" fill="#ffd2dc" />
            <circle cx="214" cy="82" r="16" fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.8" />
            <circle cx="213" cy="83" r="7.5" fill="#ffd2dc" />
            <!-- Body -->
            <path d="M 146 136 C 140 162, 146 196, 168 202 C 190 206, 214 202, 222 188 C 230 172, 226 146, 214 134 Z"
              fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.8" />
            <ellipse cx="166" cy="202" rx="13" ry="8.5" fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.6" />
            <ellipse cx="204" cy="202" rx="13" ry="8.5" fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.6" />
            <!-- Head -->
            <path d="M 140 114 C 140 80, 226 80, 226 114 C 226 142, 210 154, 183 154 C 156 154, 140 142, 140 114 Z"
              fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.8" />
            <!-- Happy Shy Curved Eyes -->
            <path d="M 160 115 Q 166 108 172 115" fill="none" stroke="#3b2322" stroke-width="3.6" stroke-linecap="round" />
            <path d="M 194 115 Q 200 108 206 115" fill="none" stroke="#3b2322" stroke-width="3.6" stroke-linecap="round" />
            <!-- Big Extra Rosy Blushing Cheeks -->
            <ellipse cx="155" cy="126" rx="12" ry="7" fill="#ff6b9d" opacity="0.82" />
            <ellipse cx="211" cy="126" rx="12" ry="7" fill="#ff6b9d" opacity="0.82" />
            <ellipse cx="183" cy="122" rx="4.5" ry="3.1" fill="#3b2322" />
            <path d="M 178 128 Q 183 134 188 128" fill="none" stroke="#3b2322" stroke-width="3" stroke-linecap="round" />
            <!-- Shy Paws pressed together -->
            <ellipse cx="176" cy="166" rx="11" ry="9" fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.4" />
            <ellipse cx="192" cy="166" rx="11" ry="9" fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.4" />
          </g>

          <!-- DUDU (Dark Red Bear - Left, leaning in for kiss!) -->
          <g class="stk-kiss-lean">
            <circle cx="78" cy="84" r="16" fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.8" />
            <circle cx="79" cy="85" r="7.5" fill="#c97b78" />
            <circle cx="136" cy="78" r="16" fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.8" />
            <circle cx="135" cy="79" r="7.5" fill="#c97b78" />
            <!-- Body -->
            <path d="M 68 138 C 60 162, 66 196, 88 202 C 110 206, 134 202, 142 188 C 148 174, 146 146, 136 134 Z"
              fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.8" />
            <ellipse cx="86" cy="202" rx="13" ry="8.5" fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.6" />
            <ellipse cx="122" cy="202" rx="13" ry="8.5" fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.6" />
            <!-- Head leaning toward Bubu's cheek -->
            <g transform="rotate(8 108 116)">
              <path d="M 66 114 C 66 80, 152 80, 152 114 C 152 142, 136 154, 109 154 C 82 154, 66 142, 66 114 Z"
                fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.8" />
              <ellipse cx="122" cy="126" rx="16" ry="12" fill="url(#${id}-muzzle)" />
              <!-- Happy Closed Kissing Eyes -->
              <path d="M 96 112 Q 103 106 108 113" fill="none" stroke="#3b2322" stroke-width="3.5" stroke-linecap="round" />
              <path d="M 124 112 Q 130 106 135 113" fill="none" stroke="#3b2322" stroke-width="3.5" stroke-linecap="round" />
              <ellipse cx="94" cy="124" rx="9" ry="5.5" fill="#ff7d9e" opacity="0.72" />
              <ellipse cx="124" cy="119" rx="4.5" ry="3.2" fill="#3b2322" />
              <!-- Cute Kissing "3" Lips -->
              <path d="M 134 123 C 141 122, 141 127, 136 128 C 141 129, 141 134, 134 133"
                fill="none" stroke="#3b2322" stroke-width="3" stroke-linecap="round" />
            </g>
            <!-- Loving paw on Bubu's shoulder -->
            <path d="M 132 154 C 152 148, 166 156, 158 168 C 151 177, 136 172, 128 166"
              fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.6" stroke-linecap="round" />
          </g>
        </g>
      </svg>`;
    },

    angry(id) {
      return `
      <svg class="bubu-svg stk-angry" viewBox="0 0 290 235" role="img" aria-label="Cute pouty angry white bear being cheered up by dark red bear with a rose">
        ${defs(id)}
        <g filter="url(#${id}-diecut)">
          <ellipse cx="145" cy="206" rx="88" ry="12" fill="rgba(59,35,34,0.16)" />

          <!-- Comic Anger Mark (hidden when melted!) -->
          <g class="angry-only stk-anger-pop" transform="translate(52, 42)">
            <path d="M 0 12 Q 10 12 10 0 M 22 0 Q 22 12 32 12 M 32 24 Q 22 24 22 34 M 10 34 Q 10 24 0 24"
              fill="none" stroke="#ff2e55" stroke-width="4.5" stroke-linecap="round" />
          </g>
          <!-- Melted Hearts (shown when melted!) -->
          <g class="melted-only">
            <g class="stk-float-1">${heartPath(146, 36, 15, `url(#${id}-heart)`)}</g>
            <g class="stk-float-2">${heartPath(98, 48, 10, "#ff8ab5")}</g>
            <g class="stk-float-3">${heartPath(192, 48, 10, "#ff5c8a")}</g>
            ${sparkle(60, 62, 8)}
            ${sparkle(234, 62, 8)}
          </g>

          <!-- BUBU (White Bear - Left: Cute Angry Bird Pout -> Happy Melted!) -->
          <g class="stk-angry-puff">
            <circle cx="76" cy="84" r="16" fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.8" />
            <circle cx="77" cy="85" r="7.5" fill="#ffd2dc" />
            <circle cx="136" cy="84" r="16" fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.8" />
            <circle cx="135" cy="85" r="7.5" fill="#ffd2dc" />
            <!-- Body -->
            <path d="M 66 138 C 58 164, 64 196, 86 202 C 108 206, 134 202, 142 188 C 150 172, 146 146, 134 134 Z"
              fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.8" />
            <ellipse cx="86" cy="202" rx="13" ry="8.5" fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.6" />
            <ellipse cx="122" cy="202" rx="13" ry="8.5" fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.6" />
            <!-- Head -->
            <path d="M 62 114 C 62 80, 150 80, 150 114 C 150 142, 134 154, 106 154 C 78 154, 62 142, 62 114 Z"
              fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.8" />

            <!-- ANGRY FACE STATE -->
            <g class="angry-only">
              <line x1="82" y1="104" x2="96" y2="110" stroke="#3b2322" stroke-width="3.8" stroke-linecap="round" />
              <line x1="130" y1="104" x2="116" y2="110" stroke="#3b2322" stroke-width="3.8" stroke-linecap="round" />
              <circle cx="90" cy="117" r="4.6" fill="#3b2322" />
              <circle cx="122" cy="117" r="4.6" fill="#3b2322" />
              <ellipse cx="78" cy="127" rx="11" ry="7" fill="#ff6b8b" opacity="0.82" />
              <ellipse cx="134" cy="127" rx="11" ry="7" fill="#ff6b8b" opacity="0.82" />
              <ellipse cx="106" cy="122" rx="4.5" ry="3" fill="#3b2322" />
              <!-- Cute Pouty Frown -->
              <path d="M 99 133 Q 106 127 113 133" fill="none" stroke="#3b2322" stroke-width="3.2" stroke-linecap="round" />
              <!-- Crossed Stubby Arms -->
              <path d="M 74 154 C 86 164, 106 164, 114 158" fill="none" stroke="#3b2322" stroke-width="3.6" stroke-linecap="round" />
              <path d="M 136 154 C 124 166, 104 166, 94 160" fill="none" stroke="#3b2322" stroke-width="3.6" stroke-linecap="round" />
            </g>

            <!-- MELTED HAPPY FACE STATE -->
            <g class="melted-only">
              <path d="M 83 116 Q 90 108 97 116" fill="none" stroke="#3b2322" stroke-width="3.6" stroke-linecap="round" />
              <path d="M 115 116 Q 122 108 129 116" fill="none" stroke="#3b2322" stroke-width="3.6" stroke-linecap="round" />
              <ellipse cx="79" cy="126" rx="11" ry="6.5" fill="#ff89ad" opacity="0.85" />
              <ellipse cx="133" cy="126" rx="11" ry="6.5" fill="#ff89ad" opacity="0.85" />
              <ellipse cx="106" cy="122" rx="4.5" ry="3" fill="#3b2322" />
              <path d="M 99 128 Q 106 136 113 128" fill="none" stroke="#3b2322" stroke-width="3.2" stroke-linecap="round" />
              <path d="M 134 152 C 154 148, 166 156, 160 168" fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.6" stroke-linecap="round" />
            </g>
          </g>

          <!-- DUDU (Dark Red Bear - Right: Lovingly coaxing with rose & puppy eyes) -->
          <g class="stk-sway-right">
            <circle cx="164" cy="82" r="16" fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.8" />
            <circle cx="165" cy="83" r="7.5" fill="#c97b78" />
            <circle cx="222" cy="84" r="16" fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.8" />
            <circle cx="221" cy="85" r="7.5" fill="#c97b78" />
            <!-- Body -->
            <path d="M 156 138 C 148 164, 154 196, 176 202 C 198 206, 222 202, 230 188 C 238 172, 234 146, 222 134 Z"
              fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.8" />
            <ellipse cx="176" cy="202" rx="13" ry="8.5" fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.6" />
            <ellipse cx="212" cy="202" rx="13" ry="8.5" fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.6" />
            <!-- Head -->
            <path d="M 150 114 C 150 80, 236 80, 236 114 C 236 142, 220 154, 193 154 C 166 154, 150 142, 150 114 Z"
              fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.8" />
            <ellipse cx="188" cy="126" rx="17" ry="12" fill="url(#${id}-muzzle)" />
            <!-- Pleading Sweet Shiny Eyes -->
            <circle cx="173" cy="114" r="5.3" fill="#3b2322" />
            <circle cx="171.5" cy="112" r="2.1" fill="#ffffff" />
            <circle cx="204" cy="114" r="5.3" fill="#3b2322" />
            <circle cx="202.5" cy="112" r="2.1" fill="#ffffff" />
            <ellipse cx="164" cy="125" rx="9" ry="5.5" fill="#ff7d9e" opacity="0.72" />
            <ellipse cx="216" cy="125" rx="9" ry="5.5" fill="#ff7d9e" opacity="0.72" />
            <ellipse cx="188" cy="120" rx="4.5" ry="3.2" fill="#3b2322" />
            <path d="M 182 127 Q 188 132 194 127" fill="none" stroke="#3b2322" stroke-width="2.9" stroke-linecap="round" />

            <!-- Dudu offering a cute Red Rose to Bubu! -->
            <g class="stk-rose-offer" transform="translate(132, 146)">
              <path d="M 28 18 C 12 16, 4 24, 14 32 C 22 36, 32 30, 36 24"
                fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.4" stroke-linecap="round" />
              <line x1="10" y1="26" x2="10" y2="-4" stroke="#5c8a4d" stroke-width="3.6" stroke-linecap="round" />
              <path d="M 10 14 Q 20 8 18 17 Q 13 20 10 14 Z" fill="#68a357" stroke="#3b2322" stroke-width="2" />
              <circle cx="10" cy="-7" r="10.5" fill="#ff3366" stroke="#3b2322" stroke-width="3" />
              <path d="M 5 -8 Q 10 -14 15 -8 Q 10 -2 6 -6" fill="none" stroke="#ff9ebb" stroke-width="2.2" stroke-linecap="round" />
            </g>
          </g>
        </g>
      </svg>`;
    },

    cake(id) {
      return `
      <svg class="bubu-svg stk-cake" viewBox="0 0 290 235" role="img" aria-label="White and dark red bears cheering behind a birthday cake">
        ${defs(id)}
        <g filter="url(#${id}-diecut)">
          ${sparkle(56, 54, 8)}
          ${sparkle(234, 52, 8)}
          ${sparkle(146, 34, 9, "#ff8fb5")}
          <ellipse cx="145" cy="208" rx="92" ry="11" fill="rgba(59,35,34,0.16)" />

          <!-- BUBU (White Bear - Left cheering!) -->
          <g class="stk-cheer-left">
            <circle cx="68" cy="76" r="15" fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.8" />
            <circle cx="69" cy="77" r="7" fill="#ffd2dc" />
            <circle cx="122" cy="74" r="15" fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.8" />
            <circle cx="121" cy="75" r="7" fill="#ffd2dc" />
            <path d="M 60 128 C 52 154, 58 188, 80 194 L 122 194 C 136 184, 136 150, 126 126 Z"
              fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.8" />
            <path d="M 54 106 C 54 74, 136 74, 136 106 C 136 132, 120 144, 95 144 C 70 144, 54 132, 54 106 Z"
              fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.8" />
            <path d="M 74 108 Q 80 101 86 108" fill="none" stroke="#3b2322" stroke-width="3.5" stroke-linecap="round" />
            <path d="M 104 108 Q 110 101 116 108" fill="none" stroke="#3b2322" stroke-width="3.5" stroke-linecap="round" />
            <ellipse cx="70" cy="118" rx="9" ry="5.5" fill="#ff9bb5" opacity="0.8" />
            <ellipse cx="120" cy="118" rx="9" ry="5.5" fill="#ff9bb5" opacity="0.8" />
            <ellipse cx="95" cy="114" rx="4.2" ry="2.9" fill="#3b2322" />
            <path d="M 88 120 Q 95 129 102 120 Z" fill="#ff7d9e" stroke="#3b2322" stroke-width="2.5" />
            <!-- Clapping Raised Paw -->
            <path d="M 60 146 C 42 136, 44 118, 58 122 C 68 125, 70 138, 66 146"
              fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.5" stroke-linecap="round" />
          </g>

          <!-- DUDU (Dark Red Bear - Right cheering!) -->
          <g class="stk-cheer-right">
            <circle cx="168" cy="74" r="15" fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.8" />
            <circle cx="169" cy="75" r="7" fill="#c97b78" />
            <circle cx="222" cy="76" r="15" fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.8" />
            <circle cx="221" cy="77" r="7" fill="#c97b78" />
            <path d="M 164 126 C 154 150, 156 184, 170 194 L 212 194 C 232 188, 238 154, 230 128 Z"
              fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.8" />
            <path d="M 154 106 C 154 74, 236 74, 236 106 C 236 132, 220 144, 195 144 C 170 144, 154 132, 154 106 Z"
              fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.8" />
            <ellipse cx="195" cy="118" rx="16" ry="11" fill="url(#${id}-muzzle)" />
            <path d="M 174 108 Q 180 101 186 108" fill="none" stroke="#3b2322" stroke-width="3.5" stroke-linecap="round" />
            <path d="M 204 108 Q 210 101 216 108" fill="none" stroke="#3b2322" stroke-width="3.5" stroke-linecap="round" />
            <ellipse cx="169" cy="118" rx="9" ry="5.5" fill="#ff7d9e" opacity="0.72" />
            <ellipse cx="220" cy="118" rx="9" ry="5.5" fill="#ff7d9e" opacity="0.72" />
            <ellipse cx="195" cy="114" rx="4.2" ry="2.9" fill="#3b2322" />
            <path d="M 188 120 Q 195 129 202 120 Z" fill="#ff7d9e" stroke="#3b2322" stroke-width="2.5" />
            <!-- Clapping Raised Paw -->
            <path d="M 230 146 C 248 136, 246 118, 232 122 C 222 125, 220 138, 224 146"
              fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.5" stroke-linecap="round" />
          </g>

          <!-- Cute Mini Birthday Cake in Front -->
          <g transform="translate(88, 128)">
            <ellipse cx="57" cy="76" rx="58" ry="10" fill="#ffeaf2" stroke="#3b2322" stroke-width="3.4" />
            <rect x="12" y="34" width="90" height="40" rx="10" fill="#ffd6e6" stroke="#3b2322" stroke-width="3.5" />
            <!-- Cream Drip -->
            <path d="M 12 44 C 12 32, 102 32, 102 44 C 95 54, 84 54, 78 46 C 72 56, 58 56, 52 46 C 45 55, 32 55, 26 46 C 20 53, 12 52, 12 44 Z"
              fill="#fff9fc" stroke="#3b2322" stroke-width="3" stroke-linejoin="round" />
            <!-- Strawberries -->
            <circle cx="30" cy="32" r="7" fill="#ff3d6e" stroke="#3b2322" stroke-width="2.6" />
            <circle cx="84" cy="32" r="7" fill="#ff3d6e" stroke="#3b2322" stroke-width="2.6" />
            <!-- Candle -->
            <rect x="52" y="6" width="10" height="28" rx="3" fill="#ff89b3" stroke="#3b2322" stroke-width="2.8" />
            <path class="stk-flame" d="M 57 -10 C 64 -2, 64 5, 57 7 C 50 5, 50 -2, 57 -10 Z" fill="url(#${id}-gold)" stroke="#3b2322" stroke-width="2.2" />
          </g>
        </g>
      </svg>`;
    },

    balloons(id) {
      return `
      <svg class="bubu-svg stk-balloons" viewBox="0 0 290 250" role="img" aria-label="White and dark red bears holding heart balloons">
        ${defs(id)}
        <g filter="url(#${id}-diecut)">
          <!-- Strings -->
          <path d="M 145 160 Q 126 112 96 66" fill="none" stroke="#3b2322" stroke-width="2.5" />
          <path d="M 145 160 Q 145 108 145 48" fill="none" stroke="#3b2322" stroke-width="2.5" />
          <path d="M 145 160 Q 166 112 196 64" fill="none" stroke="#3b2322" stroke-width="2.5" />

          <!-- Floating Heart Balloons -->
          <g class="stk-float-1">${heartPath(145, 42, 24, `url(#${id}-heart)`)}</g>
          <g class="stk-float-2">${heartPath(96, 58, 20, "#ffd166")}</g>
          <g class="stk-float-3">${heartPath(196, 58, 20, "#d38cff")}</g>
          ${sparkle(56, 50, 7)}
          ${sparkle(238, 48, 7)}

          <!-- Floating Couple Group -->
          <g class="stk-gentle-hover">
            <!-- BUBU Left -->
            <circle cx="80" cy="108" r="14" fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.6" />
            <circle cx="81" cy="109" r="6.5" fill="#ffd2dc" />
            <circle cx="132" cy="108" r="14" fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.6" />
            <circle cx="131" cy="109" r="6.5" fill="#ffd2dc" />
            <path d="M 70 156 C 64 178, 70 210, 90 214 C 110 218, 130 214, 138 202 C 144 188, 142 164, 132 154 Z"
              fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.6" />
            <ellipse cx="88" cy="216" rx="12" ry="8" fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.4" />
            <ellipse cx="122" cy="216" rx="12" ry="8" fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.4" />
            <path d="M 68 136 C 68 106, 144 106, 144 136 C 144 160, 130 172, 106 172 C 82 172, 68 160, 68 136 Z"
              fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.6" />
            <g class="stk-blink">
              <circle cx="92" cy="138" r="4.4" fill="#3b2322" />
              <circle cx="90.6" cy="136.4" r="1.5" fill="#ffffff" />
              <circle cx="120" cy="138" r="4.4" fill="#3b2322" />
              <circle cx="118.6" cy="136.4" r="1.5" fill="#ffffff" />
            </g>
            <ellipse cx="82" cy="147" rx="9" ry="5.5" fill="#ff9bb5" opacity="0.8" />
            <ellipse cx="130" cy="147" rx="9" ry="5.5" fill="#ff9bb5" opacity="0.8" />
            <ellipse cx="106" cy="143" rx="4" ry="2.8" fill="#3b2322" />
            <path d="M 100 149 Q 106 155 112 149" fill="none" stroke="#3b2322" stroke-width="2.8" stroke-linecap="round" />

            <!-- DUDU Right -->
            <circle cx="160" cy="108" r="14" fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.6" />
            <circle cx="161" cy="109" r="6.5" fill="#c97b78" />
            <circle cx="212" cy="108" r="14" fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.6" />
            <circle cx="211" cy="109" r="6.5" fill="#c97b78" />
            <path d="M 154 154 C 146 164, 146 188, 152 202 C 160 214, 182 218, 202 214 C 220 210, 224 178, 218 156 Z"
              fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.6" />
            <ellipse cx="168" cy="216" rx="12" ry="8" fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.4" />
            <ellipse cx="202" cy="216" rx="12" ry="8" fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.4" />
            <path d="M 148 136 C 148 106, 224 106, 224 136 C 224 160, 210 172, 186 172 C 162 172, 148 160, 148 136 Z"
              fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.6" />
            <ellipse cx="186" cy="147" rx="15" ry="10.5" fill="url(#${id}-muzzle)" />
            <path d="M 166 138 Q 172 132 178 138" fill="none" stroke="#3b2322" stroke-width="3.3" stroke-linecap="round" />
            <path d="M 194 138 Q 200 132 206 138" fill="none" stroke="#3b2322" stroke-width="3.3" stroke-linecap="round" />
            <ellipse cx="162" cy="147" rx="8.5" ry="5" fill="#ff7d9e" opacity="0.72" />
            <ellipse cx="210" cy="147" rx="8.5" ry="5" fill="#ff7d9e" opacity="0.72" />
            <ellipse cx="186" cy="143" rx="4" ry="2.8" fill="#3b2322" />
            <path d="M 180 149 Q 186 155 192 149" fill="none" stroke="#3b2322" stroke-width="2.8" stroke-linecap="round" />

            <!-- Holding Paws Together Holding the Balloon Strings -->
            <ellipse cx="141" cy="176" rx="10" ry="8" fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.2" />
            <ellipse cx="151" cy="176" rx="10" ry="8" fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.2" />
          </g>
        </g>
      </svg>`;
    },

    letter(id) {
      return `
      <svg class="bubu-svg stk-letter" viewBox="0 0 290 235" role="img" aria-label="White and dark red bears cuddling with a love letter">
        ${defs(id)}
        <g filter="url(#${id}-diecut)">
          <g class="stk-float-1">${heartPath(146, 36, 15, `url(#${id}-heart)`)}</g>
          ${sparkle(68, 52, 8)}
          ${sparkle(224, 52, 8)}
          ${sparkle(146, 18, 6, "#fff0b8")}
          <ellipse cx="145" cy="208" rx="90" ry="11" fill="rgba(59,35,34,0.16)" />

          <!-- Snuggled Couple -->
          <g class="stk-gentle-hover">
            <!-- BUBU Left snuggled inward -->
            <circle cx="76" cy="82" r="15" fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.8" />
            <circle cx="77" cy="83" r="7" fill="#ffd2dc" />
            <circle cx="132" cy="78" r="15" fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.8" />
            <circle cx="131" cy="79" r="7" fill="#ffd2dc" />
            <path d="M 66 134 C 58 160, 66 196, 88 202 L 138 202 L 138 134 Z"
              fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.8" />
            <path d="M 64 112 C 64 78, 148 78, 148 112 C 148 140, 134 152, 106 152 C 78 152, 64 140, 64 112 Z"
              fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.8" />
            <path d="M 84 114 Q 90 107 96 114" fill="none" stroke="#3b2322" stroke-width="3.5" stroke-linecap="round" />
            <path d="M 114 114 Q 120 107 126 114" fill="none" stroke="#3b2322" stroke-width="3.5" stroke-linecap="round" />
            <ellipse cx="79" cy="124" rx="10" ry="6" fill="#ff9bb5" opacity="0.82" />
            <ellipse cx="132" cy="124" rx="10" ry="6" fill="#ff9bb5" opacity="0.82" />
            <ellipse cx="105" cy="120" rx="4.2" ry="2.9" fill="#3b2322" />
            <path d="M 99 126 Q 105 132 111 126" fill="none" stroke="#3b2322" stroke-width="2.9" stroke-linecap="round" />

            <!-- DUDU Right snuggled inward -->
            <circle cx="158" cy="78" r="15" fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.8" />
            <circle cx="159" cy="79" r="7" fill="#c97b78" />
            <circle cx="214" cy="82" r="15" fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.8" />
            <circle cx="213" cy="83" r="7" fill="#c97b78" />
            <path d="M 152 134 L 152 202 L 202 202 C 224 196, 232 160, 224 134 Z"
              fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.8" />
            <path d="M 142 112 C 142 78, 226 78, 226 112 C 226 140, 212 152, 184 152 C 156 152, 142 140, 142 112 Z"
              fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.8" />
            <ellipse cx="184" cy="124" rx="16" ry="11" fill="url(#${id}-muzzle)" />
            <path d="M 164 114 Q 170 107 176 114" fill="none" stroke="#3b2322" stroke-width="3.5" stroke-linecap="round" />
            <path d="M 194 114 Q 200 107 206 114" fill="none" stroke="#3b2322" stroke-width="3.5" stroke-linecap="round" />
            <ellipse cx="158" cy="124" rx="9" ry="5.5" fill="#ff7d9e" opacity="0.72" />
            <ellipse cx="210" cy="124" rx="9" ry="5.5" fill="#ff7d9e" opacity="0.72" />
            <ellipse cx="184" cy="120" rx="4.2" ry="2.9" fill="#3b2322" />
            <path d="M 178 126 Q 184 132 190 126" fill="none" stroke="#3b2322" stroke-width="2.9" stroke-linecap="round" />

            <!-- Cream Love Envelope Held Together in Front -->
            <g transform="translate(100, 146)">
              <rect x="0" y="0" width="90" height="58" rx="9" fill="#fff7ec" stroke="#3b2322" stroke-width="3.5" />
              <path d="M 3 4 L 45 34 L 87 4" fill="#ffe8d6" stroke="#3b2322" stroke-width="3.2" stroke-linejoin="round" />
              <g class="stk-pulse-heart">${heartPath(45, 32, 12, `url(#${id}-heart)`)}</g>
            </g>
            <!-- Cute Paws Holding Envelope Edges -->
            <ellipse cx="98" cy="176" rx="11" ry="9" fill="url(#${id}-white)" stroke="#3b2322" stroke-width="3.4" />
            <ellipse cx="192" cy="176" rx="11" ry="9" fill="url(#${id}-dudu)" stroke="#3b2322" stroke-width="3.4" />
          </g>
        </g>
      </svg>`;
    }
  };

  let uid = 0;

  window.mountBubuStickers = function mountBubuStickers() {
    const slots = document.querySelectorAll("[data-sticker]");
    slots.forEach((slot) => {
      const type = slot.getAttribute("data-sticker");
      const renderer = STICKERS[type];
      if (!renderer) return;
      uid++;
      const id = `stk${uid}`;
      slot.classList.add("bubu-sticker-wrap");
      slot.innerHTML = `
        <div class="sticker-speech" aria-live="polite"></div>
        <div class="sticker-body">${renderer(id)}</div>
        <span class="sticker-tap-hint">Tap us 💕</span>
      `;

      let bubbleIdx = 0;
      let hideTimer = null;

      slot.addEventListener("click", (e) => {
        e.stopPropagation();
        slot.classList.remove("sticker-pop");
        void slot.offsetWidth;
        slot.classList.add("sticker-pop");

        const isMelted = slot.classList.contains("is-melted");
        if (type === "kiss") {
          window.audioEngine.kissMwah();
        } else if (type === "angry" && !isMelted) {
          window.audioEngine.angryPuff();
        } else {
          window.audioEngine.stickerBoop();
        }

        const key = type === "angry" && isMelted ? "angryMelted" : type;
        const pool = (window.BIRTHDAY_CONFIG.stickerBubbles[key] || ["Happy Birthday! 💕"]);
        const speech = slot.querySelector(".sticker-speech");
        speech.textContent = pool[bubbleIdx % pool.length];
        bubbleIdx++;
        speech.classList.add("show");
        clearTimeout(hideTimer);
        hideTimer = setTimeout(() => speech.classList.remove("show"), 2600);

        if (window.spawnFloatingHearts) {
          const rect = slot.getBoundingClientRect();
          window.spawnFloatingHearts(rect.left + rect.width / 2, rect.top + rect.height * 0.35, 7);
        }
      });
    });
  };
})();
