/* Easter eggs for parkinsjack.netlify.app
 *
 * Secret words (type anywhere on the page, or send them in the Ask My AI chat):
 *   ballion  -> Rarity Run, a pocket version of Ballion
 *   giannis  -> The Giannis Free Throw (10-second shot clock)
 *   packers  -> cheese rain
 *   bucks    -> Bucks green theme (type again to turn off)
 *   sedona   -> red-rock sunset theme (type again to turn off)
 *   google   -> Google colors theme + Jae Crowder photo
 *   ozark / orzark -> military camo theme + G.I. Jane photo
 *   202      -> hand emoji burst
 *   punta potheads -> India colors theme with a flag sweep
 * Taps: triple-tap the Ballion screenshot (Rarity Run) or the headshot (free throws).
 * "Back to Top" sends a skydiver down while the page scrolls up.
 */
(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = {
    get(key) { try { return window.localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { window.localStorage.setItem(key, value); } catch {} },
  };
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  };

  /* ------------------------------------------------------------------ styles */
  const style = el("style");
  style.textContent = `
  .egg-toast{position:fixed;left:50%;bottom:28px;transform:translate(-50%,20px);opacity:0;z-index:120;background:#121417;color:#fff;font:600 14.5px 'Libre Franklin',system-ui,sans-serif;padding:12px 18px;border-radius:999px;box-shadow:0 14px 30px -12px rgba(0,0,0,.5);transition:opacity .25s,transform .25s;pointer-events:none;max-width:calc(100vw - 32px);text-align:center}
  .egg-toast.show{opacity:1;transform:translate(-50%,0)}
  .egg-overlay{position:fixed;inset:0;z-index:110;background:rgba(14,17,22,.62);backdrop-filter:blur(4px);display:grid;place-items:center;padding:16px;animation:eggFade .2s ease}
  @keyframes eggFade{from{opacity:0}to{opacity:1}}
  .egg-panel{position:relative;width:min(440px,100%);max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);overflow:auto;background:#0e1116;color:#e8eaee;border:1px solid #242a34;border-radius:18px;padding:26px 24px 22px;font-family:'Libre Franklin',system-ui,sans-serif;box-shadow:0 30px 70px -30px rgba(0,0,0,.8)}
  .egg-close{position:absolute;top:12px;right:12px;width:34px;height:34px;border-radius:50%;border:1px solid #2c333e;background:#161a21;color:#c3c8d1;font-size:18px;line-height:1;cursor:pointer}
  .egg-close:hover{color:#fff;border-color:#5b7fe6}
  .egg-kicker{font-family:'IBM Plex Mono',monospace;font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;color:#8fb0ff;margin-bottom:8px}
  .egg-panel h2{font-family:Newsreader,Georgia,serif;font-weight:400;font-size:40px;line-height:1.05;color:#fff;margin:0 0 10px;padding-right:30px}
  .egg-panel p{color:#aab1bd;font-size:15px;line-height:1.55;margin:0 0 14px}
  .egg-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:11px 18px;border-radius:999px;border:1px solid #2c333e;background:#161a21;color:#fff;font:600 14.5px 'Libre Franklin',system-ui,sans-serif;cursor:pointer;text-decoration:none}
  .egg-btn:hover{border-color:#5b7fe6}
  .egg-btn.primary{background:#fff;color:#121417;border-color:#fff}
  .egg-btn:disabled{opacity:.5;cursor:default}
  .egg-row{display:flex;gap:10px;flex-wrap:wrap;margin-top:6px}
  .egg-bar{height:6px;border-radius:999px;background:#1d222b;overflow:hidden;margin:4px 0 16px}
  .egg-bar i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#5b7fe6,#8fb0ff);transform-origin:left}
  .egg-prompt{font-size:20px;font-weight:600;color:#fff !important;line-height:1.35}
  .egg-step{display:flex;justify-content:space-between;font-family:'IBM Plex Mono',monospace;font-size:12px;color:#6f7887;margin-bottom:10px}
  .egg-form{display:flex;gap:8px}
  .egg-form input{flex:1;min-width:0;background:#161a21;border:1px solid #2c333e;border-radius:10px;padding:12px 14px;color:#fff;font:16px 'Libre Franklin',system-ui,sans-serif}
  .egg-form input:focus{outline:none;border-color:#5b7fe6;box-shadow:0 0 0 3px rgba(91,127,230,.2)}
  .egg-result{min-height:72px;margin-top:14px;font-size:15px;line-height:1.5}
  .egg-result b{color:#fff}
  .egg-tier{display:inline-block;font-family:'IBM Plex Mono',monospace;font-size:11.5px;text-transform:uppercase;letter-spacing:.06em;padding:3px 9px;border-radius:999px;margin:0 6px;vertical-align:1px}
  .egg-tier.t1{background:#1c2a4d;color:#a9c1ff}.egg-tier.t2{background:#14361f;color:#a7e3bd}.egg-tier.t3{background:#3d2a0b;color:#fcd38d}
  .egg-score{font-family:Newsreader,Georgia,serif;font-size:64px;line-height:1;color:#fff;margin:6px 0 4px}
  .egg-muted{color:#6f7887 !important;font-size:13px !important}
  .egg-canvas{display:block;width:100%;border-radius:12px;background:#11151c;touch-action:none;cursor:grab;margin-top:6px;user-select:none;-webkit-user-select:none}
  .egg-hud{display:flex;justify-content:space-between;align-items:baseline;font-family:'IBM Plex Mono',monospace;font-size:12.5px;color:#8b93a1;padding-right:44px}
  .egg-hud b{font-family:Newsreader,Georgia,serif;font-weight:400;font-size:30px;color:#fff;letter-spacing:0}
  .egg-hud .clock.low b{color:#ff6b6b}
  .egg-cheese{position:fixed;top:-60px;z-index:105;pointer-events:none;will-change:transform}
  .egg-hand{position:fixed;z-index:107;pointer-events:none;will-change:transform,opacity;line-height:1}
  .egg-handtext{position:fixed;inset:0;z-index:106;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(var(--cell) * 1.2);background:rgba(14,17,22,.78)}
  .egg-handline{display:flex;gap:var(--cell)}
  .egg-handglyph{display:grid;grid-template-columns:repeat(5,var(--cell));grid-auto-rows:var(--cell)}
  .egg-handspace{width:calc(var(--cell) * 2)}
  .egg-handglyph span{display:block;width:var(--cell);height:var(--cell);font-size:calc(var(--cell) * .92);line-height:var(--cell);text-align:center}
  .egg-skydiver{position:fixed;top:0;z-index:105;width:92px;height:122px;pointer-events:none;will-change:transform}
  .egg-skydiver .canopy{transform-origin:46px 58px;transform:scale(0);transition:transform .45s cubic-bezier(.2,1.4,.4,1)}
  .egg-skydiver.open .canopy{transform:scale(1)}
  .egg-skydiver.open .arms-out{display:none}
  .egg-skydiver:not(.open) .arms-up{display:none}
  body.theme-bucks{--bg:#efe5cf;--surface:#fbf6ea;--line:#d9caa7;--accent:#00471b;--dark:#0c2b17;--dark-2:#123a20;--dark-line:#1f4d2e}
  body.theme-bucks header{background:rgba(239,229,207,.9)}
  body.theme-sedona{--bg:#f7e4d2;--surface:#fff7ef;--line:#ebcdb4;--accent:#b4441c;--dark:#3a1c12;--dark-2:#4a2519;--dark-line:#5e3222;background:linear-gradient(180deg,#f6a560 0,#f2bf8a 260px,#f7e4d2 720px) no-repeat,var(--bg)}
  body.theme-sedona header{background:rgba(247,228,210,.88)}
  body.theme-india{--bg:#fffaf3;--surface:#ffffff;--line:#f1d2ad;--accent:#138808;--dark:#000080;--dark-2:#0b0b8c;--dark-line:#2323a3;background:linear-gradient(180deg,rgba(255,153,51,.42) 0,rgba(255,153,51,.22) 30%,#fffaf3 38%,#fffaf3 62%,rgba(19,136,8,.2) 70%,rgba(19,136,8,.38) 100%) fixed,var(--bg)}
  body.theme-india header{background:rgba(255,153,51,.88)}
  body.theme-google{--bg:#ffffff;--surface:#ffffff;--line:#dadce0;--accent:#1a73e8;--dark:#202124;--dark-2:#2d2e31;--dark-line:#3c4043}
  body.theme-google header{background:rgba(255,255,255,.96);border-bottom:4px solid;border-image:linear-gradient(90deg,#4285f4 0 25%,#ea4335 25% 50%,#fbbc05 50% 75%,#34a853 75% 100%) 1}
  body.theme-military{--bg:#d9d3b4;--surface:#ebe6cf;--line:#bdb38c;--accent:#4b5320;--dark:#2e3320;--dark-2:#3a4128;--dark-line:#4f5735;background-color:var(--bg);background-image:radial-gradient(ellipse 80px 50px at 18% 22%,rgba(75,83,32,.26) 97%,transparent 100%),radial-gradient(ellipse 60px 90px at 68% 30%,rgba(110,92,58,.22) 97%,transparent 100%),radial-gradient(ellipse 100px 55px at 42% 72%,rgba(46,51,32,.2) 97%,transparent 100%),radial-gradient(ellipse 55px 45px at 88% 82%,rgba(75,83,32,.24) 97%,transparent 100%),radial-gradient(ellipse 70px 40px at 8% 78%,rgba(110,92,58,.2) 97%,transparent 100%);background-size:340px 340px;background-attachment:fixed}
  body.theme-military header{background:rgba(217,211,180,.92)}
  body.theme-rainbow{--accent:#750787;--line:rgba(18,20,23,.1);--dark:#2a0f3d;--dark-2:#3a1652;--dark-line:#4d2069;background:linear-gradient(120deg,#e40303,#ff8c00,#ffed00,#008026,#004dff,#750787,#e40303) 0 0/400% 400% fixed;animation:eggRainbow 14s linear infinite}
  @keyframes eggRainbow{to{background-position:400% 0}}
  body.theme-rainbow header{background:rgba(255,255,255,.9);border-bottom:5px solid;border-image:linear-gradient(90deg,#e40303,#ff8c00,#ffed00,#008026,#004dff,#750787) 1}
  body.theme-rainbow main > .wrap, body.theme-rainbow main > section:not(.dark){background:rgba(255,255,255,.42)}
  body.theme-rainbow main > .wrap{border-radius:0 0 28px 28px}
  body.theme-rainbow main > section.dark{border-top:6px solid;border-bottom:6px solid;border-image:linear-gradient(90deg,#e40303,#ff8c00,#ffed00,#008026,#004dff,#750787) 1}
  body.theme-rainbow h1, body.theme-rainbow h2.serif{background:linear-gradient(90deg,#e40303,#ff8c00,#e6c800,#008026,#004dff,#750787);-webkit-background-clip:text;background-clip:text;color:transparent !important}
  body.theme-rainbow footer{background:rgba(255,255,255,.85)}
  @media (prefers-reduced-motion:reduce){body.theme-rainbow{animation:none}}
  .egg-stripes{position:fixed;inset:0;z-index:115;pointer-events:none;display:grid}
  .rebuild-layer{position:fixed;inset:0;z-index:108;touch-action:none;cursor:crosshair}
  .rebuild-grid{position:absolute;background-image:linear-gradient(rgba(127,127,127,.09) 1px,transparent 1px),linear-gradient(90deg,rgba(127,127,127,.09) 1px,transparent 1px);background-size:var(--cell) var(--cell);border-top:1px dashed rgba(127,127,127,.3)}
  .rebuild-piece{position:absolute;overflow:hidden;border-radius:10px;background:var(--surface,#fff);box-shadow:0 14px 30px -14px rgba(0,0,0,.45),0 0 0 1px rgba(18,20,23,.12);transition:left .08s linear,top .08s linear,width .12s ease,height .12s ease;will-change:transform}
  .rebuild-piece.dark{background:#0e1116}
  .rebuild-piece.active{box-shadow:0 0 0 2px var(--accent,#1f4fd8),0 18px 40px -16px rgba(0,0,0,.5)}
  .rebuild-inner{position:absolute;left:0;top:0;transform-origin:0 0;pointer-events:none;transition:transform .12s ease}
  .rebuild-ctx{padding:0 !important;margin:0 !important;border:0 !important;background:transparent !important;min-height:0 !important}
  .rebuild-ghost{position:absolute;display:none;border:2px dashed rgba(31,79,216,.55);border-radius:10px;transition:left .08s linear,top .08s linear}
  .rebuild-flash{position:absolute;pointer-events:none;background:linear-gradient(90deg,transparent,rgba(31,79,216,.35),transparent);box-shadow:0 0 24px rgba(31,79,216,.5)}
  .rebuild-hud{position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:109;display:flex;align-items:center;gap:12px;max-width:calc(100vw - 24px);padding:8px 8px 8px 16px;border-radius:999px;background:#121417;color:#fff;font:500 13px 'Libre Franklin',system-ui,sans-serif;white-space:nowrap;box-shadow:0 12px 30px -12px rgba(0,0,0,.5)}
  .rebuild-hud b{font-weight:700}
  .rebuild-note{color:#a7e3bd;overflow:hidden;text-overflow:ellipsis}
  .rebuild-hud .keys{color:#8b93a1}
  .rebuild-skip{border:1px solid #3a4250;background:#1d222b;color:#fff;border-radius:999px;padding:6px 14px;font:600 12.5px 'Libre Franklin',system-ui,sans-serif;cursor:pointer}
  .rebuild-pad{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:109;display:flex;gap:10px}
  .rebuild-pad button{width:58px;height:58px;border-radius:16px;border:1px solid #2c333e;background:#121417;color:#fff;font-size:22px;touch-action:manipulation;box-shadow:0 10px 24px -12px rgba(0,0,0,.6)}
  @media (max-width:699px){.rebuild-hud .keys{display:none}.rebuild-hud{font-size:12px;gap:8px}}
  .stack-glyph{display:inline-flex;align-items:center;gap:7px;vertical-align:-2px;margin-left:8px;padding:2px;border:0;background:none;color:inherit;cursor:pointer}
  .stack-glyph svg{opacity:.7;transition:opacity .2s}
  .stack-glyph:hover svg,.stack-glyph:focus-visible svg{opacity:1;animation:stackWiggle .5s ease}
  .stack-dare{font:italic 600 13px/1 Georgia,serif;text-transform:none;letter-spacing:0;color:var(--accent,#2f5bea);opacity:.9;transform:rotate(-3deg);display:inline-block;animation:stackNudge 2.6s ease-in-out infinite;white-space:nowrap}
  .stack-glyph:hover .stack-dare{opacity:1}
  @keyframes stackNudge{0%,70%,100%{transform:rotate(-3deg) translateX(0)}78%{transform:rotate(-3deg) translateX(-4px)}86%{transform:rotate(-3deg) translateX(0)}92%{transform:rotate(-3deg) translateX(-3px)}}
  @media (prefers-reduced-motion:reduce){.stack-dare{animation:none}}
  @keyframes stackWiggle{25%{transform:rotate(-12deg)}75%{transform:rotate(12deg)}}
  .egg-photo{display:block;width:100%;max-height:60vh;object-fit:contain;border-radius:12px;background:#161a21;margin:4px 0 10px}
  .egg-credit{font-size:12px;color:#6f7887;text-decoration:underline}
  .egg-india{position:fixed;inset:0;z-index:115;pointer-events:none;display:grid;grid-template-rows:1fr 1fr 1fr}
  .egg-india i{display:block}
  .egg-india i:nth-child(1){background:#ff9933}.egg-india i:nth-child(2){background:#fff}.egg-india i:nth-child(3){background:#138808}
  .egg-india svg{position:absolute;left:50%;top:50%;width:min(26vh,180px);height:min(26vh,180px);margin:calc(min(26vh,180px) / -2) 0 0 calc(min(26vh,180px) / -2);animation:eggSpin 1.6s linear infinite}
  @keyframes eggSpin{to{transform:rotate(360deg)}}
  `;
  document.head.appendChild(style);

  /* ------------------------------------------------------------------ audio */
  let audioCtx;
  const tone = (freq, duration, { type = "sine", volume = 0.06, delay = 0, slideTo } = {}) => {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const start = audioCtx.currentTime + delay;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + duration);
      gain.gain.setValueAtTime(volume, start);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(start);
      osc.stop(start + duration + 0.02);
    } catch {}
  };
  const sounds = {
    good: () => { tone(660, 0.12, { type: "triangle" }); tone(990, 0.18, { type: "triangle", delay: 0.09 }); },
    great: () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.16, { type: "triangle", delay: i * 0.07 })); },
    miss: () => tone(220, 0.25, { type: "sine", slideTo: 140 }),
    swish: () => tone(1400, 0.22, { type: "sine", volume: 0.04, slideTo: 500 }),
    clank: () => tone(170, 0.12, { type: "square", volume: 0.035 }),
    buzzer: () => { tone(110, 0.75, { type: "sawtooth", volume: 0.07 }); tone(116, 0.75, { type: "sawtooth", volume: 0.05 }); },
  };

  /* ------------------------------------------------------------------ toast */
  let toastTimer;
  const toast = (text, ms = 2800) => {
    let node = document.querySelector(".egg-toast");
    if (!node) { node = el("div", "egg-toast"); node.setAttribute("role", "status"); document.body.appendChild(node); }
    node.textContent = text;
    requestAnimationFrame(() => node.classList.add("show"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.classList.remove("show"), ms);
  };

  /* ------------------------------------------------------------------ overlay */
  let activeOverlay = null;
  const openOverlay = (label, onClose) => {
    if (activeOverlay) activeOverlay.close();
    const previousFocus = document.activeElement;
    const root = el("div", "egg-overlay");
    const panel = el("div", "egg-panel");
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-label", label);
    const closeBtn = el("button", "egg-close", "×");
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", "Close");
    const body = el("div");
    panel.append(closeBtn, body);
    root.appendChild(panel);
    document.body.appendChild(root);
    document.documentElement.style.overflow = "hidden";

    const onKey = (event) => {
      if (event.key === "Escape") { overlay.close(); return; }
      if (event.key !== "Tab") return;
      // Keep keyboard focus inside the dialog.
      const focusable = [...panel.querySelectorAll("button:not(:disabled), input:not(:disabled), a[href]")];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !panel.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };
    const overlay = {
      body,
      closed: false,
      allowTyping: false, // photo pop-ups set this so a new secret word can replace them
      close() {
        if (overlay.closed) return;
        overlay.closed = true;
        onClose?.();
        root.remove();
        document.removeEventListener("keydown", onKey, true);
        document.documentElement.style.overflow = "";
        if (activeOverlay === overlay) activeOverlay = null;
        // On touch devices, don't refocus a text box (it would pop the keyboard back up).
        // Don't put the cursor back in a text box (like the chat): typed secret words would land there
        // instead of the page, and on phones it pops the keyboard back up.
        const isTextBox = previousFocus && /^(input|textarea)$/i.test(previousFocus.tagName);
        if (!isTextBox) {
          try { previousFocus?.focus({ preventScroll: true }); } catch {}
        }
      },
    };
    closeBtn.addEventListener("click", () => overlay.close());
    // Close on a full tap/click on the backdrop (not pointerdown, which can click through on touch).
    let pressedBackdrop = false;
    root.addEventListener("pointerdown", (event) => { pressedBackdrop = event.target === root; });
    root.addEventListener("click", (event) => {
      if (event.target === root && pressedBackdrop) overlay.close();
      pressedBackdrop = false;
    });
    document.addEventListener("keydown", onKey, true);
    activeOverlay = overlay;
    closeBtn.focus({ preventScroll: true });
    return overlay;
  };

  /* ------------------------------------------------------------------ 1. Rarity Run */
  // [answer, tier (1 common, 2 rare, 3 legendary), extra accepted spellings]
  const RARITY_PROMPTS = [
    {
      q: "Name a quarterback who won Super Bowl MVP (Super Bowls XXXV through LIX).",
      answers: [
        ["Tom Brady", 1, ["tb12"]], ["Patrick Mahomes", 1, ["pat mahomes"]], ["Peyton Manning", 1, []],
        ["Eli Manning", 1, []], ["Aaron Rodgers", 1, []],
        ["Drew Brees", 2, []], ["Joe Flacco", 2, []], ["Jalen Hurts", 2, []],
        ["Nick Foles", 3, []],
      ],
    },
    {
      q: "Name a player who won NBA Finals MVP between 2000 and 2025.",
      answers: [
        ["LeBron James", 1, ["lebron", "bron", "king james"]], ["Stephen Curry", 1, ["steph", "steph curry"]],
        ["Kevin Durant", 1, ["kd"]], ["Kobe Bryant", 1, ["kobe"]], ["Shaquille O'Neal", 1, ["shaq", "shaquille oneal", "oneal"]],
        ["Giannis Antetokounmpo", 1, ["giannis", "greek freak"]], ["Tim Duncan", 1, []],
        ["Dirk Nowitzki", 2, ["dirk"]], ["Dwyane Wade", 2, ["d wade", "dwade", "dwayne wade"]],
        ["Kawhi Leonard", 2, ["kawhi"]], ["Nikola Jokic", 2, ["jokic", "joker"]], ["Paul Pierce", 2, []],
        ["Shai Gilgeous-Alexander", 2, ["sga", "shai", "gilgeous alexander"]],
        ["Chauncey Billups", 3, ["chauncey"]], ["Tony Parker", 3, []], ["Andre Iguodala", 3, ["iggy"]],
        ["Jaylen Brown", 3, []],
      ],
    },
    {
      q: "Name a quarterback who has started a regular season game for the Green Bay Packers.",
      answers: [
        ["Brett Favre", 1, []], ["Aaron Rodgers", 1, []], ["Jordan Love", 1, []],
        ["Bart Starr", 2, []], ["Don Majkowski", 2, ["majik", "the majik man"]], ["Lynn Dickey", 2, []],
        ["Matt Flynn", 2, []], ["Brett Hundley", 2, []], ["Malik Willis", 2, []],
        ["Scott Tolzien", 3, []], ["Seneca Wallace", 3, []], ["Randy Wright", 3, []], ["Anthony Dilweg", 3, []],
        ["Mike Tomczak", 3, []], ["Scott Hunter", 3, []], ["David Whitehurst", 3, []],
      ],
    },
  ];
  const TIERS = { 1: ["common", 100], 2: ["rare", 250], 3: ["legendary", 500] };
  const SECONDS_PER_PROMPT = 10;
  const normalize = (text) => String(text).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/'/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();

  const matchAnswer = (prompt, guess) => {
    const g = normalize(guess);
    if (!g) return null;
    for (const entry of prompt.answers) {
      const [name, , aliases] = entry;
      if (normalize(name) === g || aliases.some((a) => normalize(a) === g)) return entry;
    }
    // Last name only: the first listed (most common) player with that last name wins.
    for (const entry of prompt.answers) {
      if (normalize(entry[0]).split(" ").slice(1).join(" ") === g) return entry;
    }
    return null;
  };

  const rarityRun = () => {
    let timer = null;
    let raf = null;
    const overlay = openOverlay("Rarity Run", () => { clearTimeout(timer); cancelAnimationFrame(raf); });
    const view = overlay.body;

    const intro = () => {
      const best = Number(store.get("jp-rarity-best") || 0);
      view.innerHTML = "";
      view.append(
        el("div", "egg-kicker", "Secret unlocked"),
        el("h2", null, "Rarity Run"),
        el("p", null, "A pocket version of Ballion, the daily sports trivia game Jack built. Three prompts, ten seconds each. The rarer your correct answer, the more it's worth."),
        el("p", "egg-muted", best ? `Your best: ${best.toLocaleString()} points` : "Common answers are worth 100. Legendary answers are worth 500."),
      );
      const row = el("div", "egg-row");
      const start = el("button", "egg-btn primary", "Start");
      start.type = "button";
      start.addEventListener("click", () => play());
      row.appendChild(start);
      view.appendChild(row);
      start.focus({ preventScroll: true });
    };

    const play = () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      const prompts = [...RARITY_PROMPTS].sort(() => Math.random() - 0.5);
      let index = 0;
      let score = 0;

      const showPrompt = () => {
        const prompt = prompts[index];
        let answered = false;
        view.innerHTML = "";
        const step = el("div", "egg-step");
        const pts = el("span", null, `${score.toLocaleString()} pts`);
        step.append(el("span", null, `Prompt ${index + 1} of ${prompts.length}`), pts);
        const bar = el("div", "egg-bar");
        const fill = el("i");
        bar.appendChild(fill);
        const form = el("form", "egg-form");
        const input = el("input");
        input.type = "text";
        input.placeholder = "Your answer";
        input.autocomplete = "off";
        input.setAttribute("aria-label", "Your answer");
        input.spellcheck = false;
        const submit = el("button", "egg-btn primary", "Go");
        submit.type = "submit";
        form.append(input, submit);
        const result = el("div", "egg-result");
        result.setAttribute("aria-live", "polite");
        view.append(step, bar, el("p", "egg-prompt", prompt.q), form, result);
        input.focus({ preventScroll: true });

        const finish = (guess, timedOut) => {
          if (answered || overlay.closed) return;
          answered = true;
          cancelAnimationFrame(raf);
          input.disabled = true;
          submit.disabled = true;
          const hit = timedOut ? null : matchAnswer(prompt, guess);
          result.innerHTML = "";
          if (hit) {
            const [name, tier] = hit;
            const [label, points] = TIERS[tier];
            score += points;
            const line = el("div");
            line.append("✓ ", el("b", null, name), el("span", `egg-tier t${tier}`, label), `+${points}`);
            result.appendChild(line);
            (tier === 3 ? sounds.great : sounds.good)();
          } else {
            result.appendChild(el("div", null, timedOut ? "⏱ Time's up." : "✗ That one's not on the list."));
            sounds.miss();
          }
          const rarer = prompt.answers.filter((a) => a[1] === 3 && (!hit || a[0] !== hit[0])).map((a) => a[0]).slice(0, 2);
          if (rarer.length) result.appendChild(el("div", "egg-muted", `Legendary answers: ${rarer.join(", ")}`));
          pts.textContent = `${score.toLocaleString()} pts`;
          timer = setTimeout(() => {
            index += 1;
            if (index < prompts.length) showPrompt(); else end();
          }, 2200);
        };

        const started = performance.now();
        const tick = () => {
          const left = Math.max(0, 1 - (performance.now() - started) / (SECONDS_PER_PROMPT * 1000));
          fill.style.transform = `scaleX(${left})`;
          if (left <= 0) { finish(null, true); return; }
          raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        form.addEventListener("submit", (event) => {
          event.preventDefault();
          if (!input.value.trim()) return;
          finish(input.value, false);
        });
      };

      const end = () => {
        const previousBest = Number(store.get("jp-rarity-best") || 0);
        const newBest = score > previousBest;
        if (newBest) store.set("jp-rarity-best", String(score));
        view.innerHTML = "";
        view.append(
          el("div", "egg-kicker", newBest && score > 0 ? "New personal best" : "Final score"),
          el("div", "egg-score", score.toLocaleString()),
          el("p", "egg-muted", `points out of ${(prompts.length * 500).toLocaleString()} possible`),
          el("p", null, "You just played a pocket version of Ballion, built by Jack. The real game has a new climb every day, with live multiplayer."),
        );
        const row = el("div", "egg-row");
        const real = el("a", "egg-btn primary", "Play Ballion ↗");
        real.href = "https://playballion.com";
        real.target = "_blank";
        real.rel = "noopener";
        const again = el("button", "egg-btn", "Play Again");
        again.type = "button";
        again.addEventListener("click", () => play());
        row.append(real, again);
        view.appendChild(row);
        real.focus({ preventScroll: true });
      };

      showPrompt();
    };

    intro();
  };

  /* ------------------------------------------------------------------ 2. Giannis Free Throw */
  const freeThrows = () => {
    const SHOTS = 5;
    const CLOCK = 10;
    let raf = null;
    let pendingTimer = null;
    const overlay = openOverlay("The Giannis Free Throw", () => { cancelAnimationFrame(raf); clearTimeout(pendingTimer); });
    const view = overlay.body;

    const intro = () => {
      const best = Number(store.get("jp-ft-best") || 0);
      view.innerHTML = "";
      view.append(
        el("div", "egg-kicker", "Secret unlocked"),
        el("h2", null, "The Giannis Free Throw"),
        el("p", null, "Five free throws. Pull back on the ball, aim with the dotted arc, and let go to shoot."),
        el("p", null, "Take your time with the routine, but not too much: after 10 seconds it's a violation."),
        el("p", "egg-muted", best ? `Your best: ${best} of ${SHOTS}` : "Jack's favorite player would approve."),
      );
      const row = el("div", "egg-row");
      const start = el("button", "egg-btn primary", "Step to the Line");
      start.type = "button";
      start.addEventListener("click", () => play());
      row.appendChild(start);
      view.appendChild(row);
      start.focus({ preventScroll: true });
    };

    const play = () => {
      cancelAnimationFrame(raf);
      clearTimeout(pendingTimer);
      view.innerHTML = "";
      const hud = el("div", "egg-hud");
      const madeEl = el("div");
      const clockEl = el("div", "clock");
      hud.append(madeEl, clockEl);
      const canvas = el("canvas", "egg-canvas");
      canvas.setAttribute("role", "img");
      canvas.setAttribute("aria-label", "Free throw court. Drag back from the ball and release to shoot.");
      const msg = el("p", "egg-muted", "Pull back on the ball and release.");
      msg.style.margin = "10px 0 0";
      msg.setAttribute("aria-live", "polite");
      view.append(hud, canvas, msg);

      const W = Math.max(260, Math.min(392, view.clientWidth || 392));
      const H = Math.round(W * 1.2);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.aspectRatio = `${W} / ${H}`;
      const ctx = canvas.getContext("2d");
      ctx.scale(dpr, dpr);

      const G = 1500;
      const R = 12;
      const floorY = H - 26;
      const board = { x: W - 30, top: H * 0.15, bottom: H * 0.34 };
      const rimY = H * 0.3;
      const backRim = { x: board.x - 6, y: rimY };
      const frontRim = { x: board.x - 6 - 62, y: rimY };
      const start = { x: W * 0.2, y: floorY - 110 };

      let made = 0;
      let taken = 0;
      let state = "ready"; // ready | aiming | flight | between | done
      let ball = { x: start.x, y: start.y, vx: 0, vy: 0 };
      let aim = null;
      let clockStart = performance.now();
      let flightStart = 0;
      let scored = false;
      let last = performance.now();
      let net = 0;

      const updateHud = () => {
        madeEl.innerHTML = "";
        madeEl.append(el("b", null, `${made}/${taken}`), document.createTextNode(` · ${SHOTS - taken} left`));
      };
      updateHud();

      const finishGame = () => {
        state = "done";
        const previousBest = Number(store.get("jp-ft-best") || 0);
        const newBest = made > previousBest;
        if (newBest) store.set("jp-ft-best", String(made));
        const verdict = made === SHOTS ? "Perfect from the line. Giannis would be proud."
          : made >= 3 ? "Solid trip to the line." : "Even the greats have off nights.";
        pendingTimer = setTimeout(() => {
          if (overlay.closed) return;
          cancelAnimationFrame(raf);
          view.innerHTML = "";
          view.append(
            el("div", "egg-kicker", newBest && made > 0 ? "New personal best" : "Final"),
            el("div", "egg-score", `${made}/${SHOTS}`),
            el("p", null, verdict),
            el("p", "egg-muted", "Psst: there are more secrets on this page."),
          );
          const row = el("div", "egg-row");
          const again = el("button", "egg-btn primary", "Shoot Again");
          again.type = "button";
          again.addEventListener("click", () => play());
          const done = el("button", "egg-btn", "Done");
          done.type = "button";
          done.addEventListener("click", () => overlay.close());
          row.append(again, done);
          view.appendChild(row);
          again.focus({ preventScroll: true });
        }, 600);
      };

      const resetBall = () => {
        if (overlay.closed) return;
        ball = { x: start.x, y: start.y, vx: 0, vy: 0 };
        scored = false;
        if (taken >= SHOTS) { finishGame(); return; }
        state = "ready";
        clockStart = performance.now();
        msg.textContent = "Pull back on the ball and release.";
      };

      const endShot = (text) => {
        if (state === "between" || state === "done") return;
        taken += 1;
        msg.textContent = text;
        updateHud();
        state = "between";
        pendingTimer = setTimeout(resetBall, 1000);
      };

      const toLocal = (event) => {
        const rect = canvas.getBoundingClientRect();
        return { x: (event.clientX - rect.left) * (W / rect.width), y: (event.clientY - rect.top) * (H / rect.height) };
      };
      const launchVelocity = () => {
        const dx = aim.sx - aim.x;
        const dy = aim.sy - aim.y;
        // Full power at a pull of about a third of the court, so shots fit on small screens.
        const max = 1400;
        const power = max / (0.36 * W);
        let vx = dx * power;
        let vy = dy * power;
        const speed = Math.hypot(vx, vy);
        if (speed > max) { vx *= max / speed; vy *= max / speed; }
        return { vx, vy, pull: Math.hypot(dx, dy) };
      };

      canvas.addEventListener("pointerdown", (event) => {
        if (state !== "ready") return;
        const p = toLocal(event);
        if (Math.hypot(p.x - ball.x, p.y - ball.y) > 70) { msg.textContent = "Grab the ball to shoot."; return; }
        try { canvas.setPointerCapture(event.pointerId); } catch {}
        aim = { sx: p.x, sy: p.y, x: p.x, y: p.y };
        state = "aiming";
        canvas.style.cursor = "grabbing";
      });
      canvas.addEventListener("pointermove", (event) => {
        if (state !== "aiming" || !aim) return;
        const p = toLocal(event);
        aim.x = p.x;
        aim.y = p.y;
      });
      const release = () => {
        if (state !== "aiming" || !aim) return;
        canvas.style.cursor = "grab";
        const v = launchVelocity();
        aim = null;
        if (v.pull < 12) { state = "ready"; return; }
        ball.vx = v.vx;
        ball.vy = v.vy;
        state = "flight";
        flightStart = performance.now();
        msg.textContent = "";
      };
      canvas.addEventListener("pointerup", release);
      // An interrupted touch (system gesture, alert) puts the ball back instead of shooting it.
      canvas.addEventListener("pointercancel", () => {
        if (state !== "aiming") return;
        aim = null;
        state = "ready";
        canvas.style.cursor = "grab";
      });

      const bounceOffPoint = (point) => {
        const dx = ball.x - point.x;
        const dy = ball.y - point.y;
        const dist = Math.hypot(dx, dy);
        const min = R + 3;
        if (dist >= min || dist === 0) return;
        const nx = dx / dist;
        const ny = dy / dist;
        ball.x = point.x + nx * min;
        ball.y = point.y + ny * min;
        const dot = ball.vx * nx + ball.vy * ny;
        if (dot < 0) {
          ball.vx = (ball.vx - 2 * dot * nx) * 0.62;
          ball.vy = (ball.vy - 2 * dot * ny) * 0.62;
          sounds.clank();
        }
      };

      const step = (dt) => {
        const prevY = ball.y;
        ball.vy += G * dt;
        ball.x += ball.vx * dt;
        ball.y += ball.vy * dt;
        if (ball.x + R > board.x && ball.y > board.top && ball.y < board.bottom && ball.vx > 0) {
          ball.x = board.x - R;
          ball.vx *= -0.55;
          sounds.clank();
        }
        bounceOffPoint(frontRim);
        bounceOffPoint(backRim);
        if (state === "flight" && !scored && prevY < rimY && ball.y >= rimY && ball.vy > 0 && ball.x > frontRim.x + 3 && ball.x < backRim.x - 3) {
          scored = true;
          made += 1;
          net = 1;
          sounds.swish();
          updateHud();
        }
        if (ball.y + R > floorY) {
          ball.y = floorY - R;
          ball.vy *= -0.5;
          ball.vx *= 0.8;
          if (Math.abs(ball.vy) < 60) ball.vy = 0;
        }
      };

      const drawCourt = (now) => {
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = "#1a1f28";
        ctx.fillRect(0, floorY, W, H - floorY);
        ctx.strokeStyle = "#2a313d";
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(0, floorY); ctx.lineTo(W, floorY); ctx.stroke();
        ctx.fillStyle = "#5b7fe6";
        ctx.fillRect(start.x - 22, floorY - 2, 44, 4);
        ctx.fillStyle = "#2a313d";
        ctx.fillRect(board.x + 4, board.top + 30, 6, floorY - board.top - 30);
        ctx.fillStyle = "#e8eaee";
        ctx.fillRect(board.x, board.top, 5, board.bottom - board.top);
        const sway = net * Math.sin(now / 40) * 3;
        ctx.strokeStyle = "rgba(232,234,238,.55)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        for (let i = 0; i <= 4; i += 1) {
          const t = i / 4;
          const topX = frontRim.x + (backRim.x - frontRim.x) * t;
          const botX = frontRim.x + 14 + (backRim.x - frontRim.x - 28) * t + sway;
          ctx.moveTo(topX, rimY);
          ctx.lineTo(botX, rimY + 36 + net * 6);
        }
        ctx.stroke();
        net *= 0.93;
        ctx.strokeStyle = "#ff6a00";
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(frontRim.x, rimY); ctx.lineTo(backRim.x + 6, rimY); ctx.stroke();
      };

      const drawBall = () => {
        ctx.save();
        ctx.translate(ball.x, ball.y);
        ctx.fillStyle = "#f08a24";
        ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "rgba(40,20,5,.7)";
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-R, 0); ctx.lineTo(R, 0); ctx.moveTo(0, -R); ctx.lineTo(0, R); ctx.stroke();
        ctx.restore();
      };

      const drawAim = () => {
        if (!aim) return;
        const v = launchVelocity();
        ctx.fillStyle = "rgba(143,176,255,.85)";
        let x = ball.x;
        let y = ball.y;
        let vx = v.vx;
        let vy = v.vy;
        // Short preview: shows the launch angle, not the whole shot.
        for (let i = 0; i < 8; i += 1) {
          const dt = 0.035;
          vy += G * dt; x += vx * dt; y += vy * dt;
          ctx.globalAlpha = 1 - i / 8;
          ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;
      };

      const frame = (now) => {
        if (overlay.closed) return;
        const dt = Math.min(0.033, Math.max(0, (now - last) / 1000));
        last = now;

        if (state === "ready" || state === "aiming") {
          const left = Math.max(0, CLOCK - (now - clockStart) / 1000);
          clockEl.className = `clock${left <= 3 ? " low" : ""}`;
          clockEl.innerHTML = "";
          clockEl.append(document.createTextNode("shot clock "), el("b", null, String(Math.ceil(left))));
          if (left <= 0) {
            aim = null;
            canvas.style.cursor = "grab";
            sounds.buzzer();
            endShot("Violation! That's the 10-second rule.");
          }
        }
        if (state === "flight" || state === "between") {
          for (let i = 0; i < 3; i += 1) step(dt / 3);
          const settled = ball.vy === 0 && Math.abs(ball.vx) < 25 && ball.y >= floorY - R - 1;
          if (state === "flight" && (settled || now - flightStart > 3200 || ball.x < -30 || ball.x > W + 30)) {
            endShot(scored ? "Swish. Count it." : "Off the mark. Shake it off.");
          }
        }

        drawCourt(now);
        drawAim();
        drawBall();
        raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    };

    intro();
  };

  /* ------------------------------------------------------------------ 3. Skydiver back to top */
  const skydiverSVG = `
    <svg viewBox="0 0 92 122" width="92" height="122" aria-hidden="true">
      <g class="canopy">
        <path d="M6 44 C 6 10, 86 10, 86 44 C 74 36, 60 36, 46 44 C 32 36, 18 36, 6 44 Z" fill="var(--accent, #1f4fd8)"/>
        <path d="M32 21 C 36 30, 38 37, 46 44 M60 21 C 56 30, 54 37, 46 44" stroke="rgba(255,255,255,.55)" stroke-width="2" fill="none"/>
        <path d="M8 44 L40 84 M84 44 L52 84 M46 44 L46 82" stroke="#121417" stroke-width="1" opacity=".55"/>
      </g>
      <g stroke="#121417" stroke-width="3" stroke-linecap="round" fill="none">
        <circle cx="46" cy="80" r="6" fill="#121417"/>
        <path d="M46 86 L46 104"/>
        <path class="arms-up" d="M46 90 L38 82 M46 90 L54 82"/>
        <path class="arms-out" d="M46 90 L30 86 M46 90 L62 86"/>
        <path d="M46 104 L38 118 M46 104 L54 118"/>
      </g>
    </svg>`;

  let skydiving = false;
  const skydiveToTop = () => {
    if (skydiving) return;
    const startY = window.scrollY;
    skydiving = true;
    const duration = Math.min(2600, Math.max(1500, startY / 3));
    const diver = el("div", "egg-skydiver");
    diver.innerHTML = skydiverSVG;
    diver.style.left = `${Math.round(window.innerWidth * (window.innerWidth < 700 ? 0.6 : 0.72))}px`;
    document.body.appendChild(diver);
    const landY = window.innerHeight * 0.52;
    const t0 = performance.now();
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const tick = (now) => {
      const t = Math.min(1, (now - t0) / duration);
      window.scrollTo({ top: Math.round(startY * (1 - ease(t))), behavior: "instant" });
      if (t > 0.28) diver.classList.add("open");
      const fall = t < 0.28 ? (t / 0.28) * 0.45 : 0.45 + ((t - 0.28) / 0.72) * 0.55;
      const y = -130 + (landY + 130) * fall;
      const sway = t > 0.28 ? Math.sin(now / 260) * 10 * (1 - t) : 0;
      diver.style.transform = `translate(${sway}px, ${y}px) rotate(${sway * 0.6}deg)`;
      if (t < 1) { requestAnimationFrame(tick); return; }
      skydiving = false;
      const fade = diver.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 700, delay: 400, fill: "forwards" });
      fade.finished.then(() => diver.remove(), () => diver.remove());
      toast("Landed. Jack has actually been skydiving.");
    };
    requestAnimationFrame(tick);
  };

  /* ------------------------------------------------------------------ 4. Emoji rain, themes, photo pop-ups */
  const emojiRain = (emojis, message) => {
    if (message) toast(message);
    if (reduceMotion) return;
    const count = window.innerWidth < 700 ? 22 : 40;
    for (let i = 0; i < count; i += 1) {
      const cheese = el("div", "egg-cheese", emojis[Math.floor(Math.random() * emojis.length)]);
      cheese.setAttribute("aria-hidden", "true");
      cheese.style.left = `${Math.random() * 96}vw`;
      cheese.style.fontSize = `${22 + Math.random() * 18}px`;
      document.body.appendChild(cheese);
      const drift = (Math.random() - 0.5) * 160;
      const spin = (Math.random() - 0.5) * 720;
      cheese.animate(
        [{ transform: "translate(0,0) rotate(0deg)" }, { transform: `translate(${drift}px, ${window.innerHeight + 120}px) rotate(${spin}deg)` }],
        { duration: 2200 + Math.random() * 2200, delay: Math.random() * 1200, easing: "cubic-bezier(.3,.1,.6,1)", fill: "forwards" },
      ).finished.then(() => cheese.remove(), () => cheese.remove());
    }
  };
  const cheeseRain = () => emojiRain(["\u{1F9C0}"], "Go Pack Go!");
  // 202: a burst of hand emojis that pop up all over the screen and hang there for a few seconds.
  // Always shows a toast, and still appears (fading in place) when the visitor has reduced motion on.
  const HANDS = ["\u{1F44B}", "✋", "\u{1F64C}", "\u{1F44F}", "\u{1F91A}", "\u{1F590}️", "\u{1F450}", "\u{1F919}", "✌️", "\u{1F44D}"];
  // "THE HAND" spelled out in giant letters made of hand emojis (5x7 dot-matrix font).
  const HAND_FONT = {
    T: ["#####", "..#..", "..#..", "..#..", "..#..", "..#..", "..#.."],
    H: ["#...#", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
    E: ["#####", "#....", "#....", "####.", "#....", "#....", "#####"],
    A: [".###.", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
    N: ["#...#", "##..#", "#.#.#", "#..##", "#...#", "#...#", "#...#"],
    D: ["####.", "#...#", "#...#", "#...#", "#...#", "#...#", "####."],
  };
  const spellTheHand = () => {
    document.querySelectorAll(".egg-handtext").forEach((node) => node.remove());
    const narrow = window.innerWidth < 760;
    const lines = narrow ? ["THE", "HAND"] : ["THE HAND"];
    // Size each emoji "pixel" so the widest line fits the screen.
    const widest = Math.max(...lines.map((line) => line.length * 6 - 1));
    const cell = Math.max(9, Math.min(30, Math.floor((window.innerWidth * 0.92) / widest)));
    const wrap = el("div", "egg-handtext");
    wrap.setAttribute("role", "status");
    wrap.setAttribute("aria-label", "THE HAND");
    wrap.style.setProperty("--cell", `${cell}px`);
    let order = 0;
    const cells = [];
    lines.forEach((line) => {
      const row = el("div", "egg-handline");
      [...line].forEach((ch) => {
        const glyph = el("div", ch === " " ? "egg-handspace" : "egg-handglyph");
        if (ch !== " ") {
          HAND_FONT[ch].forEach((bits) => [...bits].forEach((bit) => {
            const dot = el("span", null, bit === "#" ? "✋" : "");
            if (bit === "#") cells.push([dot, order]);
            glyph.appendChild(dot);
          }));
          order += 1;
        }
        row.appendChild(glyph);
      });
      wrap.appendChild(row);
    });
    document.body.appendChild(wrap);
    // Letters pop in one after another, hold, then everything fades out together.
    cells.forEach(([dot, letterIndex]) => {
      const delay = letterIndex * 140 + Math.random() * 90;
      dot.animate(
        reduceMotion
          ? [{ opacity: 0 }, { opacity: 1 }]
          : [{ opacity: 0, transform: "scale(0) rotate(-40deg)" }, { opacity: 1, transform: "scale(1.3) rotate(10deg)", offset: 0.6 }, { opacity: 1, transform: "scale(1) rotate(0deg)" }],
        { duration: 380, delay, easing: "ease-out", fill: "both" },
      );
    });
    wrap.animate([{ opacity: 1 }, { opacity: 1, offset: 0.85 }, { opacity: 0 }], { duration: 4200, fill: "forwards" })
      .finished.then(() => wrap.remove(), () => wrap.remove());
  };

  // Turns the mouse cursor into a big hand for 20 seconds (no effect on touch screens).
  let handCursorTimer = null;
  let handCursorStyle = null;
  const handCursor = () => {
    try {
      if (!handCursorStyle) {
        const size = 96;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        ctx.font = `${size * 0.82}px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("✋", size / 2, size / 2 + 4);
        handCursorStyle = el("style");
        handCursorStyle.textContent = `html.egg-hand-cursor, html.egg-hand-cursor * { cursor: url(${canvas.toDataURL("image/png")}) 48 10, pointer !important; }`;
        document.head.appendChild(handCursorStyle);
      }
      document.documentElement.classList.add("egg-hand-cursor");
      clearTimeout(handCursorTimer);
      handCursorTimer = setTimeout(() => document.documentElement.classList.remove("egg-hand-cursor"), 20000);
    } catch {}
  };

  const handBurst = () => {
    if (activeOverlay?.allowTyping) activeOverlay.close(); // a photo pop-up would cover THE HAND
    toast("\u{1F64C} 202 \u{1F64C}");
    spellTheHand();
    handCursor();
    const count = window.innerWidth < 700 ? 14 : 26;
    for (let i = 0; i < count; i += 1) {
      const hand = el("div", "egg-hand", HANDS[Math.floor(Math.random() * HANDS.length)]);
      hand.setAttribute("aria-hidden", "true");
      hand.style.left = `${2 + Math.random() * 90}vw`;
      // Keep the scattered hands in the top and bottom bands so they don't cover THE HAND.
      hand.style.top = `${Math.random() < 0.5 ? 2 + Math.random() * 16 : 76 + Math.random() * 16}vh`;
      hand.style.fontSize = `${30 + Math.random() * 36}px`;
      document.body.appendChild(hand);
      const tilt = (Math.random() - 0.5) * 40;
      const frames = reduceMotion
        ? [{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }]
        : [
          { opacity: 0, transform: `scale(.2) rotate(${tilt - 30}deg)` },
          { opacity: 1, transform: `scale(1.2) rotate(${tilt + 10}deg)`, offset: 0.12 },
          { opacity: 1, transform: `scale(1) rotate(${tilt}deg)`, offset: 0.22 },
          { opacity: 1, transform: `translateY(-14px) scale(1) rotate(${tilt}deg)`, offset: 0.82 },
          { opacity: 0, transform: `translateY(-50px) scale(.9) rotate(${tilt}deg)` },
        ];
      hand.animate(frames, { duration: 3200, delay: Math.random() * 700, easing: "ease-out", fill: "both" })
        .finished.then(() => hand.remove(), () => hand.remove());
    }
  };

  // Google mode colors the name in the intro letter by letter.
  const GOOGLE_COLORS = ["#4285f4", "#ea4335", "#fbbc05", "#4285f4", "#34a853", "#ea4335"];
  let heroName = null;
  const colorHeroName = (on) => {
    const h1 = document.querySelector(".hero h1");
    if (!h1) return;
    if (on) {
      if (heroName === null) heroName = h1.textContent;
      h1.textContent = "";
      let i = 0;
      for (const ch of heroName) {
        if (ch === " ") { h1.append(" "); continue; }
        const letter = el("span", null, ch);
        letter.style.color = GOOGLE_COLORS[i % GOOGLE_COLORS.length];
        i += 1;
        h1.appendChild(letter);
      }
    } else if (heroName !== null) {
      h1.textContent = heroName;
    }
  };

  const THEMES = {
    bucks: { on: "Fear the Deer. Bucks mode on.", off: "Bucks mode off." },
    sedona: { on: "Sedona sunset mode, Jack's favorite getaway.", off: "Back from Sedona." },
    india: { on: "Punta Potheads mode activated.", off: "Punta Potheads mode off." },
    google: { on: "Google mode on.", off: "Google mode off.", enter: () => colorHeroName(true), exit: () => colorHeroName(false) },
    military: { on: "Ozark mode. Fall in.", off: "At ease. Ozark mode off." },
    rainbow: { on: "\u{1F308} Love is love. Rainbow mode on.", off: "Rainbow mode off." },
  };

  // Full-screen sweep of the six pride flag stripes.
  const PRIDE = ["#e40303", "#ff8c00", "#ffed00", "#008026", "#004dff", "#750787"];
  const rainbowSweep = () => {
    if (reduceMotion) return;
    const sweep = el("div", "egg-stripes");
    sweep.setAttribute("aria-hidden", "true");
    sweep.style.gridTemplateRows = `repeat(${PRIDE.length}, 1fr)`;
    PRIDE.forEach((color) => { const band = el("i"); band.style.background = color; sweep.appendChild(band); });
    document.body.appendChild(sweep);
    sweep.animate(
      [
        { clipPath: "inset(0 100% 0 0)", opacity: 1 },
        { clipPath: "inset(0 0 0 0)", opacity: 1, offset: 0.3 },
        { clipPath: "inset(0 0 0 0)", opacity: 1, offset: 0.7 },
        { clipPath: "inset(0 0 0 0)", opacity: 0 },
      ],
      { duration: 2200, easing: "ease-in-out", fill: "forwards" },
    ).finished.then(() => sweep.remove(), () => sweep.remove());
  };

  // Freely licensed photos, shown straight from Wikimedia Commons with credit.
  const PHOTOS = {
    jae: {
      kicker: "Google mode",
      title: "Jae Crowder",
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Jae_Crowder.jpg/960px-Jae_Crowder.jpg",
      alt: "Jae Crowder smiling during warmups in a Dallas Basketball shirt",
      credit: "Photo: Scott Mecum, CC BY 2.0, via Wikimedia Commons",
      href: "https://commons.wikimedia.org/wiki/File:Jae_Crowder.jpg",
    },
    giJane: {
      kicker: "Ozark mode",
      title: "G.I. Jane",
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Jean_Porter_in_G.I._Jane_still.JPG/500px-Jean_Porter_in_G.I._Jane_still.JPG",
      alt: "Jean Porter in an Army uniform in a publicity still from the 1951 film G.I. Jane",
      credit: "Jean Porter in G.I. Jane (1951). Public domain, via Wikimedia Commons",
      href: "https://commons.wikimedia.org/wiki/File:Jean_Porter_in_G.I._Jane_still.JPG",
    },
  };
  const photoCard = (photo) => {
    const overlay = openOverlay(photo.title);
    overlay.allowTyping = true;
    const img = el("img", "egg-photo");
    img.alt = photo.alt;
    img.decoding = "async";
    img.addEventListener("error", () => img.replaceWith(el("p", "egg-muted", "The photo didn't load this time. Try again in a bit.")));
    img.src = photo.src;
    const credit = el("a", "egg-credit", photo.credit);
    credit.href = photo.href;
    credit.target = "_blank";
    credit.rel = "noopener";
    overlay.body.append(el("div", "egg-kicker", photo.kicker), el("h2", null, photo.title), img, credit);
  };

  // Full-screen saffron, white and green sweep with a spinning navy chakra.
  const indiaSweep = () => {
    if (reduceMotion) return;
    const sweep = el("div", "egg-india");
    sweep.setAttribute("aria-hidden", "true");
    sweep.append(el("i"), el("i"), el("i"));
    const spokes = Array.from({ length: 24 }, (_, i) => {
      const a = (i * 15 * Math.PI) / 180;
      return `<line x1="50" y1="50" x2="${(50 + 40 * Math.cos(a)).toFixed(2)}" y2="${(50 + 40 * Math.sin(a)).toFixed(2)}"/>`;
    }).join("");
    sweep.insertAdjacentHTML("beforeend", `<svg viewBox="0 0 100 100"><g fill="none" stroke="#000080" stroke-width="2.4"><circle cx="50" cy="50" r="42"/>${spokes}</g><circle cx="50" cy="50" r="6" fill="#000080"/></svg>`);
    document.body.appendChild(sweep);
    sweep.animate(
      [
        { clipPath: "inset(0 100% 0 0)", opacity: 1 },
        { clipPath: "inset(0 0 0 0)", opacity: 1, offset: 0.25 },
        { clipPath: "inset(0 0 0 0)", opacity: 1, offset: 0.75 },
        { clipPath: "inset(0 0 0 0)", opacity: 0 },
      ],
      { duration: 2400, easing: "ease-in-out", fill: "forwards" },
    ).finished.then(() => sweep.remove(), () => sweep.remove());
  };
  // Switches to a theme (or off, if it's already on). Returns true when the theme was turned on.
  const toggleTheme = (name) => {
    const cls = `theme-${name}`;
    const turningOn = !document.body.classList.contains(cls);
    Object.keys(THEMES).forEach((key) => {
      if (!document.body.classList.contains(`theme-${key}`)) return;
      document.body.classList.remove(`theme-${key}`);
      THEMES[key].exit?.();
    });
    if (turningOn) {
      document.body.classList.add(cls);
      THEMES[name].enter?.();
    }
    toast(turningOn ? THEMES[name].on : THEMES[name].off);
    return turningOn;
  };

  /* ------------------------------------------------------------------ Skill Stack (gravity mode) */
  // The page collapses, then a falling-block puzzle plays over it. Clearing lines unlocks resume wins,
  // and the pause and game-over screens drop hints about the other Easter eggs.
  const STACK_WINS = [
    "Shipped ensono-brand company-wide",
    "225 leads a week to 15 reps",
    "+40% daily sales call volume",
    "Ballion: 200 players in week one",
    "NBA model: R² = 96.76%",
    "TURBO beat an LLM agent, 10% to 6%",
    "Led the Claude Enterprise rollout for Finance",
    "Incoming JPMorgan Chase Product Summer Analyst",
    "Elected to the UConn IFC executive board",
    "Lead pro-AI speaker at AI at UConn",
  ];
  const STACK_HINTS = [
    "Type the name of Jack's favorite athlete anywhere on the page.",
    "Jack built a trivia game. Its name is a password.",
    "Green Bay fans bring cheese. Type the team.",
    "Fear the Deer.",
    "Jack's favorite getaway has red rocks. Type it.",
    "Scroll to the very bottom, then head back to the top.",
    "Developers: open the browser console.",
    "Ask the AI chat about Easter eggs. Then ask again.",
    "Six letters. Everyone searches with it.",
    "Three digits. Talk to the hand.",
  ];
  // Elements that fall when the site collapses and come back as pieces.
  const REBUILD_SELECTOR = [
    "header nav", "main h1", "main h2", "main .pill", "main .lede", "main .meta", "main .cta", "main .portrait",
    "main .card", "main .panel", "main .job", "main .gallery img", "main .chat", "main .suggest button",
    "main .contact", "main .spot-copy", "main .spot-head", "main .head", "main .label", "main .ask-intro",
    "main .about > div", "main .model-card", "main .press", "footer .wrap",
  ].join(", ");

  // Builds a scaled, non-interactive copy of a real element, keeping its section's styling context.
  const cloneForPiece = (node) => {
    const clone = node.cloneNode(true);
    [clone, ...clone.querySelectorAll("[id]")].forEach((n) => n.removeAttribute("id"));
    [clone, ...clone.querySelectorAll(".reveal")].forEach((n) => { n.classList.add("in"); n.style.transition = "none"; });
    clone.style.margin = "0";
    clone.style.transform = "none";
    clone.setAttribute("aria-hidden", "true");
    const ctx = el("div", "rebuild-ctx");
    const section = node.closest("section");
    if (section) ctx.className = `rebuild-ctx ${section.className}`;
    ctx.appendChild(clone);
    return ctx;
  };

  let rebuilding = false;
  const skillStack = () => {
    if (rebuilding) return;
    if (activeOverlay) activeOverlay.close();
    rebuilding = true;

    const narrow = window.innerWidth < 700;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const padH = coarse ? 86 : 16;
    const hudH = 64;
    // Cells big enough that a row is fillable, with the board as wide as the screen allows (capped so rows stay clearable).
    const cell = narrow ? Math.floor(window.innerWidth / 10) : Math.max(40, Math.min(64, Math.floor(window.innerHeight / 16)));
    const COLS = narrow ? 10 : Math.min(20, Math.floor(window.innerWidth / cell));
    const ROWS = Math.max(8, Math.floor((window.innerHeight - hudH - padH) / cell));
    const boardLeft = Math.floor((window.innerWidth - COLS * cell) / 2);
    const boardTop = window.innerHeight - padH - ROWS * cell;

    // 1. Everything on screen falls.
    const all = [...document.querySelectorAll(REBUILD_SELECTOR)];
    const visible = all.filter((node) => {
      const r = node.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < window.innerHeight;
    });
    // Keep only the outermost blocks, so nothing falls twice (e.g. a heading inside a section header).
    const onScreen = visible.filter((node) => !visible.some((other) => other !== node && other.contains(node)));
    const rects = new Map(onScreen.map((node) => [node, node.getBoundingClientRect()]));
    document.documentElement.style.overflow = "hidden";
    const falls = onScreen.map((node) => {
      const r = rects.get(node);
      if (reduceMotion) return node.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: "forwards" });
      return node.animate(
        [{ transform: "none" }, { transform: `translate(${(Math.random() - 0.5) * 140}px, ${window.innerHeight - r.top + 220}px) rotate(${(Math.random() - 0.5) * 60}deg)` }],
        { duration: 650 + Math.random() * 450, delay: Math.random() * 220, easing: "cubic-bezier(.55,0,.85,.35)", fill: "forwards" },
      );
    });
    // Dark section backgrounds fade out too, so the screen is truly empty.
    document.querySelectorAll("main section.dark, main .contact").forEach((node) => {
      const r = node.getBoundingClientRect();
      if (r.bottom > 0 && r.top < window.innerHeight && !onScreen.includes(node)) {
        falls.push(node.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 700, delay: 300, fill: "forwards" }));
      }
    });

    // 2. The piece supply: every chunk of the whole site (not just what was on screen), in a shuffled bag that refills forever.
    const everything = [...document.querySelectorAll(REBUILD_SELECTOR)];
    const sources = everything
      .filter((node) => !everything.some((other) => other !== node && other.contains(node)))
      .filter((node) => node.matches("main *, footer *"))
      .map((node) => ({ node, rect: rects.get(node) || node.getBoundingClientRect() }))
      .filter(({ rect }) => rect.width >= 60 && rect.height >= 24);
    // Tetris-sized rectangles; each chunk gets the shape closest to its own proportions.
    const SHAPES = [[4, 1], [3, 1], [2, 1], [2, 2], [3, 2], [4, 2], [1, 2], [1, 3], [1, 4], [2, 3]];
    const shapeFor = (aspect) => {
      const ranked = SHAPES.map(([w, h]) => ({ w, h, d: Math.abs(Math.log(w / h) - Math.log(aspect)) })).sort((a, b) => a.d - b.d);
      return ranked[Math.random() < 0.7 ? 0 : 1];
    };
    let bag = [];
    const nextSpec = () => {
      if (!bag.length) bag = sources.slice().sort(() => Math.random() - 0.5);
      const { node, rect } = bag.pop();
      const aspect = Math.max(0.2, Math.min(5, rect.width / Math.max(1, rect.height)));
      const { w, h } = shapeFor(aspect);
      return { node, rect, w, h, dark: !!node.closest(".dark, .chat, .contact") };
    };

    // 3. The play layer: full screen, transparent, with a faint grid where the site used to be.
    const layer = el("div", "rebuild-layer");
    const gridBox = el("div", "rebuild-grid");
    Object.assign(gridBox.style, { left: `${boardLeft}px`, top: `${boardTop}px`, width: `${COLS * cell}px`, height: `${ROWS * cell}px` });
    gridBox.style.setProperty("--cell", `${cell}px`);
    layer.appendChild(gridBox);
    const ghost = el("div", "rebuild-ghost");
    layer.appendChild(ghost);
    document.body.appendChild(layer);

    const hud = el("div", "rebuild-hud");
    hud.setAttribute("role", "status");
    const count = el("b");
    const note = el("span", "rebuild-note", coarse ? "Drag to move, tap to rotate, swipe down to drop." : "The site fell over. Fill rows to clear them.");
    const keys = el("span", "keys", "A D or ← → move · W or ↑ rotate · S soft drop · space or click hard drop · P pause");
    const skip = el("button", "rebuild-skip", "Quit");
    skip.type = "button";
    hud.append(count, note, keys, skip);
    document.body.appendChild(hud);

    let pad = null;
    if (coarse) {
      pad = el("div", "rebuild-pad");
      [["◀", "left"], ["⟳", "rotate"], ["▶", "right"], ["⤓", "drop"]].forEach(([label, action]) => {
        const btn = el("button", null, label);
        btn.type = "button";
        btn.setAttribute("aria-label", action);
        btn.addEventListener("pointerdown", (event) => { event.preventDefault(); act(action); });
        pad.appendChild(btn);
      });
      document.body.appendChild(pad);
    }

    const grid = Array.from({ length: ROWS }, () => Array(COLS).fill(false));
    const placed = [];
    let current = null;
    let raf = null;
    let lastDrop = 0;
    let ended = false;
    let paused = false;
    let pieces = 0;
    let lines = 0;
    let score = 0;
    let forced = null; // debug only: forces the next piece's shape
    let best = 0;
    try { best = Number(localStorage.getItem("jp-stack-best")) || 0; } catch { best = 0; }
    // Speeds up every 4 lines cleared and every 20 pieces dropped, so it gets faster even if you never clear a row.
    const level = () => 1 + Math.floor(lines / 4) + Math.floor(pieces / 20);
    const interval = () => Math.max(70, Math.round(650 * Math.pow(0.82, level() - 1)));

    const fits = (x, y, w, h) => {
      if (x < 0 || x + w > COLS || y + h > ROWS) return false;
      for (let yy = Math.max(0, y); yy < y + h; yy += 1) {
        for (let xx = x; xx < x + w; xx += 1) if (grid[yy][xx]) return false;
      }
      return true;
    };
    const layout = (piece) => {
      const W = piece.w * cell - 4;
      const H = piece.h * cell - 4;
      Object.assign(piece.box.style, { left: `${boardLeft + piece.x * cell + 2}px`, top: `${boardTop + piece.y * cell + 2}px`, width: `${W}px`, height: `${H}px` });
      const rw = piece.rect.width;
      const rh = piece.rect.height;
      const turned = piece.rot % 180 !== 0;
      const s = turned ? Math.min(W / rh, H / rw) : Math.min(W / rw, H / rh);
      piece.inner.style.width = `${rw}px`;
      piece.inner.style.transform = `translate(${W / 2}px, ${H / 2}px) rotate(${piece.rot}deg) scale(${s}) translate(${-rw / 2}px, ${-rh / 2}px)`;
    };
    const showGhost = () => {
      if (!current) { ghost.style.display = "none"; return; }
      let gy = current.y;
      while (fits(current.x, gy + 1, current.w, current.h)) gy += 1;
      Object.assign(ghost.style, { display: "block", left: `${boardLeft + current.x * cell + 2}px`, top: `${boardTop + gy * cell + 2}px`, width: `${current.w * cell - 4}px`, height: `${current.h * cell - 4}px` });
    };
    const updateHud = () => { count.textContent = `Level ${level()} · Lines ${lines} · ${score.toLocaleString()} pts`; };

    const spawn = () => {
      const spec = nextSpec();
      if (forced) { spec.w = forced.w; spec.h = forced.h; }
      const box = el("div", `rebuild-piece active${spec.dark ? " dark" : ""}`);
      const inner = el("div", "rebuild-inner");
      inner.appendChild(cloneForPiece(spec.node));
      box.appendChild(inner);
      layer.appendChild(box);
      current = { ...spec, box, inner, rot: 0, x: Math.floor((COLS - spec.w) / 2), y: -spec.h };
      layout(current);
      updateHud();
      showGhost();
      lastDrop = performance.now();
    };

    const fillGrid = () => {
      grid.forEach((row) => row.fill(false));
      placed.forEach((p) => {
        for (let yy = p.y; yy < p.y + p.h; yy += 1) for (let xx = p.x; xx < p.x + p.w; xx += 1) grid[yy][xx] = true;
      });
    };

    // Full rows vanish. Every piece crossing a cleared row loses that row (it gets shorter), and everything above drops down.
    const clearLines = () => {
      const full = [];
      for (let r = 0; r < ROWS; r += 1) if (grid[r].every(Boolean)) full.push(r);
      if (!full.length) return 0;
      full.forEach((r) => {
        placed.forEach((p) => {
          if (p.y + p.h - 1 < r) p.y += 1;
          else if (p.y <= r) { p.y += 1; p.h -= 1; }
        });
        const flash = el("div", "rebuild-flash");
        Object.assign(flash.style, { left: `${boardLeft}px`, top: `${boardTop + r * cell}px`, width: `${COLS * cell}px`, height: `${cell}px` });
        layer.appendChild(flash);
        flash.animate([{ opacity: 0.9 }, { opacity: 0 }], { duration: reduceMotion ? 1 : 420, fill: "forwards" });
        setTimeout(() => flash.remove(), 450);
      });
      for (let i = placed.length - 1; i >= 0; i -= 1) {
        const p = placed[i];
        if (p.h > 0) continue;
        placed.splice(i, 1);
        p.box.animate([{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.2)" }], { duration: reduceMotion ? 1 : 220, fill: "forwards" });
        setTimeout(() => p.box.remove(), 240);
      }
      placed.forEach(layout);
      fillGrid();
      return full.length;
    };

    const lock = () => {
      if (current.y < 0) { finish("gameover"); return; }
      for (let yy = current.y; yy < current.y + current.h; yy += 1) {
        for (let xx = current.x; xx < current.x + current.w; xx += 1) grid[yy][xx] = true;
      }
      current.box.classList.remove("active");
      placed.push(current);
      current = null;
      const before = level();
      pieces += 1;
      const cleared = clearLines();
      if (cleared) {
        lines += cleared;
        score += [0, 100, 300, 500, 800][Math.min(4, cleared)] * before;
        note.textContent = cleared > 1 ? `${cleared} rows! ✓ ${STACK_WINS[(lines - 1) % STACK_WINS.length]}` : `✓ ${STACK_WINS[(lines - 1) % STACK_WINS.length]}`;
        if (cleared > 1) sounds.great(); else sounds.good();
      } else {
        sounds.clank();
      }
      if (level() > before) {
        note.textContent = `Level ${level()}. Faster.`;
        hud.animate([{ transform: "translateX(-50%) scale(1.08)" }, { transform: "translateX(-50%) scale(1)" }], { duration: 300 });
      }
      updateHud();
      spawn();
    };

    const togglePause = () => {
      paused = !paused;
      note.textContent = paused ? "Paused. Press P to keep going." : "Back at it.";
      lastDrop = performance.now();
    };

    const act = (action) => {
      if (ended || paused || !current) return;
      const c = current;
      if (action === "left" && fits(c.x - 1, c.y, c.w, c.h)) c.x -= 1;
      if (action === "right" && fits(c.x + 1, c.y, c.w, c.h)) c.x += 1;
      if (action === "rotate") {
        const kick = [0, -1, 1, -2, 2, -3, 3].find((dx) => fits(c.x + dx, c.y, c.h, c.w));
        if (kick !== undefined) { [c.w, c.h] = [c.h, c.w]; c.x += kick; c.rot = (c.rot + 90) % 360; }
      }
      if (action === "down") {
        if (fits(c.x, c.y + 1, c.w, c.h)) { c.y += 1; score += 1; updateHud(); } else { lock(); return; }
        lastDrop = performance.now();
      }
      if (action === "drop") {
        while (fits(c.x, c.y + 1, c.w, c.h)) { c.y += 1; score += 2; }
        layout(c);
        lock();
        return;
      }
      layout(c);
      showGhost();
    };

    const onKey = (event) => {
      if (event.key === "Escape") { event.preventDefault(); finish("quit"); return; }
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const map = {
        ArrowLeft: "left", ArrowRight: "right", ArrowUp: "rotate", ArrowDown: "down", " ": "drop", Spacebar: "drop",
        a: "left", d: "right", w: "rotate", s: "down", p: "pause",
      };
      const action = map[event.key.length === 1 ? event.key.toLowerCase() : event.key];
      if (!action) return;
      event.preventDefault();
      event.stopPropagation();
      if (event.repeat && (action === "drop" || action === "pause")) return;
      if (action === "pause") togglePause(); else act(action);
    };
    document.addEventListener("keydown", onKey, true);
    skip.addEventListener("click", () => finish("quit"));

    // Mouse: the piece follows the cursor, click drops it, right-click or the scroll wheel rotates it.
    // Touch: drag to move, tap to rotate, swipe down to drop.
    const moveToward = (targetX) => {
      if (!current || paused) return;
      let moved = false;
      while (current.x < targetX && fits(current.x + 1, current.y, current.w, current.h)) { current.x += 1; moved = true; }
      while (current.x > targetX && fits(current.x - 1, current.y, current.w, current.h)) { current.x -= 1; moved = true; }
      if (moved) { layout(current); showGhost(); }
    };
    const columnAt = (clientX) => Math.floor((clientX - boardLeft) / cell) - Math.floor(current.w / 2);
    let touch = null;
    let lastWheel = 0;
    layer.addEventListener("pointermove", (event) => {
      if (ended || !current) return;
      if (event.pointerType === "mouse" || touch) moveToward(columnAt(event.clientX));
    });
    layer.addEventListener("pointerdown", (event) => {
      if (ended) return;
      event.preventDefault();
      if (event.pointerType === "mouse") {
        if (event.button === 0) act("drop");
        if (event.button === 2) act("rotate");
        return;
      }
      touch = { x: event.clientX, y: event.clientY, t: performance.now() };
      if (current) moveToward(columnAt(event.clientX));
    });
    layer.addEventListener("pointerup", (event) => {
      if (!touch) return;
      const dx = event.clientX - touch.x;
      const dy = event.clientY - touch.y;
      const quick = performance.now() - touch.t < 300;
      touch = null;
      if (dy > 60 && Math.abs(dy) > Math.abs(dx)) act("drop");
      else if (Math.hypot(dx, dy) < 12 && quick) act("rotate");
    });
    layer.addEventListener("pointercancel", () => { touch = null; });
    layer.addEventListener("contextmenu", (event) => event.preventDefault());
    layer.addEventListener("wheel", (event) => {
      event.preventDefault();
      const now = performance.now();
      if (now - lastWheel > 220) { lastWheel = now; act("rotate"); }
    }, { passive: false });

    const frame = (now) => {
      if (ended) return;
      if (!paused && current && now - lastDrop > interval()) {
        lastDrop = now;
        if (fits(current.x, current.y + 1, current.w, current.h)) { current.y += 1; layout(current); } else lock();
      }
      raf = requestAnimationFrame(frame);
    };

    // 4. Game over (or quit): everything you stacked tumbles off screen, and the real site reassembles itself.
    const finish = (reason) => {
      if (ended) return;
      ended = true;
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey, true);
      ghost.style.display = "none";
      const newBest = score > best;
      if (newBest) { best = score; try { localStorage.setItem("jp-stack-best", String(best)); } catch { /* private mode */ } }
      const summary = `${lines} line${lines === 1 ? "" : "s"}, ${score.toLocaleString()} pts${newBest && score ? " (new best)" : best ? ` (best ${best.toLocaleString()})` : ""}`;
      const lead = reason === "gameover" ? `Game over: ${summary}.` : `${summary}.`;
      count.textContent = reason === "gameover" ? "Game over" : "Rebuilding";
      note.textContent = lead;
      if (reason === "gameover") sounds.buzzer();
      const beat = reason === "gameover" && !reduceMotion ? 900 : 0;
      setTimeout(() => {
        const pile = current ? placed.concat(current) : placed;
        pile.forEach((piece) => {
          piece.box.animate(
            [{ transform: "none", opacity: 1 }, { transform: `translate(${(Math.random() - 0.5) * 160}px, ${window.innerHeight}px) rotate(${(Math.random() - 0.5) * 50}deg)`, opacity: 0.3 }],
            { duration: reduceMotion ? 1 : 700 + Math.random() * 300, delay: reduceMotion ? 0 : Math.random() * 250, easing: "cubic-bezier(.55,0,.85,.35)", fill: "forwards" },
          );
        });
      }, beat);
      setTimeout(() => {
        falls.forEach((anim) => {
          try { anim.playbackRate = 2; anim.reverse(); anim.finished.then(() => anim.cancel(), () => anim.cancel()); } catch { anim.cancel(); }
        });
      }, beat + (reduceMotion ? 0 : 600));
      setTimeout(() => {
        layer.remove();
        hud.remove();
        pad?.remove();
        document.documentElement.style.overflow = "";
        rebuilding = false;
        if (activeOverlay === controller) activeOverlay = null;
        toast(`${lead} Secret hint: ${STACK_HINTS[Math.floor(Math.random() * STACK_HINTS.length)]}`, 7000);
      }, beat + (reduceMotion ? 50 : 1500));
    };

    // Registers with the overlay system so page typing and other games pause while this runs.
    const controller = { closed: false, allowTyping: false, close: () => finish("quit") };
    activeOverlay = controller;

    setTimeout(() => { if (!ended) { spawn(); raf = requestAnimationFrame(frame); } }, reduceMotion ? 50 : 900);
    if (/[?&]stackdebug\b/.test(window.location.search)) {
      window.__jpStack = {
        act, finish, grid, COLS, ROWS, placed: () => placed.length,
        state: () => ({ pieces, lines, score, level: level(), interval: interval(), paused, ended }),
        force: (w, h) => { forced = w ? { w, h } : null; },
        current: () => current && { x: current.x, y: current.y, w: current.w, h: current.h },
      };
    }
  };

  /* ------------------------------------------------------------------ triggers */
  const militaryMode = () => { if (toggleTheme("military")) photoCard(PHOTOS.giJane); };
  const puntaMode = () => { if (toggleTheme("india")) indiaSweep(); };
  const rainbowMode = () => {
    if (!toggleTheme("rainbow")) return;
    rainbowSweep();
    setTimeout(() => emojiRain(["❤️", "\u{1F9E1}", "\u{1F49B}", "\u{1F49A}", "\u{1F499}", "\u{1F49C}", "\u{1F3F3}️‍\u{1F308}", "\u{1F308}"], null), reduceMotion ? 0 : 900);
  };
  // Private trigger phrases are stored as fingerprints, so the phrase itself never appears in this file.
  const fingerprint = (text) => {
    let h = 0x811c9dc5;
    for (const c of text) { h ^= c.charCodeAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
    return h.toString(16);
  };
  const HIDDEN = [{ length: 10, hash: "48eeab5", action: rainbowMode }];
  const hiddenMatch = (text) => HIDDEN.find((h) => text.length >= h.length && fingerprint(text.slice(-h.length)) === h.hash);
  const ACTIONS = {
    ballion: rarityRun,
    giannis: freeThrows,
    packers: cheeseRain,
    bucks: () => toggleTheme("bucks"),
    sedona: () => toggleTheme("sedona"),
    google: () => { if (toggleTheme("google")) photoCard(PHOTOS.jae); },
    ozark: militaryMode,
    orzark: militaryMode,
    202: handBurst,
    puntapotheads: puntaMode,
    puntapothead: puntaMode,
    rainbow: rainbowMode,
    pride: rainbowMode,
    stack: skillStack,
    gravity: skillStack,
  };
  const WORDS = Object.keys(ACTIONS);

  let typed = "";
  let lastKeyAt = 0;
  document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.target;
    if (target && (target.isContentEditable || /^(input|textarea|select)$/i.test(target.tagName))) return;
    if (activeOverlay && !activeOverlay.allowTyping) return; // games use the keyboard for answers
    if (!/^[a-z0-9]$/i.test(event.key)) return;
    const now = performance.now();
    if (now - lastKeyAt > 3000) typed = ""; // a word has to be typed in one go
    lastKeyAt = now;
    typed = (typed + event.key.toLowerCase()).slice(-16);
    const word = WORDS.find((w) => typed.endsWith(w));
    if (word) { typed = ""; ACTIONS[word](); return; }
    const hidden = hiddenMatch(typed);
    if (hidden) { typed = ""; hidden.action(); }
  });

  // Triple-tap helper. A single click on a link still opens it, just a beat later.
  const onTripleTap = (selector, action, { isLink = false } = {}) => {
    const target = document.querySelector(selector);
    if (!target) return;
    let count = 0;
    let timer = null;
    target.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
      if (isLink) event.preventDefault();
      count += 1;
      clearTimeout(timer);
      if (count >= 3) { count = 0; action(); return; }
      timer = setTimeout(() => {
        if (isLink && count > 0) {
          // noopener makes window.open return null, so open without it and cut the opener link manually.
          const win = window.open(target.href, "_blank");
          if (win) { try { win.opener = null; } catch {} } else { window.location.href = target.href; }
        }
        count = 0;
      }, 420);
    });
  };
  onTripleTap(".shot", rarityRun, { isLink: true });
  onTripleTap(".portrait", freeThrows);

  // A tiny, easy-to-miss block icon next to the Projects label starts Skill Stack.
  const projectsLabel = document.querySelector("#projects .label");
  if (projectsLabel) {
    const glyph = el("button", "stack-glyph");
    glyph.type = "button";
    glyph.title = "Don't press this.";
    glyph.setAttribute("aria-label", "Don't press this. (Starts a hidden game.)");
    glyph.innerHTML = '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><rect x="0" y="7" width="6" height="6" rx="1.2" fill="currentColor"/><rect x="7" y="7" width="6" height="6" rx="1.2" fill="currentColor"/><rect x="7" y="0" width="6" height="6" rx="1.2" fill="currentColor"/></svg><span class="stack-dare" aria-hidden="true">&larr; hit me. I dare you.</span>';
    glyph.addEventListener("click", () => skillStack());
    projectsLabel.appendChild(glyph);
  }

  document.querySelectorAll('a[href="#top"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      if (reduceMotion || window.scrollY < 40) return;
      event.preventDefault();
      skydiveToTop();
    });
  });

  /* ------------------------------------------------------------------ 5. console note */
  try {
    console.log(
      "%cYou're poking around under the hood.%c\nThat's my kind of person. Try typing \"ballion\" or \"giannis\" anywhere on the page.\nThere are a few more secrets in there too.\n\n- Jack (jack.c.parkins@gmail.com)",
      "font:600 16px 'Libre Franklin',system-ui,sans-serif;color:#1f4fd8",
      "font:13px 'Libre Franklin',system-ui,sans-serif;line-height:1.6",
    );
  } catch {}

  // Lets the Ask My AI chat launch an egg when a visitor sends a secret word.
  window.JPEggs = {
    trigger(text) {
      const word = normalize(text).replace(/ /g, "");
      const hidden = HIDDEN.find((h) => word.length === h.length && fingerprint(word) === h.hash);
      if (!hidden && !Object.prototype.hasOwnProperty.call(ACTIONS, word)) return false;
      // Take the cursor out of the chat box so the next secret word typed on the page works too.
      const focused = document.activeElement;
      if (focused && /^(input|textarea)$/i.test(focused.tagName)) focused.blur();
      if (hidden) hidden.action(); else ACTIONS[word]();
      return true;
    },
  };
})();
