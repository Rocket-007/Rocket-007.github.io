import React, { useEffect, useId, useRef } from 'react';
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

// [left %, top %, size px, delay s]
const stars = [
  [12, 18, 3, 0], [84, 30, 2, 0.8], [72, 82, 3, 1.6], [22, 74, 2, 2.2],
  [48, 6, 2, 1.1], [93, 62, 3, 2.7], [6, 48, 2, 1.9], [62, 14, 2, 0.4],
];

const ORBIT_SECONDS = 14;
const TILT = (-25 * Math.PI) / 180;

// position on the tilted orbit, in % of the art box
function orbitPoint(angle) {
  const dx = 150 * Math.cos(angle);
  const dy = 62 * Math.sin(angle);
  return {
    left: ((175 + dx * Math.cos(TILT) - dy * Math.sin(TILT)) / 350) * 100,
    top: ((175 + dx * Math.sin(TILT) + dy * Math.cos(TILT)) / 350) * 100,
    front: Math.sin(angle) > 0,
  };
}

const css = `
.hero-art { isolation: isolate; }
.rk-orbit { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; z-index: 0; }
.rk-follow { position: absolute; inset: 0; display: grid; place-items: center; z-index: 2; }
.rk-rocket { position: relative; width: 170px; animation: rk-float 4s ease-in-out infinite; }
.rk-logo { display: block; width: 100%; height: auto; overflow: visible; filter: drop-shadow(0 0 30px rgba(188, 239, 99, .3)); }
.rk-flame { position: absolute; top: 98%; left: calc(50% - 17px); width: 34px; height: 60px; fill: #ffb84d; transform-origin: top; animation: rk-flicker .25s ease-in-out infinite alternate; }
.rk-planet { position: absolute; width: 56px; height: 36px; margin: -18px 0 0 -28px; overflow: visible; }
.rk-star { position: absolute; border-radius: 50%; background: var(--lime); animation: rk-twinkle 3s ease-in-out infinite; }
@keyframes rk-float {
  0%, 100% { transform: translateY(0) rotate(-3deg); }
  50% { transform: translateY(-16px) rotate(3deg); }
}
@keyframes rk-flicker { to { transform: scale(.85, 1.2); } }
@keyframes rk-twinkle {
  0%, 100% { opacity: .15; transform: translateY(0); }
  50% { opacity: 1; transform: translateY(-6px); }
}
@media (prefers-reduced-motion: reduce) {
  .rk-rocket, .rk-flame, .rk-star { animation: none !important; }
}
`;

// Your Rocket007 logo, drawn in code
export function RocketLogo({ className }) {
  const fill = useId();

  return (
    <svg className={className} width="30" viewBox="90 88 722 648" aria-hidden="true">
      <defs>
        <linearGradient id={fill} gradientUnits="userSpaceOnUse" x1="150" y1="100" x2="750" y2="720">
          <stop offset="0" stopColor="#d8ff91" />
          <stop offset="0.6" stopColor="#91bb45" />
          <stop offset="1" stopColor="#526d2f" />
        </linearGradient>
      </defs>

      <g fill={`url(#${fill})`} stroke={`url(#${fill})`} strokeWidth="6" strokeLinejoin="round">
        {/* body and nozzle */}
        <path d="M450 95 C380 140 300 228 297 318 C290 380 281 470 279 530 L286 689 L612 689 L615 530 C613 470 610 380 603 318 C598 228 520 140 450 95 Z" />
        <path d="M349 698 L551 698 L547 722 L353 722 Z" />
        {/* upper wings */}
        <path d="M273 396 L261 512 L110 581 L126 545 Z" />
        <path d="M630 406 L780 551 L797 582 L637 513 Z" />
        {/* lower wings */}
        <path d="M102 601 L274 522 L283 530 L283 689 C200 690 140 705 101 731 L99 718 Z" />
        <path d="M625 523 L798 601 L802 718 L800 731 C760 705 700 690 616 689 L616 532 Z" />
      </g>

      {/* wing details */}
      <g fill="none" stroke="#10110f" strokeWidth="6" strokeLinecap="round">
        <path d="M233 654 C242 610 262 567 275 567 C285 569 283 605 281 645" />
        <path d="M119 712 C120 675 145 624 160 624 C173 626 170 660 167 690" />
        <path d="M621 645 C619 600 619 567 628 567 C642 569 664 610 671 655" />
        <path d="M733 685 C730 650 731 624 742 624 C757 626 780 672 783 712" />
      </g>

      <text fill="#10110f" fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="138" fontStyle="italic" fontWeight="700" x="345" y="424" textLength="216" lengthAdjust="spacingAndGlyphs">
        007
      </text>
    </svg>
  );
}

function Saturn() {
  const still = useReducedMotion();
  const time = useRef(0);
  const left = useMotionValue(0);
  const top = useMotionValue(0);
  const zIndex = useMotionValue(3);
  const leftPercent = useTransform(left, (v) => `${v}%`);
  const topPercent = useTransform(top, (v) => `${v}%`);

  const place = (angle) => {
    const point = orbitPoint(angle);
    left.set(point.left);
    top.set(point.top);
    // above the rocket on the near side, behind it on the far side
    zIndex.set(point.front ? 3 : 1);
  };

  useEffect(() => {
    place(Math.PI / 2);
  }, []);

  useAnimationFrame((_, delta) => {
    if (still) return;
    time.current += delta / 1000;
    place((time.current / ORBIT_SECONDS) * Math.PI * 2);
  });

  return (
    <motion.svg className="rk-planet" viewBox="-28 -18 56 36" style={{ left: leftPercent, top: topPercent, zIndex }}>
      <g transform="rotate(-20)">
        {/* back half of ring, planet, then front half */}
        <path d="M -25 0 A 25 8 0 0 1 25 0" fill="none" stroke="#c5f36b" strokeWidth="3" />
        <circle r="13" fill="#d8ff91" />
        <path d="M -25 0 A 25 8 0 0 0 25 0" fill="none" stroke="#10110f" strokeWidth="6" />
        <path d="M -25 0 A 25 8 0 0 0 25 0" fill="none" stroke="#c5f36b" strokeWidth="3" />
      </g>
    </motion.svg>
  );
}

export default function RocketArt() {
  const still = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 60, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 60, damping: 15 });

  // the rocket drifts a little towards the mouse
  useEffect(() => {
    if (still) return;
    const onMove = (e) => {
      x.set((e.clientX / window.innerWidth - 0.5) * 30);
      y.set((e.clientY / window.innerHeight - 0.5) * 30);
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, [still, x, y]);

  return (
    <div className="hero-art" aria-hidden="true">
      <style>{css}</style>

      {stars.map(([left, top, size, delay]) => (
        <span
          key={`${left}-${top}`}
          className="rk-star"
          style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, animationDelay: `${delay}s` }}
        />
      ))}

      <svg className="rk-orbit" viewBox="0 0 350 350">
        <ellipse cx="175" cy="175" rx="150" ry="62" transform="rotate(-25 175 175)"
          fill="none" stroke="rgba(201, 239, 128, .25)" />
      </svg>

      <motion.div className="rk-follow" style={{ x, y }}>
        <div className="rk-rocket">
          <RocketLogo className="rk-logo" />
          <svg className="rk-flame" viewBox="0 0 40 70">
            <path d="M6 0 C2 30 16 40 20 70 C24 40 38 30 34 0 Z" />
          </svg>
        </div>
      </motion.div>

      <Saturn />

      <div className="art-caption">
        <span>IDEAS → INTERACTION</span>
        <span>EST. ALWAYS CURIOUS</span>
      </div>
    </div>
  );
}
