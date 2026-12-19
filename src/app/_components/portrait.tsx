"use client";
import {useEffect, useRef} from "react";
export default function Portrait(){
  const ref = useRef<HTMLButtonElement>(null);
  const timeout = useRef<number | undefined>(undefined);
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) play(true);
    return () => window.clearTimeout(timeout.current);
  }, []);
  function play(restart: boolean){
    const button = ref.current;
    if (!button || (!restart && button.classList.contains("is-playing"))) return;
    window.clearTimeout(timeout.current);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    button.classList.remove("is-lit","is-playing");
    void button.offsetWidth;
    const active = reduced ? "is-lit" : "is-playing";
    button.classList.add(active);
    timeout.current = window.setTimeout(() => button.classList.remove(active), reduced ? 700 : 1950);
  }
  return <button type="button" className="portrait-stage" ref={ref}
    onPointerEnter={e => { if(e.pointerType !== "touch") play(false); }}
    onFocus={e => { if(e.currentTarget.matches(":focus-visible")) play(false); }}
    onClick={() => play(true)}><img className="portrait-img" src="/images/profile.png" alt="Robin De Neef holding a Nintendo Power Glove" width="500" height="499" /><span className="sr-only"> — replay “Try this next” ad sketch doodles</span><svg className="doodles" viewBox="-40 -36 580 555" aria-hidden="true" focusable="false">
<defs>
<mask id="drop-mask" maskUnits="userSpaceOnUse" x="-40" y="-36" width="580" height="555"><path className="d-drop-mask" stroke="#fff" strokeWidth="14" strokeLinecap="butt" fill="none" pathLength="100" d="M 38 66 Q 35 84 26 105"/></mask>
<mask id="bridge-mask" maskUnits="userSpaceOnUse" x="-40" y="-36" width="580" height="555"><path className="d-bridge-mask" stroke="#fff" strokeWidth="16" strokeLinecap="butt" fill="none" pathLength="100" d="M 67 159 C 102 114 118 42 166 7 C 220 -30 302 -28 362 12 C 380 24 391 37 401 51"/></mask>
</defs>


<g className="doodle-part d-cue"><g transform="translate(-14 10) rotate(-3)">
<path className="doodle-wash-sage" opacity=".55" d="M 7 14 Q 52 9 97 14 Q 101 33 98 54 Q 51 58 6 53 Q 3 34 7 14 Z"/>
<path className="doodle-paper doodle-muted" strokeWidth="2" d="M 19 51 Q 18 42 19 35 Q 25 34 30 35 Q 31 43 30 51 Z"/>
<g className="d-bar-win-1">
<path className="doodle-wash-pink doodle-accent" strokeWidth="2.3" d="M 37 51 Q 36 32 37 15 Q 44 13 50 15 Q 51 33 50 51 Z"/>
<circle className="doodle-dot-accent" cx="44" cy="7" r="3.1"/>
</g>
<path className="doodle-paper doodle-muted" strokeWidth="2" d="M 57 51 Q 56 41 57 31 Q 63 30 69 31 Q 70 41 69 51 Z"/>
<g className="d-bar-win-2">
<path className="doodle-wash-pink doodle-accent" strokeWidth="2.3" d="M 76 51 Q 75 28 76 7 Q 83 5 89 7 Q 90 29 89 51 Z"/>
<circle className="doodle-dot-accent" cx="83" cy="-1" r="3.3"/>
</g>
<path className="doodle-muted" strokeWidth="2.2" d="M 11 8 Q 10 30 12 51 Q 54 52 96 50"/>
<path className="doodle-accent d-cue-line" strokeWidth="2.2" pathLength="100" d="M 44 7 Q 63 2 83 -1"/>
<g className="doodle-part d-cue-spark"><path className="doodle-accent" strokeWidth="1.9" d="M 99 -5 Q 100 1 106 2 Q 100 3 99 9 Q 98 3 92 2 Q 98 1 99 -5 Z"/></g>
</g></g>


<g className="doodle-part d-drop" mask="url(#drop-mask)">
<path className="doodle-accent" strokeWidth="2.2" strokeDasharray="4 5" d="M 38 66 Q 35 84 26 105"/>
</g>


<g className="doodle-part d-ad-a"><g transform="translate(6 134) rotate(-6)">
<path className="doodle-wash-sage" d="M -32 -39 Q 4 -41 40 -38 Q 42 4 39 46 Q 4 48 -33 45 Q -35 4 -32 -39 Z"/>
<path className="doodle-paper doodle-ink" strokeWidth="2.4" d="M -36 -42 Q 0 -44 36 -41 Q 38 0 35 42 Q 0 44 -36 41 Q -38 0 -36 -42 Z"/>
<circle className="doodle-dot-muted" cx="-25" cy="-34" r="2.2"/>
<path className="doodle-muted" strokeWidth="1.8" d="M -18 -34 Q -6 -35 7 -34"/>
<path className="doodle-rule" strokeWidth="1.6" d="M -30 -26 Q 0 -27 30 -26"/>

<path className="doodle-wash-sage doodle-muted" strokeWidth="2" d="M -28 -1 Q -20 -3 -12 -1 Q -11 11 -12 23 Q -20 25 -28 23 Q -29 11 -28 -1 Z"/>
<path className="doodle-muted" strokeWidth="2" d="M -24 -2 L -24 -7 Q -20 -8 -16 -7 L -16 -2"/>
<path className="doodle-rule" strokeWidth="1.6" d="M -26 9 Q -20 8 -14 9 M -26 15 Q -20 14 -14 15"/>

<path className="doodle-muted" strokeWidth="1.8" d="M -27 31 Q -7 30 16 31 M -27 36 Q -14 35 1 36"/>

<path className="doodle-wash-pink doodle-ink" strokeWidth="2.1" d="M 13 -21 C 25 -21 31 -16 31 -9 C 31 -2 25 2 14 2 C 10 2 6 2 4 2 L -4 8 L -1 0 C -4 -2 -5 -6 -5 -9 C -5 -16 2 -21 13 -21 Z"/>
<path className="doodle-ink" strokeWidth="1.9" d="M 3 -12 Q 12 -13 22 -12 M 3 -6 Q 10 -7 17 -6"/>
</g></g>


<g className="doodle-part d-ad-b"><g transform="translate(78 234) rotate(5)">
<path className="doodle-wash-sage" d="M -32 -39 Q 4 -41 40 -38 Q 42 4 39 46 Q 4 48 -33 45 Q -35 4 -32 -39 Z"/>
<path className="doodle-paper doodle-ink" strokeWidth="2.4" d="M -36 -42 Q 0 -44 36 -41 Q 38 0 35 42 Q 0 44 -36 41 Q -38 0 -36 -42 Z"/>
<circle className="doodle-dot-muted" cx="-25" cy="-34" r="2.2"/>
<path className="doodle-muted" strokeWidth="1.8" d="M -18 -34 Q -5 -35 8 -34"/>
<path className="doodle-rule" strokeWidth="1.6" d="M -30 -26 Q 0 -27 30 -26"/>

<path className="doodle-wash-sage doodle-muted" strokeWidth="2" d="M 5 24 Q 8 14 18 14 Q 28 14 31 24 Z"/>
<circle className="doodle-paper doodle-muted" strokeWidth="2" cx="18" cy="5" r="7.2"/>

<path className="doodle-muted" strokeWidth="1.8" d="M -25 30 Q -3 29 17 30 Q 19 33 17 36 Q -3 37 -25 36 Q -27 33 -25 30 Z"/>

<path className="doodle-wash-pink doodle-ink" strokeWidth="2.1" d="M -12 -21 C 0 -21 6 -16 6 -9 C 6 -5 4 -2 0 0 L 4 8 L -4 2 C -6 2 -9 2 -12 2 C -23 2 -29 -2 -29 -9 C -29 -16 -23 -21 -12 -21 Z"/>
<path className="doodle-ink" strokeWidth="1.9" d="M -21 -12 Q -12 -13 -3 -12 M -21 -6 Q -14 -7 -7 -6"/>
</g></g>


<g className="doodle-part">
<path className="doodle-accent d-circle-a" strokeWidth="2.7" pathLength="100" d="M 38 111 C 22 101 -7 106 -9 123 C -12 140 10 148 28 143 C 46 138 50 121 35 109 C 29 105 22 104 15 105"/>
<path className="doodle-accent d-circle-b" strokeWidth="2.7" pathLength="100" d="M 86 212 C 70 202 42 207 40 223 C 37 240 59 248 77 243 C 94 238 98 221 83 210 C 78 206 71 205 64 206"/>
<path className="doodle-accent d-connect-line" strokeWidth="2.4" pathLength="100" d="M 45 132 Q 75 152 67 205"/>
<circle className="doodle-dot-accent d-connect-dot" cx="65" cy="160" r="3.4"/>
</g>


<g className="doodle-part" mask="url(#bridge-mask)">
<path className="doodle-accent" strokeWidth="2.4" strokeDasharray="8 6" d="M 67 159 C 102 114 118 42 166 7 C 220 -30 302 -28 362 12 C 380 24 391 37 401 51"/>
</g>
<g className="doodle-part d-bridge-head">
<path className="doodle-accent" strokeWidth="2.5" d="M 389 47 L 402 52 L 401 38"/>
</g>


<g className="doodle-part d-slip"><g transform="translate(464 128) rotate(4)">

<path className="doodle-wash-pink" d="M -48 -62 Q 4 -65 59 -61 Q 61 4 58 73 Q 3 75 -49 72 Q -51 3 -48 -62 Z"/>
<path className="doodle-paper doodle-ink" strokeWidth="2.5" d="M -53 -67 Q 0 -70 53 -66 Q 55 0 52 67 Q 0 69 -53 66 Q -55 0 -53 -67 Z"/>
<path className="doodle-wash-sage doodle-muted" strokeWidth="1.6" opacity=".92" d="M -18 -75 Q 0 -77 19 -74 L 17 -60 Q 0 -62 -20 -60 Z"/>

<path className="doodle-rule" strokeWidth="1.5" d="M -44 -54 L -44 -59 L -39 -59 M 39 -59 L 44 -59 L 44 -54 M -44 54 L -44 59 L -39 59 M 39 59 L 44 59 L 44 54"/>

<path className="doodle-wash-pink d-var-fill" d="M -3 -49 C 19 -49 30 -42 30 -31 C 30 -20 19 -13 -3 -13 C -9 -13 -14 -14 -18 -14 L -29 -6 L -24 -17 C -31 -20 -34 -25 -34 -31 C -34 -42 -22 -49 -3 -49 Z"/>
<path className="doodle-accent d-var-hook" strokeWidth="2.5" pathLength="100" d="M -3 -49 C 19 -49 30 -42 30 -31 C 30 -20 19 -13 -3 -13 C -9 -13 -14 -14 -18 -14 L -29 -6 L -24 -17 C -31 -20 -34 -25 -34 -31 C -34 -42 -22 -49 -3 -49 Z"/>
<path className="doodle-accent d-var-hook" strokeWidth="2.2" pathLength="100" d="M -21 -36 Q -2 -37 15 -36 M -21 -27 Q -6 -28 7 -27"/>

<path className="doodle-wash-sage d-var-fill" opacity=".7" d="M 3 1 Q 19 0 36 1 Q 37 19 36 37 Q 19 38 3 37 Z"/>
<path className="doodle-ink d-var-frame" strokeWidth="2.1" pathLength="100" d="M -38 -1 Q 0 -3 38 -1 Q 39 18 38 38 Q 0 39 -38 38 Q -39 18 -38 -1 Z M 0 -1 Q 1 18 0 38"/>
<path className="doodle-ink d-var-frame" strokeWidth="2" pathLength="100" d="M -19 4 A 6.5 6.5 0 1 1 -19.1 4 Z M -31 33 Q -28 21 -19 21 Q -10 21 -7 33"/>
<path className="doodle-ink d-var-frame" strokeWidth="2" pathLength="100" d="M 16 9 L 16 5 Q 20 4 24 5 L 24 9 M 12 10 Q 20 9 28 10 Q 29 21 28 32 Q 20 33 12 32 Q 11 21 12 10 Z"/>

<path className="doodle-accent d-var-cta" strokeWidth="2.2" pathLength="100" d="M -26 47 Q 0 46 26 47 Q 29 51 26 56 Q 0 57 -26 56 Q -29 51 -26 47 Z M 13 51.5 L 19 51.5 M 16.5 49 L 19.5 51.5 L 16.5 54"/>
</g></g>


<g className="doodle-part d-pencil"><g transform="translate(495 239) rotate(-38)">
<path className="doodle-paper doodle-ink" strokeWidth="2.2" d="M -6 -16 Q 0 -17 6 -16 L 6 19 Q 0 20 -6 19 Z"/>
<path className="doodle-wash-sage" d="M -4 -14 L 1 -14 L 1 17 L -4 17 Z"/>
<path className="doodle-paper doodle-ink" strokeWidth="2.1" d="M -6 -16 L 0 -31 L 6 -16"/>
<path className="doodle-dot-ink" d="M -2.3 -25.5 L 0 -31.5 L 2.3 -25.5 Z"/>
<path className="doodle-wash-pink doodle-accent" strokeWidth="2.1" d="M -6 23 Q 0 24 6 23 L 6 29 Q 0 32 -6 29 Z"/>
<path className="doodle-muted" strokeWidth="1.9" d="M -6 19 L 6 19 M -6 23 L 6 23"/>
</g>
<path className="doodle-accent" strokeWidth="2" d="M 466 206 L 460 202 M 462 214 L 456 214"/>
</g>

<g className="doodle-part d-finish-spark">
<path className="doodle-wash-pink" d="M 523 23 Q 525 34 535 37 Q 525 39 523 50 Q 521 39 511 37 Q 521 34 523 23 Z"/>
<path className="doodle-accent" strokeWidth="2.1" d="M 521 21 Q 523 32 533 35 Q 523 37 521 48 Q 519 37 509 35 Q 519 32 521 21 Z"/>
<circle className="doodle-dot-muted" cx="531" cy="55" r="2.5"/>
</g>


<path className="doodle-rule" strokeWidth="2.1" d="M 38 505 Q 140 509 242 505 M 266 505 Q 355 503 458 506"/>
</svg></button>;
}
