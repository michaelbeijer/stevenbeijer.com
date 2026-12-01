/* Typewriter in the "Human in the loop" section.
   Types a Dutch idiom, X's out the word-for-word English and highlights the real translation.
   Styling lives in style.css (.tw). Visitors who ask for reduced motion see the finished page. */
{
  const NS = 'http://www.w3.org/2000/svg';
  const CW = 9, LH = 19, BASE = 212, STRIKE = 280, TOP = 30, MAXC = 23;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const wrap = s => { const out = []; let cur = ''; for (const w of s.split(' ')) { if (cur && (cur + ' ' + w).length > MAXC) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; } if (cur) out.push(cur); return out; };
  const X = s => s.replace(/\S/g, 'x');

  // build the op list for one Dutch → literal → good example
  function example(nl, lit, good) {
    const ops = [['pause', 400]]; let line = 0;
    const typeLines = (ls, gapAfter) => { const start = line; ls.forEach((l, i) => { ops.push(['type', l]); if (i < ls.length - 1) { ops.push(['nl', 1]); line++; } }); ops.push(['nl', gapAfter]); line += gapAfter; return start; };
    typeLines(wrap(nl), 2);
    const lits = wrap(lit), litStart = typeLines(lits, 0);
    ops.pop(); ops.push(['pause', 800]);
    lits.forEach((l, i) => { ops.push(['goto', litStart + i]); ops.push(['type', X(l), 28, 'x']); });
    line = litStart + lits.length - 1; ops.push(['nl', 2]); line += 2;
    const goods = wrap(good), gStart = typeLines(goods, 0); ops.pop();
    ops.push(['pause', 250]); ops.push(['hl', goods.map((_, i) => gStart + i)]);
    return ops;
  }

  const IDIOMS = [
    ['Nu komt de aap uit de mouw.', 'Now the monkey comes out of the sleeve.', 'So that’s what this is really about.'],
    ['Onze klanten zijn niet van gisteren.', 'Our customers are not from yesterday.', 'Our customers weren’t born yesterday.'],
    ['Het was een gezellige avond.', 'It was a cosy evening.', 'We had a lovely evening together.'],
    ['Bekijk de actuele cijfers.', 'View the actual figures.', 'View the latest figures.']
  ];
  const SCRIPTS = { idioms: n => example(...IDIOMS[n % IDIOMS.length]) };


  let uid = 0;
  function Typewriter(fig) {
    const id = 'tw' + (++uid);
    const make = SCRIPTS[fig.dataset.script] || SCRIPTS.idioms;
    fig.innerHTML = `
    <svg viewBox="-34 0 628 440" aria-hidden="true">
      <defs>
        <clipPath id="${id}c" clipPathUnits="userSpaceOnUse"><rect x="-2000" y="-400" width="4000" height="632"/></clipPath>
        <linearGradient id="${id}r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4a4a"/><stop offset=".3" stop-color="#2a2a2a"/><stop offset=".6" stop-color="#121212"/><stop offset="1" stop-color="#262626"/></linearGradient>
        <linearGradient id="${id}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f4"/><stop offset=".5" stop-color="#aeb4b0"/><stop offset="1" stop-color="#dfe3e0"/></linearGradient>
        <linearGradient id="${id}k" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1a1a1a"/><stop offset=".35" stop-color="#555"/><stop offset=".6" stop-color="#2a2a2a"/><stop offset="1" stop-color="#111"/></linearGradient>
        <linearGradient id="${id}t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe3e0"/><stop offset="1" stop-color="#b9bfbb"/></linearGradient>
        <linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="var(--tw-body-dark)"/><stop offset=".1" stop-color="var(--tw-body)"/><stop offset=".5" stop-color="var(--tw-body-light)"/><stop offset=".9" stop-color="var(--tw-body)"/><stop offset="1" stop-color="var(--tw-body-dark)"/></linearGradient>
        <linearGradient id="${id}d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--tw-body-light)"/><stop offset="1" stop-color="var(--tw-body)"/></linearGradient>
        <linearGradient id="${id}v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1f1d"/><stop offset="1" stop-color="#4a5550"/></linearGradient>
        <linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0f0e"/><stop offset="1" stop-color="#262a28"/></linearGradient>
      </defs>
      <ellipse cx="280" cy="410" rx="222" ry="13" fill="#000" opacity=".16"/>

      <!-- carriage: paper table, paper, platen, knobs, lever. Slides as you type -->
      <g class="tw-car">
        <path d="M-30 228 L-22 150 Q-20 142 -11 142 L231 142 Q240 142 242 150 L250 228 Z" fill="url(#${id}t)" stroke="#8d938f" stroke-width=".8"/>
        <g clip-path="url(#${id}c)">
          <g class="tw-pap">
            <rect x="-22" y="0" width="262" height="330" fill="var(--tw-paper)" stroke="#000" stroke-opacity=".1"/>
            <g class="tw-hlg"></g><g class="tw-txt tw-type"></g>
          </g>
        </g>
        <rect x="-52" y="243" width="324" height="7" rx="2" fill="url(#${id}m)"/>
        <rect x="-42" y="217" width="304" height="31" rx="15.5" fill="url(#${id}r)"/>
        <rect x="-36" y="221" width="292" height="4" rx="2" fill="#fff" opacity=".16"/>
        <rect x="-8" y="244" width="236" height="6" fill="#f3f0e4" stroke="#8d938f" stroke-width=".5"/>
        <path class="tw-ticks" stroke="#555" stroke-width=".6"/>
        <rect x="-60" y="227" width="20" height="12" fill="url(#${id}m)"/>
        <rect x="260" y="227" width="20" height="12" fill="url(#${id}m)"/>
        <rect x="-82" y="218" width="24" height="30" rx="6" fill="url(#${id}k)"/>
        <rect x="278" y="218" width="24" height="30" rx="6" fill="url(#${id}k)"/>
        <path d="M-78 222v22M-74 222v22M-70 222v22M-66 222v22M-62 222v22M282 222v22M286 222v22M290 222v22M294 222v22M298 222v22" stroke="#000" stroke-opacity=".35" stroke-width="1"/>
        <path d="M-44 224 C-60 214 -70 200 -100 192" stroke="url(#${id}m)" stroke-width="5" stroke-linecap="round" fill="none"/>
        <path d="M-44 224 C-60 214 -70 200 -100 192" stroke="#7d837f" stroke-width="5" stroke-linecap="round" fill="none" opacity=".35"/>
        <ellipse cx="-103" cy="191" rx="8" ry="5" fill="#1b1b1b"/>
      </g>

      <!-- body -->
      <path d="M146 252 L414 252 Q438 254 442 276 L458 386 L102 386 L118 276 Q122 254 146 252 Z" fill="url(#${id}s)"/>
      <path d="M150 252 L410 252 Q428 254 432 270 L438 298 L122 298 L128 270 Q132 254 150 252 Z" fill="url(#${id}d)"/>
      <path d="M150 252 L410 252 Q426 253 430 262 L130 262 Q134 253 150 252 Z" fill="#fff" opacity=".18"/>
      <path d="M204 256 A76 32 0 0 0 356 256 Z" fill="url(#${id}w)"/>
      <g class="tw-bars"></g>
      <path d="M204 256 A76 32 0 0 0 356 256" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="1.5"/>
      <ellipse cx="180" cy="276" rx="26" ry="10" fill="url(#${id}m)" stroke="#7d837f" stroke-width=".8"/>
      <ellipse cx="180" cy="275" rx="9" ry="3.5" fill="#2a2a2a"/>
      <ellipse cx="380" cy="276" rx="26" ry="10" fill="url(#${id}m)" stroke="#7d837f" stroke-width=".8"/>
      <ellipse cx="380" cy="275" rx="9" ry="3.5" fill="#2a2a2a"/>
      <path d="M132 300 L428 300 L442 386 L118 386 Z" fill="url(#${id}v)"/>
      <path d="M132 300 L428 300" stroke="#000" stroke-opacity=".4" stroke-width="2"/>
      <g class="tw-keys"></g>
      <g class="tw-key tw-space">
        <path d="M222 388 V381 M338 388 V381" stroke="#8d938f" stroke-width="2.4"/>
        <rect x="208" y="374" width="144" height="9" rx="4.5" fill="#1b1d1c" stroke="#c9ceca" stroke-width="1.6"/>
      </g>
      <path d="M100 384 L460 384 L464 398 Q465 404 457 404 L103 404 Q95 404 96 398 Z" fill="var(--tw-body-dark)"/>
      <path d="M100 384 L460 384" stroke="#fff" stroke-opacity=".2" stroke-width="1.5"/>
      <rect x="244" y="389" width="72" height="10" rx="2" fill="url(#${id}m)" stroke="#7d837f" stroke-width=".5"/>
      <text x="280" y="397" text-anchor="middle" font-family="Spectral,Georgia,serif" font-style="italic" font-size="8" fill="#333">in the loop</text>
      <rect x="118" y="403" width="34" height="6" rx="2" fill="#1b1b1b"/><rect x="408" y="403" width="34" height="6" rx="2" fill="#1b1b1b"/>

      <line class="tw-bar" x1="280" y1="270" x2="280" y2="215" stroke="#9aa09c" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M266 213 h8 v5 h-8z M286 213 h8 v5 h-8z" fill="url(#${id}m)" stroke="#7d837f" stroke-width=".5"/>
      <text class="tw-ding" x="456" y="226">ding!</text>
    </svg>
    <button class="tw-again" type="button">${fig.dataset.again}</button>`;
    const q = s => fig.querySelector(s);
    const car = q('.tw-car'), pap = q('.tw-pap'), txt = q('.tw-txt'), hlg = q('.tw-hlg'), bar = q('.tw-bar'), ding = q('.tw-ding'), space = q('.tw-space'), again = q('.tw-again'), keysG = q('.tw-keys');
    // margin scale ticks
    let tk = ''; for (let x = -4; x < 226; x += CW) tk += `M${x} 244v${(Math.round((x + 4) / CW) % 5) ? 2 : 4}`;
    q('.tw-ticks').setAttribute('d', tk);
    // typebars fanned in the basket
    let tb = ''; for (let i = 1; i < 22; i++) { const a = Math.PI * i / 22, x = 280 - 70 * Math.cos(a), y = 256 + 28 * Math.sin(a); tb += `M${x.toFixed(1)} ${y.toFixed(1)}L${(280 + (x - 280) * .45).toFixed(1)} ${(256 + (y - 256) * .45).toFixed(1)}`; }
    q('.tw-bars').innerHTML = `<path d="${tb}" stroke="#9aa09c" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="280" cy="257" rx="16" ry="5" fill="#2a2e2c"/>`;
    // keys: four stepped rows of glass-top keys with chrome rims, on stems
    const keys = [], keyMap = {};
    const ROWS = [['1234567890', .0], ['QWERTYUIOP', .3], ['ASDFGHJKL;', .55], ['ZXCVBNM,./', .85]];
    ROWS.forEach(([chars, off], r) => {
      const y = 312 + r * 18.5, sp = 24 + r * 1, rx = 9.4 + r * .55, ry = 5.2 + r * .45, n = chars.length;
      const cap = (x, label, w) => {
        const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'tw-key');
        g.innerHTML = `<path d="M${x} ${y + ry}V${y + ry + 10}" stroke="#7d837f" stroke-width="2"/>`
          + `<ellipse cx="${x}" cy="${y + 1.2}" rx="${w}" ry="${ry + .6}" fill="#000" opacity=".45"/>`
          + `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${ry}" fill="#d9ddda" stroke="#6f7571" stroke-width=".6"/>`
          + `<ellipse cx="${x}" cy="${y - .7}" rx="${w - 1.7}" ry="${ry - 1.3}" fill="#151716"/>`
          + `<ellipse cx="${x - w * .3}" cy="${y - ry * .45}" rx="${w * .35}" ry="${ry * .25}" fill="#fff" opacity=".22"/>`
          + (label ? `<text x="${x}" y="${y + 1.4}" text-anchor="middle" font-family="Public Sans,Arial,sans-serif" font-size="${5.2 + r * .35}" font-weight="600" fill="#f1efe8">${label}</text>` : '');
        keysG.appendChild(g); return g;
      };
      for (let i = 0; i < n; i++) {
        const x = 280 + (i - (n - 1) / 2 + off - .45) * sp;
        const g = cap(x, chars[i], rx); keys.push(g); keyMap[chars[i]] = g;
      }
      if (r === 3) { cap(280 + (-(n - 1) / 2 + off - .45 - 1.25) * sp, '⇧', rx + 5); cap(280 + ((n - 1) / 2 + off - .45 + 1.25) * sp, '⇧', rx + 5); }
      if (r === 2) cap(280 + ((n - 1) / 2 + off - .45 + 1.15) * sp, '↵', rx + 3);
    });
    fig.setAttribute('aria-label', (fig.dataset.label || 'Typewriter animation') + ': ' + make(0).filter(o => o[0] === 'type' && o[3] !== 'x').map(o => o[1]).join(' '));

    let line = 0, col = 0, run = 0, fast = false, count = 0, info = {};
    const wait = ms => fast ? Promise.resolve() : new Promise(r => setTimeout(r, ms));
    const place = slow => {
      car.style.transition = fast ? 'none' : slow ? 'transform 420ms cubic-bezier(.3,.7,.2,1)' : '';
      car.style.transform = `translate(${STRIKE - col * CW}px,0)`;
      pap.style.transition = fast ? 'none' : '';
      pap.style.transform = `translate(0,${BASE - TOP - line * LH}px)`;
    };
    const press = async ch => {
      if (fast) return;
      const k = ch === ' ' ? space : keyMap[ch.toUpperCase()] || keys[(ch.charCodeAt(0) * 7) % keys.length];
      k.classList.add('down'); if (ch !== ' ') bar.classList.add('on');
      await wait(55); k.classList.remove('down'); bar.classList.remove('on');
    };
    async function play(instant) {
      fast = !!instant; const me = ++run;
      txt.innerHTML = ''; hlg.innerHTML = ''; info = {}; line = 0; col = 0; place(true);
      again.classList.remove('show');
      for (const [op, a, speed, kind] of make(count)) {
        if (me !== run) return;
        if (op === 'pause') await wait(a);
        else if (op === 'type') {
          const t = document.createElementNS(NS, 'text');
          t.setAttribute('x', col * CW); t.setAttribute('y', TOP + line * LH);
          t.setAttribute('fill', 'var(--tw-ink)'); t.setAttribute('opacity', (0.82 + Math.random() * 0.15).toFixed(2));
          txt.appendChild(t);
          if (kind !== 'x') info[line] = { x: col * CW, len: a.length };
          for (const ch of a) {
            if (me !== run) return;
            await press(ch); t.textContent += ch; col++; place();
            await wait(speed || (45 + Math.random() * 55 + (ch === ' ' ? 30 : 0)));
          }
        } else if (op === 'nl') {
          if (col >= 15 && !fast) { ding.classList.remove('on'); void ding.getBBox(); ding.classList.add('on'); }
          col = 0; line += a; place(true); await wait(500);
        } else if (op === 'goto') {
          line = a; col = 0; place(true); await wait(500);
        } else if (op === 'hl') {
          for (const L of a) {
            const r = document.createElementNS(NS, 'rect'), f = info[L];
            r.setAttribute('x', f.x - 2); r.setAttribute('y', TOP + L * LH - 12);
            r.setAttribute('width', f.len * CW + 4); r.setAttribute('height', 16);
            r.setAttribute('fill', 'var(--tw-hl)'); r.setAttribute('class', 'tw-hlr' + (fast ? ' on' : ''));
            hlg.appendChild(r);
            if (!fast) { void r.getBBox(); requestAnimationFrame(() => r.classList.add('on')); await wait(420); }
          }
        }
      }
      fast = false; again.classList.add('show');
    }
    again.addEventListener('click', () => { count++; play(false); });
    place();
    return { play: () => play(still) };
  }


  document.querySelectorAll('.tw').forEach(fig => {
    const tw = Typewriter(fig);
    if (!('IntersectionObserver' in window)) { tw.play(); return; }
    const io = new IntersectionObserver(es => {
      if (es.some(e => e.isIntersecting)) { io.disconnect(); tw.play(); }
    }, { threshold: 0.4 });
    io.observe(fig);
  });
}
