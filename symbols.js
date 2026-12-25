(() => {
  "use strict";

  // High-detail cel-shaded anime-styled SVG artwork for Latios, Latias, Eevee,
  // all 8 Eeveelutions, and all 5 Eevee Evolution Stones.
  window.EXTRA_SVGS = {
    // -------------------------------------------------------------------------
    // EON DUO
    // -------------------------------------------------------------------------
    latios: `
      <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Latios">
        <defs>
          <radialGradient id="latiosBg" cx="50%" cy="44%" r="58%">
            <stop offset="0%" stop-color="#93c5fd" stop-opacity="0.58"/>
            <stop offset="56%" stop-color="#1e40af" stop-opacity="0.9"/>
            <stop offset="100%" stop-color="#0b1333"/>
          </radialGradient>
          <linearGradient id="latiosBodyB" x1="10%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stop-color="#60a5fa"/>
            <stop offset="52%" stop-color="#2563eb"/>
            <stop offset="100%" stop-color="#1e3a8a"/>
          </linearGradient>
          <linearGradient id="latiosWhite" x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="68%" stop-color="#e2e8f0"/>
            <stop offset="100%" stop-color="#cbd5e1"/>
          </linearGradient>
          <clipPath id="latiosClip"><rect width="128" height="128" rx="18"/></clipPath>
        </defs>
        <g clip-path="url(#latiosClip)">
          <rect width="128" height="128" fill="url(#latiosBg)"/>
          <path d="M8 94 L46 66 M18 112 L68 74 M82 22 L116 10" stroke="#bfdbfe" stroke-width="2.4" stroke-linecap="round" opacity="0.45"/>
          <path d="M68 58 L120 30 L108 58 L76 74 Z" fill="url(#latiosBodyB)" stroke="#0f172a" stroke-width="2.1" stroke-linejoin="round"/>
          <path d="M36 96 C32 76, 46 58, 62 50 L68 42 L78 48 L76 62 C82 76, 70 98, 48 106 Z" fill="url(#latiosWhite)" stroke="#0f172a" stroke-width="2.3" stroke-linejoin="round"/>
          <path d="M56 62 L6 84 L26 92 L66 74 Z" fill="url(#latiosBodyB)" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M18 82 L50 68" stroke="#bae6fd" stroke-width="2" opacity="0.7" stroke-linecap="round"/>
          <path d="M34 94 L24 114 L52 106 L74 96 L64 88 Q48 96 34 94 Z" fill="url(#latiosBodyB)" stroke="#0f172a" stroke-width="2.1" stroke-linejoin="round"/>
          <polygon points="56,64 73,60 66,79" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.8" stroke-linejoin="round"/>
          <polygon points="60,65 69,63 65,71" fill="#fca5a5" opacity="0.7"/>
          <path d="M48 34 L36 10 L58 24 L68 20 L86 8 L80 30 C84 42, 74 52, 60 54 C46 52, 42 42, 48 34 Z" fill="url(#latiosBodyB)" stroke="#0f172a" stroke-width="2.3" stroke-linejoin="round"/>
          <path d="M50 41 L64 25 L77 38 L66 51 L54 48 Z" fill="url(#latiosWhite)" stroke="#0f172a" stroke-width="1.7" stroke-linejoin="round"/>
          <path d="M53 39 L62 43 L57 46 L52 43 Z" fill="#dc2626" stroke="#450a0a" stroke-width="1"/>
          <path d="M74 37 L66 42 L70 45 L75 41 Z" fill="#dc2626" stroke="#450a0a" stroke-width="1"/>
          <circle cx="57" cy="41.8" r="1.2" fill="#fff"/>
          <circle cx="71" cy="40.2" r="1.2" fill="#fff"/>
          <path d="M42 16 L54 25" stroke="#bfdbfe" stroke-width="2" stroke-linecap="round" opacity="0.8"/>
          <path d="M22 30 L24 23 L26 30 L33 32 L26 34 L24 41 L22 34 L15 32 Z" fill="#e0f2fe"/>
        </g>
      </svg>
    `,
    latias: `
      <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Latias">
        <defs>
          <radialGradient id="latiasBg" cx="50%" cy="44%" r="58%">
            <stop offset="0%" stop-color="#fda4af" stop-opacity="0.6"/>
            <stop offset="56%" stop-color="#9f1239" stop-opacity="0.9"/>
            <stop offset="100%" stop-color="#2b0816"/>
          </radialGradient>
          <linearGradient id="latiasBodyR" x1="10%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stop-color="#fb7185"/>
            <stop offset="52%" stop-color="#e11d48"/>
            <stop offset="100%" stop-color="#881337"/>
          </linearGradient>
          <linearGradient id="latiasWhite" x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="68%" stop-color="#ffe4e6"/>
            <stop offset="100%" stop-color="#fecdd3"/>
          </linearGradient>
          <clipPath id="latiasClip"><rect width="128" height="128" rx="18"/></clipPath>
        </defs>
        <g clip-path="url(#latiasClip)">
          <rect width="128" height="128" fill="url(#latiasBg)"/>
          <path d="M12 24 L48 52 M22 14 L56 42 M80 108 L118 82" stroke="#fecdd3" stroke-width="2.4" stroke-linecap="round" opacity="0.45"/>
          <path d="M60 58 L8 30 L20 58 L52 74 Z" fill="url(#latiasBodyR)" stroke="#3d0b1a" stroke-width="2.1" stroke-linejoin="round"/>
          <path d="M52 48 L60 42 L66 50 C82 58, 96 76, 92 96 L80 106 C58 98, 46 76, 52 62 Z" fill="url(#latiasWhite)" stroke="#3d0b1a" stroke-width="2.3" stroke-linejoin="round"/>
          <path d="M72 62 L122 84 L102 92 L62 74 Z" fill="url(#latiasBodyR)" stroke="#3d0b1a" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M110 82 L78 68" stroke="#ffe4e6" stroke-width="2" opacity="0.7" stroke-linecap="round"/>
          <path d="M94 94 L104 114 L76 106 L54 96 L64 88 Q80 96 94 94 Z" fill="url(#latiasBodyR)" stroke="#3d0b1a" stroke-width="2.1" stroke-linejoin="round"/>
          <polygon points="55,60 72,64 62,79" fill="#2563eb" stroke="#1e3a8a" stroke-width="1.8" stroke-linejoin="round"/>
          <polygon points="59,63 68,65 63,71" fill="#93c5fd" opacity="0.75"/>
          <path d="M48 30 L42 8 L60 20 L70 24 L92 10 L80 34 C86 42, 82 52, 68 54 C54 52, 44 42, 48 30 Z" fill="url(#latiasBodyR)" stroke="#3d0b1a" stroke-width="2.3" stroke-linejoin="round"/>
          <path d="M51 38 L64 25 L78 41 L74 48 L62 51 Z" fill="url(#latiasWhite)" stroke="#3d0b1a" stroke-width="1.7" stroke-linejoin="round"/>
          <ellipse cx="58.5" cy="40.5" rx="3.4" ry="4.6" fill="#f59e0b" stroke="#78350f" stroke-width="1.2"/>
          <ellipse cx="70.5" cy="41.5" rx="3.4" ry="4.6" fill="#f59e0b" stroke="#78350f" stroke-width="1.2"/>
          <circle cx="57.4" cy="38.8" r="1.4" fill="#fff"/>
          <circle cx="69.4" cy="39.8" r="1.4" fill="#fff"/>
          <path d="M100 30 L102 23 L104 30 L111 32 L104 34 L102 41 L100 34 L93 32 Z" fill="#fef08a"/>
        </g>
      </svg>
    `,

    // -------------------------------------------------------------------------
    // EEVEE
    // -------------------------------------------------------------------------
    eevee: `
      <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Eevee">
        <defs>
          <radialGradient id="eeveeBg" cx="50%" cy="46%" r="56%">
            <stop offset="0%" stop-color="#f7cf97" stop-opacity="0.54"/>
            <stop offset="60%" stop-color="#6e3d1a" stop-opacity="0.9"/>
            <stop offset="100%" stop-color="#241207"/>
          </radialGradient>
          <linearGradient id="eeveeFur" x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stop-color="#d29156"/>
            <stop offset="55%" stop-color="#b4713a"/>
            <stop offset="100%" stop-color="#874c21"/>
          </linearGradient>
          <linearGradient id="eeveeCream" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#fff8ea"/>
            <stop offset="100%" stop-color="#ebd2a6"/>
          </linearGradient>
          <clipPath id="eeveeClip"><rect width="128" height="128" rx="18"/></clipPath>
        </defs>
        <g clip-path="url(#eeveeClip)">
          <rect width="128" height="128" fill="url(#eeveeBg)"/>
          <path d="M78 90 C106 86, 118 52, 102 34 C94 42, 86 58, 72 74 Z" fill="url(#eeveeFur)" stroke="#381c09" stroke-width="2.3" stroke-linejoin="round"/>
          <path d="M102 34 C109 42, 108 54, 100 60 L96 52 L90 58 L88 48 Z" fill="url(#eeveeCream)" stroke="#381c09" stroke-width="1.6" stroke-linejoin="round"/>
          <ellipse cx="60" cy="96" rx="22" ry="18" fill="url(#eeveeFur)" stroke="#381c09" stroke-width="2.3"/>
          <ellipse cx="48" cy="110" rx="8" ry="5.5" fill="url(#eeveeFur)" stroke="#381c09" stroke-width="2"/>
          <ellipse cx="70" cy="110" rx="8" ry="5.5" fill="url(#eeveeFur)" stroke="#381c09" stroke-width="2"/>
          <path d="M31 72 Q36 90 49 87 Q52 98 62 100 Q72 98 75 87 Q88 90 92 72 Q80 62 62 64 Q44 62 31 72 Z" fill="url(#eeveeCream)" stroke="#381c09" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M40 48 L18 12 L54 34 Z" fill="url(#eeveeFur)" stroke="#381c09" stroke-width="2.3" stroke-linejoin="round"/>
          <path d="M39 42 L27 21 L49 34 Z" fill="#4f2912"/>
          <path d="M84 48 L106 12 L70 34 Z" fill="url(#eeveeFur)" stroke="#381c09" stroke-width="2.3" stroke-linejoin="round"/>
          <path d="M85 42 L97 21 L75 34 Z" fill="#4f2912"/>
          <path d="M36 52 C34 32, 90 32, 88 52 C88 67, 74 74, 62 76 C50 74, 36 67, 36 52 Z" fill="url(#eeveeFur)" stroke="#381c09" stroke-width="2.3"/>
          <path d="M53 34 L59 24 L63 30 L68 23 L71 34 Z" fill="url(#eeveeFur)" stroke="#381c09" stroke-width="2" stroke-linejoin="round"/>
          <ellipse cx="49.5" cy="53.5" rx="5.6" ry="7.4" fill="#3a1c0a" stroke="#1f0e05" stroke-width="1.2"/>
          <ellipse cx="49.5" cy="55.5" rx="3.8" ry="4" fill="#7c4220"/>
          <circle cx="47.4" cy="49.8" r="2.5" fill="#fff"/>
          <circle cx="51.2" cy="58.2" r="1.2" fill="#ffe7c2"/>
          <ellipse cx="74.5" cy="53.5" rx="5.6" ry="7.4" fill="#3a1c0a" stroke="#1f0e05" stroke-width="1.2"/>
          <ellipse cx="74.5" cy="55.5" rx="3.8" ry="4" fill="#7c4220"/>
          <circle cx="72.4" cy="49.8" r="2.5" fill="#fff"/>
          <circle cx="76.2" cy="58.2" r="1.2" fill="#ffe7c2"/>
          <polygon points="60,59 64,59 62,61.6" fill="#2e1508"/>
          <path d="M55 64 Q58.5 68 62 64.5 Q65.5 68 69 64" fill="none" stroke="#381c09" stroke-width="1.9" stroke-linecap="round"/>
        </g>
      </svg>
    `,

    // -------------------------------------------------------------------------
    // ALL 8 EEVEELUTIONS
    // -------------------------------------------------------------------------
    vaporeon: `
      <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vaporeon">
        <defs>
          <radialGradient id="vapBg" cx="50%" cy="46%" r="56%">
            <stop offset="0%" stop-color="#67e8f9" stop-opacity="0.54"/>
            <stop offset="60%" stop-color="#0e5b7a" stop-opacity="0.9"/>
            <stop offset="100%" stop-color="#072233"/>
          </radialGradient>
          <linearGradient id="vapSkin" x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stop-color="#7dd3fc"/>
            <stop offset="55%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#0284c7"/>
          </linearGradient>
          <clipPath id="vapClip"><rect width="128" height="128" rx="18"/></clipPath>
        </defs>
        <g clip-path="url(#vapClip)">
          <rect width="128" height="128" fill="url(#vapBg)"/>
          <circle cx="20" cy="28" r="5" fill="#e0f2fe" opacity="0.5"/>
          <circle cx="106" cy="36" r="4" fill="#e0f2fe" opacity="0.5"/>
          <path d="M40 44 L8 30 L20 56 L42 60 Z" fill="#fef08a" stroke="#082f49" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M16 40 L34 49 M22 50 L36 55" stroke="#ca8a04" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M88 44 L120 30 L108 56 L86 60 Z" fill="#fef08a" stroke="#082f49" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M112 40 L94 49 M106 50 L92 55" stroke="#ca8a04" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M56 34 L64 8 L72 34 Z" fill="#fef08a" stroke="#082f49" stroke-width="2.2" stroke-linejoin="round"/>
          <ellipse cx="64" cy="96" rx="22" ry="18" fill="url(#vapSkin)" stroke="#082f49" stroke-width="2.3"/>
          <path d="M24 76 Q34 98 49 90 Q64 108 79 90 Q94 98 104 76 Q84 66 64 69 Q44 66 24 76 Z" fill="#ffffff" stroke="#082f49" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M40 52 C38 30, 90 30, 88 52 C88 67, 75 74, 64 76 C53 74, 40 67, 40 52 Z" fill="url(#vapSkin)" stroke="#082f49" stroke-width="2.3"/>
          <path d="M44 44 C50 30, 78 30, 84 44 Q64 36 44 44 Z" fill="#0369a1"/>
          <ellipse cx="52.5" cy="53" rx="4.9" ry="6.5" fill="#082032"/>
          <ellipse cx="75.5" cy="53" rx="4.9" ry="6.5" fill="#082032"/>
          <circle cx="50.7" cy="50" r="2.2" fill="#fff"/>
          <circle cx="73.7" cy="50" r="2.2" fill="#fff"/>
          <polygon points="62,59 66,59 64,61.4" fill="#082f49"/>
          <path d="M58 64 Q64 68 70 64" fill="none" stroke="#082f49" stroke-width="1.9" stroke-linecap="round"/>
        </g>
      </svg>
    `,
    jolteon: `
      <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Jolteon">
        <defs>
          <radialGradient id="joltBg" cx="50%" cy="46%" r="56%">
            <stop offset="0%" stop-color="#fde047" stop-opacity="0.56"/>
            <stop offset="60%" stop-color="#7c4a03" stop-opacity="0.9"/>
            <stop offset="100%" stop-color="#241503"/>
          </radialGradient>
          <linearGradient id="joltYel" x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stop-color="#fef08a"/>
            <stop offset="55%" stop-color="#facc15"/>
            <stop offset="100%" stop-color="#ca8a04"/>
          </linearGradient>
          <clipPath id="joltClip"><rect width="128" height="128" rx="18"/></clipPath>
        </defs>
        <g clip-path="url(#joltClip)">
          <rect width="128" height="128" fill="url(#joltBg)"/>
          <path d="M16 20 L26 32 L18 36 L28 50 M112 22 L102 34 L110 38 L100 52" stroke="#fef9c3" stroke-width="2.4" stroke-linecap="round" opacity="0.65"/>
          <ellipse cx="64" cy="96" rx="22" ry="18" fill="url(#joltYel)" stroke="#422006" stroke-width="2.3"/>
          <polygon points="20,74 39,80 31,96 50,88 64,108 78,88 97,96 89,80 108,74 84,64 44,64" fill="#fffbeb" stroke="#422006" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M44 46 L22 8 L58 32 Z" fill="url(#joltYel)" stroke="#422006" stroke-width="2.3" stroke-linejoin="round"/>
          <path d="M43 40 L31 18 L52 32 Z" fill="#3a2007"/>
          <path d="M84 46 L106 8 L70 32 Z" fill="url(#joltYel)" stroke="#422006" stroke-width="2.3" stroke-linejoin="round"/>
          <path d="M85 40 L97 18 L76 32 Z" fill="#3a2007"/>
          <path d="M38 50 L44 34 L64 30 L84 34 L90 50 L82 68 L64 76 L46 68 Z" fill="url(#joltYel)" stroke="#422006" stroke-width="2.3" stroke-linejoin="round"/>
          <path d="M45 48 L59 53 L54 58 L46 54 Z" fill="#1c1104"/>
          <path d="M83 48 L69 53 L74 58 L82 54 Z" fill="#1c1104"/>
          <circle cx="51" cy="51.5" r="1.8" fill="#fff"/>
          <circle cx="77" cy="51.5" r="1.8" fill="#fff"/>
          <polygon points="62,59 66,59 64,61.6" fill="#422006"/>
          <path d="M58 64 L64 67 L70 64" fill="none" stroke="#422006" stroke-width="1.9" stroke-linecap="round"/>
        </g>
      </svg>
    `,
    flareon: `
      <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flareon">
        <defs>
          <radialGradient id="flarBg" cx="50%" cy="46%" r="56%">
            <stop offset="0%" stop-color="#fdba74" stop-opacity="0.58"/>
            <stop offset="60%" stop-color="#9a3412" stop-opacity="0.9"/>
            <stop offset="100%" stop-color="#2e0c05"/>
          </radialGradient>
          <linearGradient id="flarOra" x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stop-color="#fb923c"/>
            <stop offset="55%" stop-color="#ea580c"/>
            <stop offset="100%" stop-color="#9a3412"/>
          </linearGradient>
          <linearGradient id="flarGold" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#fef08a"/>
            <stop offset="100%" stop-color="#f59e0b"/>
          </linearGradient>
          <clipPath id="flarClip"><rect width="128" height="128" rx="18"/></clipPath>
        </defs>
        <g clip-path="url(#flarClip)">
          <rect width="128" height="128" fill="url(#flarBg)"/>
          <path d="M78 90 C118 82, 120 34, 94 32 C84 32, 78 52, 70 72 Z" fill="url(#flarGold)" stroke="#521608" stroke-width="2.3" stroke-linejoin="round"/>
          <ellipse cx="62" cy="96" rx="22" ry="18" fill="url(#flarOra)" stroke="#521608" stroke-width="2.3"/>
          <path d="M26 74 Q34 98 52 90 Q62 108 74 90 Q90 98 96 74 Q82 60 62 64 Q42 60 26 74 Z" fill="url(#flarGold)" stroke="#521608" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M40 46 L20 12 L54 34 Z" fill="url(#flarOra)" stroke="#521608" stroke-width="2.3" stroke-linejoin="round"/>
          <path d="M39 40 L29 21 L49 33 Z" fill="#431407"/>
          <path d="M84 46 L104 12 L70 34 Z" fill="url(#flarOra)" stroke="#521608" stroke-width="2.3" stroke-linejoin="round"/>
          <path d="M85 40 L95 21 L75 33 Z" fill="#431407"/>
          <path d="M38 52 C36 32, 88 32, 86 52 C86 67, 74 74, 62 76 C50 74, 38 67, 38 52 Z" fill="url(#flarOra)" stroke="#521608" stroke-width="2.3"/>
          <path d="M50 36 Q54 14 63 26 Q68 12 74 36 Z" fill="url(#flarGold)" stroke="#521608" stroke-width="2" stroke-linejoin="round"/>
          <ellipse cx="50.5" cy="53" rx="5" ry="6.6" fill="#2e1307"/>
          <ellipse cx="73.5" cy="53" rx="5" ry="6.6" fill="#2e1307"/>
          <circle cx="48.8" cy="50" r="2.2" fill="#fff"/>
          <circle cx="71.8" cy="50" r="2.2" fill="#fff"/>
          <polygon points="60,59 64,59 62,61.6" fill="#521608"/>
          <path d="M56 64 Q62 68 68 64" fill="none" stroke="#521608" stroke-width="1.9" stroke-linecap="round"/>
        </g>
      </svg>
    `,
    espeon: `
      <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Espeon">
        <defs>
          <radialGradient id="espBg" cx="50%" cy="46%" r="56%">
            <stop offset="0%" stop-color="#f0abfc" stop-opacity="0.54"/>
            <stop offset="60%" stop-color="#6b21a8" stop-opacity="0.9"/>
            <stop offset="100%" stop-color="#1e082e"/>
          </radialGradient>
          <linearGradient id="espLilac" x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stop-color="#f5d0fe"/>
            <stop offset="55%" stop-color="#d8b4fe"/>
            <stop offset="100%" stop-color="#a855f7"/>
          </linearGradient>
          <clipPath id="espClip"><rect width="128" height="128" rx="18"/></clipPath>
        </defs>
        <g clip-path="url(#espClip)">
          <rect width="128" height="128" fill="url(#espBg)"/>
          <path d="M78 92 Q106 80 112 46 L102 58 L96 42 Q94 72 72 84 Z" fill="url(#espLilac)" stroke="#3b0764" stroke-width="2.2" stroke-linejoin="round"/>
          <ellipse cx="62" cy="96" rx="20" ry="18" fill="url(#espLilac)" stroke="#3b0764" stroke-width="2.3"/>
          <path d="M40 48 L16 10 L56 34 Z" fill="url(#espLilac)" stroke="#3b0764" stroke-width="2.3" stroke-linejoin="round"/>
          <path d="M39 42 L26 20 L49 34 Z" fill="#581c87"/>
          <path d="M84 48 L108 10 L68 34 Z" fill="url(#espLilac)" stroke="#3b0764" stroke-width="2.3" stroke-linejoin="round"/>
          <path d="M85 42 L98 20 L75 34 Z" fill="#581c87"/>
          <polygon points="36,56 20,62 39,69" fill="url(#espLilac)" stroke="#3b0764" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="88,56 104,62 85,69" fill="url(#espLilac)" stroke="#3b0764" stroke-width="2" stroke-linejoin="round"/>
          <path d="M38 52 C38 30, 86 30, 86 52 C86 67, 74 75, 62 77 C50 75, 38 67, 38 52 Z" fill="url(#espLilac)" stroke="#3b0764" stroke-width="2.3"/>
          <circle cx="62" cy="41" r="5.5" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.6"/>
          <circle cx="60.3" cy="39.2" r="1.9" fill="#fee2e2"/>
          <path d="M45 53 Q51 48 57 54 Q51 60 45 53 Z" fill="#4c1d95"/>
          <path d="M79 53 Q73 48 67 54 Q73 60 79 53 Z" fill="#4c1d95"/>
          <circle cx="50" cy="52" r="1.8" fill="#fff"/>
          <circle cx="72" cy="52" r="1.8" fill="#fff"/>
          <path d="M57 65 Q62 68 67 65" fill="none" stroke="#3b0764" stroke-width="1.9" stroke-linecap="round"/>
        </g>
      </svg>
    `,
    umbreon: `
      <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Umbreon">
        <defs>
          <radialGradient id="umbBg" cx="50%" cy="46%" r="56%">
            <stop offset="0%" stop-color="#facc15" stop-opacity="0.38"/>
            <stop offset="56%" stop-color="#1e293b" stop-opacity="0.94"/>
            <stop offset="100%" stop-color="#050812"/>
          </radialGradient>
          <linearGradient id="umbDark" x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stop-color="#334155"/>
            <stop offset="55%" stop-color="#1e293b"/>
            <stop offset="100%" stop-color="#0f172a"/>
          </linearGradient>
          <clipPath id="umbClip"><rect width="128" height="128" rx="18"/></clipPath>
        </defs>
        <g clip-path="url(#umbClip)">
          <rect width="128" height="128" fill="url(#umbBg)"/>
          <path d="M22 20 A11 11 0 1 0 34 34 A8 8 0 1 1 22 20 Z" fill="#fef08a" opacity="0.8"/>
          <ellipse cx="64" cy="96" rx="22" ry="18" fill="url(#umbDark)" stroke="#020617" stroke-width="2.5"/>
          <ellipse cx="64" cy="93" rx="10.5" ry="6" fill="none" stroke="#facc15" stroke-width="3.8"/>
          <path d="M44 48 L22 8 L58 34 Z" fill="url(#umbDark)" stroke="#020617" stroke-width="2.4" stroke-linejoin="round"/>
          <line x1="29" y1="21" x2="44" y2="27" stroke="#facc15" stroke-width="4.4"/>
          <path d="M84 48 L106 8 L70 34 Z" fill="url(#umbDark)" stroke="#020617" stroke-width="2.4" stroke-linejoin="round"/>
          <line x1="99" y1="21" x2="84" y2="27" stroke="#facc15" stroke-width="4.4"/>
          <path d="M38 54 C38 30, 90 30, 90 54 C90 68, 76 76, 64 78 C52 76, 38 68, 38 54 Z" fill="url(#umbDark)" stroke="#020617" stroke-width="2.4"/>
          <circle cx="64" cy="42" r="6.4" fill="none" stroke="#facc15" stroke-width="3.6"/>
          <path d="M45 54 L59 56 L54 62 L46 59 Z" fill="#ef4444" stroke="#450a0a" stroke-width="1"/>
          <path d="M83 54 L69 56 L74 62 L82 59 Z" fill="#ef4444" stroke="#450a0a" stroke-width="1"/>
          <circle cx="51" cy="56.2" r="1.7" fill="#fff"/>
          <circle cx="77" cy="56.2" r="1.7" fill="#fff"/>
          <path d="M59 66 Q64 69 69 66" fill="none" stroke="#94a3b8" stroke-width="1.9" stroke-linecap="round"/>
        </g>
      </svg>
    `,
    leafeon: `
      <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Leafeon">
        <defs>
          <radialGradient id="leafBg" cx="50%" cy="46%" r="56%">
            <stop offset="0%" stop-color="#86efac" stop-opacity="0.54"/>
            <stop offset="60%" stop-color="#166534" stop-opacity="0.9"/>
            <stop offset="100%" stop-color="#072413"/>
          </radialGradient>
          <linearGradient id="leafCream" x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stop-color="#fffbeb"/>
            <stop offset="100%" stop-color="#e7d3a3"/>
          </linearGradient>
          <clipPath id="leafClip"><rect width="128" height="128" rx="18"/></clipPath>
        </defs>
        <g clip-path="url(#leafClip)">
          <rect width="128" height="128" fill="url(#leafBg)"/>
          <path d="M78 90 C112 82, 118 44, 100 36 C88 50, 78 68, 72 86 Z" fill="#22c55e" stroke="#14532d" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M98 42 L80 82" stroke="#14532d" stroke-width="1.6" stroke-linecap="round"/>
          <ellipse cx="62" cy="96" rx="22" ry="18" fill="url(#leafCream)" stroke="#5c4028" stroke-width="2.3"/>
          <path d="M40 48 C18 36, 12 12, 26 10 C42 16, 52 34, 54 44 Z" fill="#22c55e" stroke="#14532d" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M26 18 L44 40" stroke="#14532d" stroke-width="1.6"/>
          <path d="M84 48 C106 36, 112 12, 98 10 C82 16, 72 34, 70 44 Z" fill="#22c55e" stroke="#14532d" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M98 18 L80 40" stroke="#14532d" stroke-width="1.6"/>
          <path d="M38 56 C38 34, 86 34, 86 56 C86 70, 74 77, 62 79 C50 77, 38 70, 38 56 Z" fill="url(#leafCream)" stroke="#5c4028" stroke-width="2.3"/>
          <path d="M62 39 C54 24, 62 10, 72 14 C72 28, 66 36, 62 39 Z" fill="#4ade80" stroke="#14532d" stroke-width="2.1"/>
          <path d="M44 80 L52 90 L62 79 L72 90 L80 80" fill="#22c55e" stroke="#14532d" stroke-width="2" stroke-linejoin="round"/>
          <ellipse cx="50.5" cy="56" rx="4.9" ry="6.4" fill="#5c3317"/>
          <ellipse cx="73.5" cy="56" rx="4.9" ry="6.4" fill="#5c3317"/>
          <circle cx="48.8" cy="53" r="2" fill="#fff"/>
          <circle cx="71.8" cy="53" r="2" fill="#fff"/>
          <path d="M56 66 Q62 70 68 66" fill="none" stroke="#5c4028" stroke-width="1.9" stroke-linecap="round"/>
        </g>
      </svg>
    `,
    glaceon: `
      <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Glaceon">
        <defs>
          <radialGradient id="glaBg" cx="50%" cy="46%" r="56%">
            <stop offset="0%" stop-color="#a5f3fc" stop-opacity="0.58"/>
            <stop offset="60%" stop-color="#155e75" stop-opacity="0.9"/>
            <stop offset="100%" stop-color="#082430"/>
          </radialGradient>
          <clipPath id="glaClip"><rect width="128" height="128" rx="18"/></clipPath>
        </defs>
        <g clip-path="url(#glaClip)">
          <rect width="128" height="128" fill="url(#glaBg)"/>
          <path d="M22 24 L24 18 L26 24 L32 26 L26 28 L24 34 L22 28 L16 26 Z" fill="#e0f2fe"/>
          <circle cx="106" cy="34" r="3" fill="#e0f2fe" opacity="0.8"/>
          <ellipse cx="64" cy="96" rx="22" ry="18" fill="#bae6fd" stroke="#0c4a6e" stroke-width="2.3"/>
          <path d="M44 48 L22 10 L58 34 Z" fill="#bae6fd" stroke="#0c4a6e" stroke-width="2.3" stroke-linejoin="round"/>
          <path d="M84 48 L106 10 L70 34 Z" fill="#bae6fd" stroke="#0c4a6e" stroke-width="2.3" stroke-linejoin="round"/>
          <path d="M46 54 L34 90 L46 96 L54 64 Z" fill="#0891b2" stroke="#0c4a6e" stroke-width="2" stroke-linejoin="round"/>
          <path d="M82 54 L94 90 L82 96 L74 64 Z" fill="#0891b2" stroke="#0c4a6e" stroke-width="2" stroke-linejoin="round"/>
          <path d="M40 54 C40 32, 88 32, 88 54 C88 68, 76 76, 64 78 C52 76, 40 68, 40 54 Z" fill="#e0f2fe" stroke="#0c4a6e" stroke-width="2.3"/>
          <polygon points="42,44 64,26 86,44 74,49 64,40 54,49" fill="#0284c7" stroke="#0c4a6e" stroke-width="2" stroke-linejoin="round"/>
          <ellipse cx="52.5" cy="56" rx="4.6" ry="6.2" fill="#0c4a6e"/>
          <ellipse cx="75.5" cy="56" rx="4.6" ry="6.2" fill="#0c4a6e"/>
          <circle cx="51" cy="53.2" r="2" fill="#fff"/>
          <circle cx="74" cy="53.2" r="2" fill="#fff"/>
          <path d="M58 66 Q64 69 70 66" fill="none" stroke="#0c4a6e" stroke-width="1.9" stroke-linecap="round"/>
        </g>
      </svg>
    `,
    sylveon: `
      <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sylveon">
        <defs>
          <radialGradient id="sylBg" cx="50%" cy="46%" r="56%">
            <stop offset="0%" stop-color="#fbcfe8" stop-opacity="0.58"/>
            <stop offset="60%" stop-color="#9d174d" stop-opacity="0.88"/>
            <stop offset="100%" stop-color="#2e0a24"/>
          </radialGradient>
          <clipPath id="sylClip"><rect width="128" height="128" rx="18"/></clipPath>
        </defs>
        <g clip-path="url(#sylClip)">
          <rect width="128" height="128" fill="url(#sylBg)"/>
          <path d="M40 78 Q16 88 12 114" fill="none" stroke="#f9a8d4" stroke-width="8" stroke-linecap="round"/>
          <path d="M40 78 Q16 88 12 114" fill="none" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M88 78 Q112 88 116 114" fill="none" stroke="#f9a8d4" stroke-width="8" stroke-linecap="round"/>
          <path d="M88 78 Q112 88 116 114" fill="none" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round"/>
          <ellipse cx="64" cy="96" rx="22" ry="18" fill="#fff7fa" stroke="#6b2149" stroke-width="2.3"/>
          <path d="M44 48 L22 10 L58 34 Z" fill="#f9a8d4" stroke="#6b2149" stroke-width="2.3" stroke-linejoin="round"/>
          <path d="M43 42 L31 20 L50 34 Z" fill="#38bdf8"/>
          <path d="M84 48 L106 10 L70 34 Z" fill="#f9a8d4" stroke="#6b2149" stroke-width="2.3" stroke-linejoin="round"/>
          <path d="M85 42 L97 20 L78 34 Z" fill="#38bdf8"/>
          <path d="M40 54 C40 32, 88 32, 88 54 C88 68, 76 76, 64 78 C52 76, 40 68, 40 54 Z" fill="#fff7fa" stroke="#6b2149" stroke-width="2.3"/>
          <path d="M44 45 Q64 28 84 45 Q64 38 44 45 Z" fill="#f9a8d4"/>
          <g transform="translate(46, 36) rotate(-22)">
            <ellipse cx="-8.5" cy="0" rx="8.5" ry="5.2" fill="#f472b6" stroke="#6b2149" stroke-width="1.6"/>
            <ellipse cx="8.5" cy="0" rx="8.5" ry="5.2" fill="#f472b6" stroke="#6b2149" stroke-width="1.6"/>
            <circle r="3.8" fill="#ffffff" stroke="#6b2149" stroke-width="1.4"/>
          </g>
          <g transform="translate(64, 79)">
            <ellipse cx="-11" cy="0" rx="9.5" ry="5.8" fill="#f472b6" stroke="#6b2149" stroke-width="1.7"/>
            <ellipse cx="11" cy="0" rx="9.5" ry="5.8" fill="#f472b6" stroke="#6b2149" stroke-width="1.7"/>
            <circle r="4.2" fill="#ffffff" stroke="#6b2149" stroke-width="1.5"/>
          </g>
          <ellipse cx="52.5" cy="55" rx="4.9" ry="6.5" fill="#0ea5e9" stroke="#0c4a6e" stroke-width="1"/>
          <ellipse cx="75.5" cy="55" rx="4.9" ry="6.5" fill="#0ea5e9" stroke="#0c4a6e" stroke-width="1"/>
          <circle cx="50.8" cy="52" r="2.2" fill="#fff"/>
          <circle cx="73.8" cy="52" r="2.2" fill="#fff"/>
          <path d="M58 65 Q64 69 70 65" fill="none" stroke="#9d174d" stroke-width="1.9" stroke-linecap="round"/>
        </g>
      </svg>
    `,

    // -------------------------------------------------------------------------
    // ALL 5 EEVEE EVOLUTION STONES (faceted anime crystal designs)
    // -------------------------------------------------------------------------
    water_stone: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Water Stone">
        <defs>
          <radialGradient id="wsGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.62"/>
            <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="wsGrad" x1="20%" y1="10%" x2="80%" y2="90%">
            <stop offset="0%" stop-color="#e0f2fe"/>
            <stop offset="48%" stop-color="#0284c7"/>
            <stop offset="100%" stop-color="#0c4a6e"/>
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="52" fill="url(#wsGlow)"/>
        <polygon points="60,12 92,38 86,86 60,106 34,86 28,38" fill="url(#wsGrad)" stroke="#082f49" stroke-width="4.2" stroke-linejoin="round"/>
        <circle cx="48" cy="48" r="9" fill="#e0f2fe" opacity="0.78"/>
        <circle cx="68" cy="68" r="11" fill="#7dd3fc" opacity="0.6"/>
        <circle cx="53" cy="82" r="5.5" fill="#e0f2fe" opacity="0.7"/>
      </svg>
    `,
    thunder_stone: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Thunder Stone">
        <defs>
          <radialGradient id="tsGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#facc15" stop-opacity="0.58"/>
            <stop offset="100%" stop-color="#facc15" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="tsGrad" x1="20%" y1="10%" x2="80%" y2="90%">
            <stop offset="0%" stop-color="#86efac"/>
            <stop offset="52%" stop-color="#15803d"/>
            <stop offset="100%" stop-color="#052e16"/>
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="52" fill="url(#tsGlow)"/>
        <polygon points="60,12 92,38 86,86 60,106 34,86 28,38" fill="url(#tsGrad)" stroke="#052e16" stroke-width="4.2" stroke-linejoin="round"/>
        <polygon points="64,26 40,64 58,64 52,94 80,52 62,52" fill="#fde047" stroke="#713f12" stroke-width="2.6" stroke-linejoin="round"/>
      </svg>
    `,
    fire_stone: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fire Stone">
        <defs>
          <radialGradient id="fsGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fb923c" stop-opacity="0.62"/>
            <stop offset="100%" stop-color="#fb923c" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="fsGrad" x1="20%" y1="10%" x2="80%" y2="90%">
            <stop offset="0%" stop-color="#fed7aa"/>
            <stop offset="48%" stop-color="#ea580c"/>
            <stop offset="100%" stop-color="#7c2d12"/>
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="52" fill="url(#fsGlow)"/>
        <polygon points="60,12 92,38 86,86 60,106 34,86 28,38" fill="url(#fsGrad)" stroke="#431407" stroke-width="4.2" stroke-linejoin="round"/>
        <path d="M60 26 C80 48, 82 70, 60 90 C38 70, 40 48, 60 26 Z" fill="#fef08a" stroke="#9a3412" stroke-width="2.2"/>
        <path d="M60 44 C71 58, 70 72, 60 82 C50 72, 49 58, 60 44 Z" fill="#f97316"/>
      </svg>
    `,
    leaf_stone: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Leaf Stone">
        <defs>
          <radialGradient id="lsGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#4ade80" stop-opacity="0.58"/>
            <stop offset="100%" stop-color="#4ade80" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="lsGrad" x1="20%" y1="10%" x2="80%" y2="90%">
            <stop offset="0%" stop-color="#d9f99d"/>
            <stop offset="50%" stop-color="#16a34a"/>
            <stop offset="100%" stop-color="#14532d"/>
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="52" fill="url(#lsGlow)"/>
        <polygon points="60,12 92,38 86,86 60,106 34,86 28,38" fill="url(#lsGrad)" stroke="#052e16" stroke-width="4.2" stroke-linejoin="round"/>
        <path d="M60 26 C84 38, 84 68, 60 88 C36 68, 36 38, 60 26 Z" fill="#dcfce7" stroke="#14532d" stroke-width="2.4"/>
        <path d="M60 30 L60 86 M60 48 L72 42 M60 60 L48 54 M60 66 L72 60" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `,
    ice_stone: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ice Stone">
        <defs>
          <radialGradient id="isGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#67e8f9" stop-opacity="0.62"/>
            <stop offset="100%" stop-color="#67e8f9" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="isGrad" x1="20%" y1="10%" x2="80%" y2="90%">
            <stop offset="0%" stop-color="#f0f9ff"/>
            <stop offset="52%" stop-color="#22d3ee"/>
            <stop offset="100%" stop-color="#155e75"/>
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="52" fill="url(#isGlow)"/>
        <polygon points="60,12 92,38 86,86 60,106 34,86 28,38" fill="url(#isGrad)" stroke="#083344" stroke-width="4.2" stroke-linejoin="round"/>
        <g stroke="#ffffff" stroke-width="4.2" stroke-linecap="round">
          <line x1="60" y1="30" x2="60" y2="88"/>
          <line x1="34" y1="44" x2="86" y2="74"/>
          <line x1="86" y1="44" x2="34" y2="74"/>
        </g>
        <circle cx="60" cy="59" r="7.5" fill="#0891b2" stroke="#ffffff" stroke-width="2.5"/>
      </svg>
    `,
  };
})();
