export const OVS_CSS = `
.ovs-root{--ovs-ink:#10150d;--ovs-ink2:#4b5546;--ovs-paper:#f4f6f0;--ovs-card:#ffffff;--ovs-card2:#f9faf7;--ovs-mist:#e6eff5;--ovs-line:rgba(16,21,13,.12);--ovs-bark:#3b3424;--ovs-leaf2:#6f9a2a;--ovs-forest:#0e1a10;--ovs-hero-ink:#0f130c;--ovs-sans:"Inter Display","Inter","SF Pro Display",-apple-system,BlinkMacSystemFont,"Segoe UI","Helvetica Neue",Arial,sans-serif;--ovs-serif:"Bodoni Moda","Didot","Bodoni 72","Playfair Display","Libre Caslon Display","Times New Roman","Liberation Serif",serif;position:relative;z-index:20;min-height:var(--ovs-h);background:var(--ovs-paper);color:var(--ovs-ink);font-family:var(--ovs-sans);font-size:16px;line-height:1.5;-webkit-font-smoothing:antialiased;overflow-x:clip;isolation:isolate;text-align:start}
.ovs-root[data-scheme="dark"]{--ovs-ink:#edf1e6;--ovs-ink2:#a5b09d;--ovs-paper:#0b110e;--ovs-card:#121a16;--ovs-card2:#18231d;--ovs-mist:#131d2c;--ovs-line:rgba(237,241,230,.14);--ovs-bark:#8a7a5c;--ovs-leaf2:#5f8a3a;--ovs-forest:#060c08;--ovs-hero-ink:#f3f4ec}
.ovs-root[data-season="autumn"]{--ovs-leaf2:#c9702a;--ovs-bark:#4a3020}
.ovs-root[data-season="blossom"]{--ovs-leaf2:#d98aa9;--ovs-bark:#4a3036}
@layer base{.ovs-root *,.ovs-root *::before,.ovs-root *::after{box-sizing:border-box}.ovs-root :where(h1,h2,h3,p,ul,ol,dl,dd,figure,blockquote){margin:0;padding:0}.ovs-root :where(ul,ol){list-style:none}.ovs-root :where(button){font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}.ovs-root :where(a){color:inherit;text-decoration:none}}
.ovs-root :where(a,button,input):focus-visible{outline:2px solid var(--ovs-accent);outline-offset:3px;border-radius:6px}
.ovs-svg{display:block;max-width:none;flex:none}
.ovs-cv{display:block;max-width:none;width:100%;height:100%}
.ovs-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.ovs-skip{position:absolute;left:16px;top:-60px;z-index:100;background:var(--ovs-ink);color:var(--ovs-paper);padding:10px 16px;border-radius:999px;transition:top .2s}
.ovs-skip:focus{top:12px}
.ovs-scroll-track{position:fixed;top:0;left:0;right:0;height:4px;z-index:90;pointer-events:none;background:rgba(16,21,13,.12);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}
.ovs-root[data-scheme="dark"] .ovs-scroll-track{background:rgba(237,241,230,.14)}
.ovs-scroll-bar{width:100%;height:100%;background:linear-gradient(90deg,var(--ovs-accent) 0%,var(--ovs-leaf2) 55%,var(--ovs-soft) 100%);box-shadow:0 1px 8px color-mix(in oklab,var(--ovs-accent) 45%,transparent)}
.ovs-root[data-scheme="dark"] .ovs-scroll-bar{background:linear-gradient(90deg,var(--ovs-leaf2) 0%,var(--ovs-soft) 58%,#f1faa8 100%);box-shadow:0 0 12px color-mix(in oklab,var(--ovs-soft) 75%,transparent)}
.ovs-route-pulse{position:fixed;top:0;left:0;right:0;height:2.5px;z-index:95;pointer-events:none;background:linear-gradient(90deg,transparent 0%,var(--ovs-soft) 45%,var(--ovs-accent) 70%,transparent 100%);transform-origin:0 50%;animation:ovs-route-shimmer .42s cubic-bezier(.22,1,.36,1) both}
.ovs-root[dir="rtl"] .ovs-route-pulse{transform-origin:100% 50%}
@keyframes ovs-route-shimmer{0%{opacity:0;transform:scaleX(.12)}35%{opacity:1}100%{opacity:0;transform:scaleX(1)}}
.ovs-wrap{width:100%;max-width:1240px;margin:0 auto;padding:0 clamp(20px,4vw,48px)}

/* nav */
.ovs-nav{position:fixed;top:0;left:0;right:0;z-index:60;height:clamp(70px,7vw,84px);display:flex;align-items:center;padding:0 clamp(10px,2.4vw,28px);transition:transform .48s cubic-bezier(.22,1,.36,1),height .45s cubic-bezier(.22,1,.36,1);pointer-events:none;will-change:transform}
.ovs-root[data-solid] .ovs-nav{height:clamp(64px,6.4vw,74px)}
.ovs-root[data-navhide]:not([data-menu]) .ovs-nav:not(:focus-within){transform:translateY(-115%)}
.ovs-nav-in{pointer-events:auto;width:100%;max-width:1240px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:clamp(8px,1.4vw,20px);height:60px;padding:0 10px 0 18px;border-radius:999px;border:1px solid rgba(255,255,255,.5);background:rgba(255,255,255,.32);backdrop-filter:blur(16px) saturate(1.3);-webkit-backdrop-filter:blur(16px) saturate(1.3);transition:max-width .5s cubic-bezier(.22,1,.36,1),height .45s cubic-bezier(.22,1,.36,1),padding .45s cubic-bezier(.22,1,.36,1),background .42s ease,border-color .42s ease,box-shadow .42s ease,color .35s ease;color:var(--ovs-hero-ink)}
.ovs-root[data-scheme="dark"] .ovs-nav-in{background:rgba(8,14,30,.38);border-color:rgba(255,255,255,.12)}
.ovs-root[data-menu] .ovs-nav-in{background:color-mix(in oklab,var(--ovs-paper) 92%,transparent);border-color:var(--ovs-line);color:var(--ovs-ink);box-shadow:0 10px 28px -12px rgba(10,20,8,.18);text-shadow:none}
.ovs-root[data-photo]:not([data-solid]):not([data-menu]) .ovs-nav-in{background:transparent;border-color:transparent;backdrop-filter:none;-webkit-backdrop-filter:none;box-shadow:none;color:#f6f8f0;text-shadow:0 1px 14px rgba(0,0,0,.35)}
.ovs-root[data-photo][data-scrolled]:not([data-solid]):not([data-menu]) .ovs-nav-in{max-width:1180px;height:56px;padding:0 9px 0 16px;background:rgba(10,18,12,.52);border-color:rgba(255,255,255,.18);box-shadow:0 12px 36px -14px rgba(0,0,0,.45),0 1px 0 rgba(255,255,255,.12) inset;backdrop-filter:blur(18px) saturate(1.35);-webkit-backdrop-filter:blur(18px) saturate(1.35);text-shadow:none}
.ovs-root[data-photo][data-scrolled]:not([data-solid]):not([data-menu]) .ovs-links{background:transparent;backdrop-filter:none;-webkit-backdrop-filter:none;box-shadow:none}
.ovs-root[data-solid] .ovs-nav-in{max-width:1140px;height:54px;padding:0 8px 0 16px;background:color-mix(in oklab,var(--ovs-paper) 82%,transparent);border-color:color-mix(in oklab,var(--ovs-ink) 12%,transparent);box-shadow:0 14px 40px -16px rgba(10,20,8,.28),0 1px 0 rgba(255,255,255,.5) inset;backdrop-filter:blur(20px) saturate(1.45);-webkit-backdrop-filter:blur(20px) saturate(1.45);color:var(--ovs-ink);text-shadow:none}
.ovs-root[data-scheme="dark"][data-solid] .ovs-nav-in{background:color-mix(in oklab,var(--ovs-paper) 78%,transparent);border-color:rgba(237,241,230,.14);box-shadow:0 16px 42px -16px rgba(0,0,0,.65),0 1px 0 rgba(255,255,255,.08) inset}
.ovs-root[data-photo]:not([data-solid]):not([data-menu]) .ovs-brandmark{color:#f6f8f0}
.ovs-root[data-photo]:not([data-solid]):not([data-menu]) .ovs-nav-cta{background:#f6f8f0;color:#10150d;text-shadow:none}
.ovs-root[data-photo]:not([data-solid]):not([data-menu]) .ovs-links{background:rgba(14,22,10,.26);backdrop-filter:blur(14px) saturate(1.2);-webkit-backdrop-filter:blur(14px) saturate(1.2);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);transition:background .35s ease,box-shadow .35s ease}
.ovs-root[data-photo]:not([data-solid]):not([data-menu]) .ovs-links a{opacity:.92}
.ovs-root[data-photo]:not([data-solid]):not([data-menu]) .ovs-links .ovs-link-pill{background:rgba(255,255,255,.18)}
.ovs-brand{display:flex;align-items:center;gap:6px;flex-shrink:0;min-width:0;font-weight:600;font-size:18px;letter-spacing:-.02em}
.ovs-brandmark{width:clamp(28px,2.8vw,38px);height:clamp(28px,2.8vw,38px);object-fit:contain;display:block;flex-shrink:0;transition:width .4s cubic-bezier(.22,1,.36,1),height .4s cubic-bezier(.22,1,.36,1)}
.ovs-brand-word{width:auto;height:clamp(30px,3.6vw,46px);object-fit:contain;display:block;transition:height .4s cubic-bezier(.22,1,.36,1)}
.ovs-root[data-solid] .ovs-brandmark{width:clamp(26px,2.5vw,32px);height:clamp(26px,2.5vw,32px)}
.ovs-root[data-solid] .ovs-brand-word{height:clamp(28px,3.2vw,40px)}
.ovs-brand-word-light{display:none}
.ovs-root[data-scheme="dark"] .ovs-brand-word-dark,.ovs-root[data-photo]:not([data-solid]):not([data-menu]) .ovs-brand-word-dark{display:none}
.ovs-root[data-scheme="dark"] .ovs-brand-word-light,.ovs-root[data-photo]:not([data-solid]):not([data-menu]) .ovs-brand-word-light{display:block}
.ovs-root[data-scheme="dark"] .ovs-brandmark,.ovs-root[data-photo]:not([data-solid]):not([data-menu]) .ovs-brandmark{filter:brightness(1.08) drop-shadow(0 1px 6px rgba(0,0,0,.35))}
.ovs-links{display:flex;align-items:center;gap:2px;margin:0 auto;padding:4px;border-radius:999px;min-width:0}
.ovs-links a{position:relative;padding:7px clamp(9px,1.05vw,14px);border-radius:999px;font-size:clamp(13.5px,1.12vw,14.5px);font-weight:500;white-space:nowrap;opacity:.78;transition:opacity .25s ease,color .25s ease}
.ovs-links a:hover{opacity:1}
.ovs-links a[data-on]{opacity:1}
.ovs-link-pill{position:absolute;inset:0;border-radius:999px;background:color-mix(in oklab,currentColor 10%,transparent);z-index:0;pointer-events:none}
.ovs-link-label{position:relative;z-index:1}
.ovs-nav-end{display:flex;align-items:center;gap:clamp(4px,.65vw,8px);flex-shrink:0}
.ovs-nav-cta{flex-shrink:0}
.ovs-root[data-solid] .ovs-nav-cta{height:38px;padding:0 16px;font-size:14px}
.ovs-icon-btn{width:42px;height:42px;border-radius:999px;display:grid;place-items:center;flex-shrink:0;transition:background .3s,width .4s,height .4s}
.ovs-root[data-solid] .ovs-icon-btn{width:38px;height:38px}
.ovs-icon-btn:hover{background:color-mix(in oklab,currentColor 10%,transparent)}
.ovs-icon-btn .ovs-svg{width:19px;height:19px}
.ovs-lang-btn{height:38px;padding:0 13px;border-radius:999px;display:inline-flex;align-items:center;gap:6px;flex-shrink:0;font-size:13px;font-weight:600;line-height:1;letter-spacing:0 !important;border:1px solid color-mix(in oklab,currentColor 20%,transparent);background:color-mix(in oklab,currentColor 6%,transparent);transition:background .25s ease,border-color .25s ease,height .4s cubic-bezier(.22,1,.36,1);white-space:nowrap}
.ovs-lang-btn:hover{background:color-mix(in oklab,currentColor 14%,transparent);border-color:color-mix(in oklab,currentColor 34%,transparent)}
.ovs-root[data-solid] .ovs-lang-btn{height:34px;padding:0 11px;font-size:12.5px}
.ovs-root[data-photo]:not([data-solid]):not([data-menu]) .ovs-lang-btn{border-color:rgba(255,255,255,.32);background:rgba(14,22,10,.26);color:#f6f8f0;text-shadow:none}
.ovs-root[data-photo]:not([data-solid]):not([data-menu]) .ovs-lang-btn:hover{background:rgba(255,255,255,.18);border-color:rgba(255,255,255,.5)}
.ovs-burger{display:none;flex-direction:column;justify-content:center;align-items:center;gap:5px}
.ovs-burger span{display:block;width:18px;height:1.6px;background:currentColor;border-radius:2px;transition:transform .4s}
.ovs-burger[aria-expanded="true"] span:first-child{transform:translateY(3.3px) rotate(45deg)}
.ovs-burger[aria-expanded="true"] span:last-child{transform:translateY(-3.3px) rotate(-45deg)}
.ovs-sheet{position:fixed;inset:0;z-index:55;background:var(--ovs-paper);padding:clamp(84px,12vh,110px) clamp(20px,5vw,28px) 40px;display:flex;flex-direction:column;gap:6px;overflow-y:auto;overscroll-behavior:contain;transition:opacity .26s cubic-bezier(.22,1,.36,1),transform .28s cubic-bezier(.22,1,.36,1),visibility .26s;opacity:1;transform:translateY(0);visibility:visible}
.ovs-sheet[hidden]{display:flex;opacity:0;transform:translateY(-10px);visibility:hidden;pointer-events:none}
.ovs-sheet a{font-size:clamp(26px,7.5vw,48px);font-weight:500;letter-spacing:-.04em;display:flex;align-items:baseline;gap:14px;transition:transform .24s cubic-bezier(.22,1,.36,1),opacity .2s ease}
.ovs-sheet[data-open] a{animation:ovs-in .48s cubic-bezier(.22,1,.36,1) both;animation-delay:calc(var(--i) * 40ms)}
.ovs-sheet a:active{transform:scale(.985);opacity:.75}
.ovs-sheet a span{font-size:13px;letter-spacing:0;color:var(--ovs-ink2)}
.ovs-sheet .ovs-btn{font-size:16px;letter-spacing:0;margin-top:20px;align-self:flex-start}
@keyframes ovs-in{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}

/* buttons */
.ovs-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:44px;padding:0 20px;border-radius:999px;font-size:14.5px;font-weight:550;white-space:nowrap;transition:background .3s,color .3s,box-shadow .3s,border-color .3s}
.ovs-btn .ovs-arrow{width:15px;height:15px;transition:transform .45s cubic-bezier(.2,.8,.2,1)}
.ovs-btn:hover .ovs-arrow{transform:translateX(4px)}
.ovs-btn-dark{background:var(--ovs-ink);color:var(--ovs-paper)}
.ovs-btn-dark:hover{box-shadow:0 12px 30px -12px color-mix(in oklab,var(--ovs-ink) 70%,transparent)}
.ovs-btn-line{border:1px solid var(--ovs-line);background:transparent}
.ovs-btn-line:hover{border-color:var(--ovs-ink)}
.ovs-btn-lime{background:var(--ovs-soft);color:#10150d}
.ovs-btn-lime:hover{box-shadow:0 12px 34px -10px var(--ovs-soft)}
.ovs-btn-glass{background:rgba(255,255,255,.42);border:1px solid rgba(255,255,255,.6);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#10150d}
.ovs-root[data-scheme="dark"] .ovs-btn-glass{background:rgba(10,16,30,.4);border-color:rgba(255,255,255,.18);color:#eef1e8}
.ovs-btn-xl{height:56px;padding:0 28px;font-size:16px}
.ovs-btn[disabled]{opacity:.6;cursor:progress}

/* hero */
.ovs-hero{position:relative;height:calc(var(--ovs-h) * 2.3)}
.ovs-root[data-still] .ovs-hero{height:auto}
.ovs-stage{position:sticky;top:0;height:var(--ovs-h);min-height:560px;overflow:hidden;display:grid;place-items:center;color:var(--ovs-hero-ink)}
.ovs-canopy{position:absolute;inset:0;overflow:hidden;background:linear-gradient(180deg,#7ea9d6,#bcd6ec 60%,#dce9f3)}
.ovs-root[data-scheme="dark"] .ovs-canopy{background:linear-gradient(180deg,#08102a,#1d2c5a 60%,#3e3466)}
.ovs-photo{background:#6f8a3a}
.ovs-root[data-scheme="dark"] .ovs-photo{background:#0b1226}
.ovs-photo .ovs-layer{inset:-3%}
.ovs-photo::after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(120% 95% at 50% 48%,rgba(8,18,4,0) 52%,rgba(8,18,4,.3) 100%),linear-gradient(180deg,rgba(8,18,4,.22),rgba(8,18,4,0) 16%,rgba(8,18,4,0) 80%,rgba(8,18,4,.3))}
.ovs-pcv{object-fit:cover}
.ovs-fore .ovs-zoom{opacity:0}
.ovs-sway-p{animation:ovs-breathe 16s ease-in-out infinite alternate}
@keyframes ovs-breathe{0%{transform:scale(1) rotate(-.25deg)}100%{transform:scale(1.035) rotate(.35deg)}}
.ovs-skybox{position:absolute;inset:-4%;will-change:transform}
.ovs-skycv{image-rendering:auto}
.ovs-layer{position:absolute;inset:-6%;will-change:transform,opacity}
.ovs-zoom{position:absolute;inset:0;will-change:transform}
.ovs-sway{position:absolute;inset:0;transform-origin:50% 50%;animation:ovs-sway 9s ease-in-out infinite alternate}
.ovs-sway-0{animation-duration:13s}
.ovs-sway-1{animation-duration:11s;animation-direction:alternate-reverse}
.ovs-sway-2{animation-duration:9s}
.ovs-sway-3{animation-duration:7.5s;animation-direction:alternate-reverse}
@keyframes ovs-sway{0%{transform:rotate(-.45deg) scale(1.005)}50%{transform:rotate(.15deg) translate(.3%,-.2%)}100%{transform:rotate(.5deg) scale(1.012)}}
.ovs-falls{position:absolute;inset:0;pointer-events:none;perspective:600px}
.ovs-fall{position:absolute;left:0;top:0;width:22px;height:22px;opacity:0;visibility:hidden}
.ovs-fall .ovs-svg{width:22px;height:22px;filter:drop-shadow(0 2px 3px rgba(0,0,0,.15))}
.ovs-copy{position:relative;z-index:2;text-align:center;padding:0 20px;display:flex;flex-direction:column;align-items:center;will-change:transform}
.ovs-root[data-photo] .ovs-copy::before{content:"";position:absolute;left:-14%;right:-14%;top:-24%;bottom:-26%;z-index:-1;border-radius:50%;background:radial-gradient(closest-side,rgba(220,233,246,.66),rgba(220,233,246,.34) 58%,rgba(220,233,246,0));filter:blur(14px);pointer-events:none}
.ovs-root[data-photo][data-scheme="dark"] .ovs-copy::before{background:radial-gradient(closest-side,rgba(18,22,52,.6),rgba(18,22,52,.3) 58%,rgba(18,22,52,0))}
.ovs-status{display:inline-flex;align-items:center;gap:10px;font-size:13px;font-weight:500;padding:7px 14px 7px 12px;border-radius:999px;background:rgba(255,255,255,.45);border:1px solid rgba(255,255,255,.6);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);margin-bottom:26px}
.ovs-root[data-scheme="dark"] .ovs-status{background:rgba(8,14,30,.4);border-color:rgba(255,255,255,.14)}
.ovs-status i{width:8px;height:8px;border-radius:50%;background:#4cbb3f;box-shadow:0 0 0 0 rgba(76,187,63,.6);animation:ovs-pulse 2.2s infinite}
@keyframes ovs-pulse{0%{box-shadow:0 0 0 0 rgba(76,187,63,.55)}70%{box-shadow:0 0 0 9px rgba(76,187,63,0)}100%{box-shadow:0 0 0 0 rgba(76,187,63,0)}}
.ovs-h1{font-size:clamp(38px,4.9vw,82px);line-height:1.06;letter-spacing:-.04em;font-weight:500;text-shadow:0 1px 24px rgba(255,255,255,.3)}
.ovs-root[data-scheme="dark"] .ovs-h1{text-shadow:0 2px 30px rgba(0,0,0,.35)}
.ovs-line{display:block;overflow:hidden;padding:.04em .08em .1em;margin:-.04em 0 -.1em}
.ovs-line>span{display:inline-block;transform-origin:0 100%}
.ovs-morph{display:inline-grid;align-items:baseline;justify-items:center;position:relative;vertical-align:bottom;font-family:var(--ovs-serif);font-weight:400;letter-spacing:.005em;transition:none;white-space:nowrap;perspective:400px}
.ovs-morph-word{grid-area:1/1;display:inline-block;white-space:nowrap;transform:scaleX(.84);transform-origin:50% 50%}
.ovs-morph-word[data-arabic]{transform:none;transform-origin:50% 50%}
.ovs-morph-sizer{grid-area:1/1;visibility:hidden;pointer-events:none;user-select:none;white-space:nowrap;height:0;overflow:hidden}
.ovs-ch{display:inline-block;transform-origin:50% 50% -.4em;backface-visibility:hidden}
.ovs-trusted{margin-top:clamp(24px,3vw,40px);font-size:clamp(12.5px,.95vw,14px);font-weight:500;letter-spacing:-.005em;opacity:.9}
.ovs-logos{margin-top:18px;display:flex;flex-direction:column;align-items:center;gap:16px}
.ovs-logo-row{display:flex;flex-wrap:wrap;justify-content:center;column-gap:clamp(22px,2.8vw,40px);row-gap:14px}
.ovs-logo-row>span{display:flex}
.ovs-logo{display:inline-flex;align-items:center;gap:8px;font-size:clamp(16px,1.5vw,22px);line-height:1;transition:opacity .4s,transform .5s cubic-bezier(.2,.8,.2,1);cursor:default}
.ovs-logo .ovs-svg{height:1.15em;width:auto}
.ovs-logo-heavy{font-weight:700;letter-spacing:-.04em}
.ovs-logo-sans{font-weight:500;letter-spacing:-.03em}
.ovs-logo-serif{font-family:var(--ovs-serif);font-weight:400;letter-spacing:-.01em}
.ovs-logos:hover .ovs-logo{opacity:.4}
.ovs-logos .ovs-logo:hover{opacity:1;transform:translateY(-3px)}
.ovs-cue{position:absolute;z-index:2;bottom:26px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:12px;font-size:11.5px;letter-spacing:.14em;text-transform:uppercase;font-weight:550;padding:10px 18px 10px 14px;border-radius:999px;background:rgba(255,255,255,.4);border:1px solid rgba(255,255,255,.55);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);white-space:nowrap}
.ovs-root[data-scheme="dark"] .ovs-cue{background:rgba(8,14,30,.4);border-color:rgba(255,255,255,.14)}
.ovs-root[data-photo] .ovs-cue{background:transparent;border-color:transparent;backdrop-filter:none;-webkit-backdrop-filter:none;color:#f6f8f0;text-shadow:0 1px 12px rgba(0,0,0,.45);font-size:11px;letter-spacing:.2em}
.ovs-cue-line{width:1px;height:18px;background:linear-gradient(currentColor,transparent);position:relative;overflow:hidden}
.ovs-cue-line::after{content:"";position:absolute;left:0;top:-40%;width:1px;height:40%;background:var(--ovs-paper);animation:ovs-drip 2.2s cubic-bezier(.6,0,.2,1) infinite}
@keyframes ovs-drip{to{top:110%}}
.ovs-veil{position:absolute;left:0;right:0;top:0;height:200%;z-index:3;pointer-events:none;transform:translateY(50%);background:radial-gradient(60% 18% at 22% 50%,var(--ovs-mist) 30%,transparent 70%),radial-gradient(50% 16% at 78% 52%,var(--ovs-mist) 30%,transparent 70%),linear-gradient(180deg,transparent 0%,color-mix(in oklab,var(--ovs-mist) 70%,transparent) 38%,var(--ovs-mist) 50%,var(--ovs-mist) 100%);display:flex;align-items:center;justify-content:center}
.ovs-above{margin-top:52%;font-family:var(--ovs-serif);font-size:clamp(28px,4vw,56px);letter-spacing:-.02em;color:var(--ovs-ink);opacity:0}
.ovs-root[data-still] .ovs-veil{display:none}

/* sections */
.ovs-sec{position:relative;padding:clamp(90px,12vw,170px) 0}
.ovs-kicker{display:flex;gap:14px;align-items:center;font-size:13px;font-weight:500;letter-spacing:.02em;color:var(--ovs-ink2);margin-bottom:22px}
.ovs-kicker-n{font-variant-numeric:tabular-nums;color:var(--ovs-accent);font-weight:600}
.ovs-root[data-scheme="dark"] .ovs-kicker-n{color:var(--ovs-soft)}
.ovs-kicker-light{color:rgba(237,241,230,.7)}
.ovs-kicker-light .ovs-kicker-n{color:var(--ovs-soft)}
.ovs-h2{font-size:clamp(34px,4.6vw,68px);line-height:1.02;letter-spacing:-.045em;font-weight:500;max-width:15em}
.ovs-h2-wide{max-width:18em}
.ovs-w{display:inline-block;overflow:hidden;vertical-align:top;padding:.06em .02em .12em;margin:-.06em -.02em -.12em}
.ovs-w>span{display:inline-block;transform-origin:0 100%}
.ovs-lede{font-size:clamp(16px,1.25vw,18.5px);color:var(--ovs-ink2);max-width:28em;line-height:1.55}
.ovs-head{display:flex;justify-content:space-between;align-items:flex-end;gap:40px;flex-wrap:wrap;margin-bottom:clamp(44px,6vw,80px)}
.ovs-head-side{display:flex;flex-direction:column;gap:22px;align-items:flex-start}

/* manifesto */
.ovs-manifesto{background:linear-gradient(180deg,var(--ovs-mist),var(--ovs-paper) 62%);padding-top:clamp(70px,9vw,130px)}
.ovs-man{font-size:clamp(28px,4.1vw,62px);line-height:1.14;letter-spacing:-.04em;font-weight:500;max-width:21em}
.ovs-pic{display:inline-flex;align-items:center;justify-content:center;vertical-align:middle;height:.92em;margin:0 .22em .1em 0;border-radius:999px;transform-origin:50% 50%}
.ovs-pic-team{gap:0;padding:0 .08em}
.ovs-pic-team i{width:.92em;height:.92em;border-radius:50%;display:grid;place-items:center;font-style:normal;letter-spacing:0;color:#10150d;border:.06em solid var(--ovs-paper);margin-left:-.18em}
.ovs-pic-team b{font-size:.27em;font-weight:650}
.ovs-pic-team i:nth-child(1){background:var(--ovs-soft);margin-left:0}
.ovs-pic-team i:nth-child(2){background:#a9c6e4}
.ovs-pic-team i:nth-child(3){background:#e8c58c}
.ovs-pic-chart{width:1.9em;background:var(--ovs-accent);color:var(--ovs-soft);padding:.16em .26em}
.ovs-pic-chart .ovs-svg{width:100%;height:100%}
.ovs-pic-leaf{width:.92em;background:var(--ovs-ink)}
.ovs-pic-leaf .ovs-svg{width:62%;height:62%;color:var(--ovs-soft)}
.ovs-stats{margin-top:clamp(70px,9vw,120px);display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:28px}
.ovs-stat{position:relative;padding-top:22px;display:flex;flex-direction:column;gap:6px;min-width:0}
.ovs-stat-rule{position:absolute;left:0;right:0;top:0;height:1px;background:var(--ovs-ink);opacity:.2;transform-origin:0 50%}
.ovs-stat dd{font-size:clamp(28px,3.1vw,48px);letter-spacing:-.04em;font-weight:500;line-height:1.1;font-variant-numeric:tabular-nums;white-space:nowrap}
.ovs-stat dt{font-size:14px;color:var(--ovs-ink2);max-width:15em}

/* services */
.ovs-svc-list{position:relative}
.ovs-svc-prev{position:absolute;left:0;top:0;z-index:4;width:240px;height:160px;pointer-events:none;border-radius:16px;box-shadow:0 30px 60px -20px rgba(10,20,8,.4);overflow:hidden;visibility:hidden;opacity:0}
.ovs-svc-art{position:absolute;inset:0;clip-path:inset(100% 0 0 0);transition:clip-path .6s cubic-bezier(.7,0,.2,1)}
.ovs-svc-art[data-on]{clip-path:inset(0 0 0 0)}
.ovs-svc-art .ovs-svg{width:240px;height:160px}
.ovs-svc-row{--ovs-rule:1;position:relative;border-top:1px solid transparent}
.ovs-svc-row::before{content:"";position:absolute;left:0;right:0;top:-1px;height:1px;background:var(--ovs-line);transform:scaleX(var(--ovs-rule));transform-origin:0 50%}
.ovs-svc-row:last-child{border-bottom:1px solid var(--ovs-line)}
.ovs-svc-row::after{content:"";position:absolute;inset:0;background:color-mix(in oklab,var(--ovs-soft) 26%,transparent);transform:scaleY(0);transform-origin:50% 100%;transition:transform .55s cubic-bezier(.7,0,.2,1);z-index:-1}
.ovs-svc-row:hover::after,.ovs-svc-row[data-open]::after{transform:scaleY(1)}
.ovs-svc-h button{width:100%;display:grid;grid-template-columns:70px 1fr auto 40px;align-items:center;gap:20px;padding:clamp(22px,2.6vw,34px) 10px;text-align:left}
.ovs-svc-n{font-size:14px;color:var(--ovs-ink2);font-variant-numeric:tabular-nums}
.ovs-svc-t{font-size:clamp(26px,3.4vw,50px);letter-spacing:-.045em;font-weight:500;line-height:1.05;transition:transform .6s cubic-bezier(.2,.8,.2,1)}
.ovs-svc-row:hover .ovs-svc-t,.ovs-svc-row[data-open] .ovs-svc-t{transform:translateX(14px)}
.ovs-svc-time{font-size:14px;color:var(--ovs-ink2)}
.ovs-plus{position:relative;width:40px;height:40px;border-radius:50%;border:1px solid var(--ovs-line);transition:transform .5s cubic-bezier(.2,.8,.2,1),background .3s,border-color .3s;justify-self:end}
.ovs-plus::before,.ovs-plus::after{content:"";position:absolute;left:50%;top:50%;width:13px;height:1.6px;background:currentColor;transform:translate(-50%,-50%)}
.ovs-plus::after{transform:translate(-50%,-50%) rotate(90deg)}
.ovs-root [aria-expanded="true"] .ovs-plus{transform:rotate(135deg);background:var(--ovs-ink);color:var(--ovs-paper);border-color:var(--ovs-ink)}
.ovs-fold{display:grid;grid-template-rows:0fr;transition:grid-template-rows .6s cubic-bezier(.2,.8,.2,1)}
.ovs-fold>div{overflow:hidden;min-height:0}
.ovs-root [data-open]>.ovs-fold{grid-template-rows:1fr}
.ovs-svc-body{display:grid;grid-template-columns:70px 1fr;gap:20px;padding:0 10px 34px}
.ovs-svc-body p{grid-column:2;font-size:clamp(16px,1.3vw,19px);color:var(--ovs-ink2);max-width:34em}
.ovs-svc-body ul{grid-column:2;display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}
.ovs-svc-body li{font-size:13.5px;padding:6px 13px;border-radius:999px;background:var(--ovs-card);border:1px solid var(--ovs-line)}

/* work */
.ovs-work{position:relative;background:var(--ovs-paper)}
.ovs-work-stage{padding:clamp(60px,8vw,110px) 0}
.ovs-work[data-h] .ovs-work-stage{position:sticky;top:0;height:var(--ovs-h);min-height:660px;overflow:hidden;display:flex;flex-direction:column;justify-content:center;padding:82px 0 24px}
.ovs-work-head{display:flex;justify-content:space-between;align-items:flex-end;gap:30px;margin-bottom:clamp(14px,2vw,22px)}
.ovs-work-head .ovs-h2{font-size:clamp(32px,3.9vw,58px)}
.ovs-work-filters{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 20px;margin-bottom:clamp(18px,2.4vw,28px)}
.ovs-work-filter-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:4px;border-radius:999px;background:var(--ovs-card2);border:1px solid var(--ovs-line)}
.ovs-filter-pill{position:relative;display:inline-flex;align-items:center;justify-content:center;min-height:36px;padding:0 14px;border-radius:999px;font-size:13px;font-weight:500;color:var(--ovs-ink2);white-space:nowrap;flex-shrink:0;transition:color .2s ease}
.ovs-filter-pill:hover{color:var(--ovs-ink)}
.ovs-filter-pill[data-active]{color:var(--ovs-paper)}
.ovs-filter-pill-bg{position:absolute;inset:0;border-radius:999px;background:var(--ovs-ink);z-index:0}
.ovs-work-filter-meta{font-size:13px;color:var(--ovs-ink2);white-space:nowrap}
.ovs-work-meter{display:none;flex-direction:column;align-items:flex-end;gap:12px;min-width:180px}
.ovs-work[data-h] .ovs-work-meter{display:flex}
.ovs-work-count{font-variant-numeric:tabular-nums;font-size:14px;font-weight:500}
.ovs-work-track{width:180px;height:2px;background:var(--ovs-line);border-radius:2px;overflow:hidden}
.ovs-work-track i{display:block;height:100%;background:var(--ovs-ink);transform:scaleX(0);transform-origin:0 50%}
.ovs-track{display:flex;flex-direction:column;gap:28px;padding:0 clamp(20px,4vw,48px)}
.ovs-work[data-h] .ovs-track{flex-direction:row;width:max-content;padding-left:max(clamp(20px,4vw,48px),calc((100vw - 1240px) / 2 + 48px));padding-right:clamp(20px,4vw,48px);will-change:transform}
.ovs-card{flex:none;display:flex;flex-direction:column;width:100%;border-radius:28px;overflow:hidden;background:var(--ovs-card);border:1px solid var(--ovs-line);transform-origin:50% 100%}
.ovs-work[data-h] .ovs-card{width:min(66vw,780px);height:min(calc(var(--ovs-h) - 250px),575px);min-height:430px}
.ovs-card-link{display:flex;flex-direction:column;flex:1;min-height:0}
.ovs-card-art{position:relative;flex:1 1 0%;min-height:200px;overflow:hidden;background:radial-gradient(120% 90% at 80% 10%,var(--t1),var(--t2));display:flex;align-items:center;justify-content:center;padding:20px}
.ovs-root[data-scheme="dark"] .ovs-card-art{background:radial-gradient(120% 90% at 80% 10%,color-mix(in oklab,var(--t2) 60%,#000),color-mix(in oklab,var(--t2) 22%,#000))}
.ovs-card-sun{position:absolute;right:-60px;top:-60px;width:220px;height:220px;border-radius:50%;background:radial-gradient(rgba(255,255,255,.75),transparent 70%);transition:transform 1.2s cubic-bezier(.2,.8,.2,1)}
.ovs-card:hover .ovs-card-sun{transform:translate(-40px,30px) scale(1.3)}
.ovs-card-meta{display:grid;grid-template-columns:1fr auto;gap:8px 26px;padding:18px 24px 20px;align-items:end}
.ovs-card-client{grid-column:1/-1;display:flex;align-items:center;gap:8px;font-weight:600;font-size:15px}
.ovs-card-client .ovs-svg{height:18px;width:auto}
.ovs-card-client span{font-weight:400;color:var(--ovs-ink2);margin-left:6px;font-size:14px}
.ovs-card-title{font-size:clamp(18px,1.55vw,22px);letter-spacing:-.03em;font-weight:500;line-height:1.2;max-width:22em}
.ovs-card-metric{text-align:right;display:flex;flex-direction:column;align-items:flex-end}
.ovs-card-metric b{font-size:clamp(28px,2.8vw,42px);letter-spacing:-.05em;font-weight:500;line-height:1;color:var(--ovs-accent)}
.ovs-root[data-scheme="dark"] .ovs-card-metric b{color:var(--ovs-soft)}
.ovs-card-metric span{font-size:12.5px;color:var(--ovs-ink2);max-width:15em}
.ovs-card-stack{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding-top:10px;border-top:1px solid var(--ovs-line);margin-top:2px}
.ovs-stack-badge{display:inline-flex;align-items:center;min-height:28px;padding:0 11px;border-radius:999px;font-size:12px;font-weight:500;white-space:nowrap;border:1px solid var(--ovs-line);background:var(--ovs-card2);color:var(--ovs-ink2);transition:background .2s ease,color .2s ease,border-color .2s ease,transform .15s ease}
.ovs-stack-badge:hover{color:var(--ovs-ink);border-color:color-mix(in oklab,var(--ovs-ink) 35%,transparent);transform:translateY(-1px)}
.ovs-stack-badge[data-active]{background:var(--ovs-accent);border-color:var(--ovs-accent);color:#f4f6f0}
.ovs-root[data-scheme="dark"] .ovs-stack-badge[data-active]{background:var(--ovs-soft);border-color:var(--ovs-soft);color:#10150d}
.ovs-card-shot{position:relative;z-index:1;width:min(100%,480px);max-height:100%;display:flex;flex-direction:column;border-radius:16px;background:var(--ovs-card);box-shadow:0 36px 72px -28px rgba(10,20,8,.48),0 0 0 1px rgba(0,0,0,.07);overflow:hidden;transition:transform .8s cubic-bezier(.2,.8,.2,1)}
.ovs-card:hover .ovs-card-shot{transform:translateY(-6px)}
.ovs-shot-bar{display:flex;align-items:center;justify-content:space-between;gap:10px;height:28px;flex-shrink:0;padding:0 12px;border-bottom:1px solid var(--ovs-line);background:var(--ovs-card)}
.ovs-shot-dots{display:flex;align-items:center;gap:5px}
.ovs-shot-dots i{width:7px;height:7px;border-radius:50%;background:var(--ovs-line)}
.ovs-shot-bar span{font-size:11px;color:var(--ovs-ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ovs-shot-time{font-style:normal;font-size:10.5px;font-weight:600;padding:2px 8px;border-radius:999px;background:color-mix(in oklab,var(--ovs-soft) 28%,var(--ovs-card2));color:var(--ovs-ink);white-space:nowrap}
.ovs-shot-frame{position:relative;width:100%;aspect-ratio:16/9;min-height:0;overflow:hidden;background:#0a100c}
.ovs-shot-frame img{display:block;width:100%;height:100%;object-fit:cover;object-position:top center;transition:transform .8s cubic-bezier(.2,.8,.2,1)}
.ovs-card:hover .ovs-shot-frame img{transform:scale(1.03)}
.ovs-card-inspect{position:absolute;top:14px;right:14px;z-index:2;display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;background:rgba(16,21,13,.82);color:#edf1e6;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.16);font-size:12px;font-weight:500;box-shadow:0 10px 24px -10px rgba(0,0,0,.45);transition:background .2s ease,transform .2s ease}
.ovs-card:hover .ovs-card-inspect{background:#10150d;transform:translateY(-1px)}
.ovs-root[dir="rtl"] .ovs-card-inspect{right:auto;left:14px}
.ovs-card-next{background:var(--ovs-soft);color:#10150d;border-color:transparent}
.ovs-work[data-h] .ovs-card-next{width:min(40vw,440px)}
.ovs-card-next .ovs-card-link{align-items:flex-start;justify-content:space-between;padding:34px;gap:40px;min-height:300px}
.ovs-card-next .ovs-brandmark{width:64px;height:64px;color:#10150d;transition:transform 1.2s cubic-bezier(.2,.8,.2,1)}
.ovs-card-next:hover .ovs-brandmark{transform:rotate(180deg)}
.ovs-card-next-t{font-size:clamp(36px,3.6vw,56px);letter-spacing:-.05em;line-height:1;font-weight:500}
.ovs-card-next .ovs-btn-dark{background:#10150d;color:#f4f6f0}
.ovs-mock{position:relative;width:min(100%,520px);border-radius:16px;background:var(--ovs-card);box-shadow:0 40px 80px -30px rgba(10,20,8,.45),0 0 0 1px rgba(0,0,0,.05);overflow:hidden;transition:transform .9s cubic-bezier(.2,.8,.2,1)}
.ovs-card:hover .ovs-mock{transform:translateY(-8px)}
.ovs-mk-bar{display:flex;align-items:center;gap:6px;height:30px;padding:0 12px;border-bottom:1px solid var(--ovs-line)}
.ovs-mk-bar i{width:8px;height:8px;border-radius:50%;background:var(--ovs-line)}
.ovs-mk-bar span{margin-left:10px;font-size:11px;color:var(--ovs-ink2)}
.ovs-mk-body{display:flex;min-height:190px}
.ovs-mk-side{width:52px;border-right:1px solid var(--ovs-line);display:flex;flex-direction:column;gap:10px;padding:14px 12px}
.ovs-mk-side span{height:8px;border-radius:4px;background:var(--ovs-line)}
.ovs-mk-side span[data-on]{background:var(--ovs-accent)}
.ovs-mk-main{flex:1;padding:16px;display:flex;flex-direction:column;gap:9px;min-width:0}
.ovs-mk-kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.ovs-mk-kpis div{border:1px solid var(--ovs-line);border-radius:10px;padding:8px 10px;display:flex;flex-direction:column}
.ovs-mk-kpis span{font-size:10px;color:var(--ovs-ink2)}
.ovs-mk-kpis b{font-size:17px;letter-spacing:-.03em;font-weight:600}
.ovs-mk-chart{width:100%;height:96px}
.ovs-bubble{align-self:flex-start;max-width:82%;font-size:11.5px;line-height:1.35;padding:8px 11px;border-radius:12px 12px 12px 4px;background:var(--ovs-mist)}
.ovs-bubble-me{align-self:flex-end;background:var(--ovs-ink);color:var(--ovs-paper);border-radius:12px 12px 4px 12px}
.ovs-mk-wave{display:flex;align-items:center;gap:3px;height:32px;margin-top:2px}
.ovs-mk-wave i{flex:1;border-radius:2px;background:var(--ovs-accent);opacity:.7}
.ovs-mk-sm{font-size:10.5px;color:var(--ovs-ink2)}
.ovs-mk-h{font-size:16px;font-weight:600;letter-spacing:-.02em}
.ovs-mk-line{height:7px;border-radius:4px;background:var(--ovs-line)}
.ovs-mk-chips{display:flex;gap:6px}
.ovs-mk-chips span{font-size:10px;padding:4px 8px;border-radius:999px;background:color-mix(in oklab,var(--ovs-soft) 45%,transparent)}
.ovs-mock-phone{width:220px;border-radius:30px;padding:16px 16px 20px;display:flex;flex-direction:column;gap:8px;border:6px solid #10150d}
.ovs-phone-notch{width:70px;height:16px;border-radius:999px;background:#10150d;align-self:center;margin:-6px 0 6px}
.ovs-mk-big{font-size:24px;letter-spacing:-.04em;font-weight:600}
.ovs-phone-split{display:flex;gap:4px;height:8px;margin-bottom:6px}
.ovs-phone-split span{border-radius:4px;background:var(--ovs-accent)}
.ovs-phone-split span+span{background:#b48aa8}
.ovs-mk-row{display:flex;align-items:center;gap:8px;font-size:12px;padding:7px 0;border-top:1px solid var(--ovs-line)}
.ovs-mk-row i{width:9px;height:9px;border-radius:3px}
.ovs-mk-row b{margin-left:auto;font-weight:600}

/* process */
.ovs-process{background:linear-gradient(180deg,var(--ovs-paper),color-mix(in oklab,var(--ovs-soft) 14%,var(--ovs-paper)))}
.ovs-proc-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(30px,6vw,90px);margin-top:clamp(40px,6vw,80px)}
.ovs-tree-col{position:relative}
.ovs-tree-stick{position:sticky;top:max(100px,calc(50svh - 280px));height:min(560px,70svh);display:flex;align-items:center;justify-content:center}
.ovs-tree{width:auto;height:min(560px,70svh)}
.ovs-steps{display:flex;flex-direction:column}
.ovs-step{min-height:min(68svh,560px);display:flex;flex-direction:column;justify-content:center;gap:14px;opacity:.28;transition:opacity .7s;border-top:1px solid var(--ovs-line);padding:30px 0}
.ovs-step.ovs-on{opacity:1}
.ovs-root[data-still] .ovs-step{opacity:1;min-height:0}
.ovs-step-k{display:flex;align-items:baseline;gap:12px;font-size:14px}
.ovs-step-k span{color:var(--ovs-ink2);font-variant-numeric:tabular-nums}
.ovs-step-k b{font-family:var(--ovs-serif);font-weight:400;font-size:22px;color:var(--ovs-accent)}
.ovs-root[data-scheme="dark"] .ovs-step-k b{color:var(--ovs-soft)}
.ovs-step-k em{font-style:normal;margin-left:auto;color:var(--ovs-ink2)}
.ovs-step h3{font-size:clamp(34px,3.8vw,56px);letter-spacing:-.045em;font-weight:500;line-height:1}
.ovs-step p:last-child{font-size:clamp(16px,1.3vw,19px);color:var(--ovs-ink2);max-width:28em}

/* quotes */
.ovs-shade{position:relative;overflow:hidden;background:var(--ovs-forest);color:#edf1e6;padding:clamp(64px,10vw,150px) 0}
.ovs-shade-photo{position:absolute;inset:-6%;background-size:cover;background-position:center;transform:rotate(180deg);filter:blur(2px) brightness(.34) saturate(.85);pointer-events:none}
.ovs-root[data-season="autumn"] .ovs-shade-photo{filter:blur(2px) brightness(.34) saturate(1.1) sepia(.35) hue-rotate(-18deg)}
.ovs-root[data-season="blossom"] .ovs-shade-photo{filter:blur(2px) brightness(.36) saturate(.6) hue-rotate(250deg)}
.ovs-shade::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,var(--ovs-forest),color-mix(in oklab,var(--ovs-forest) 40%,transparent) 30%,color-mix(in oklab,var(--ovs-forest) 55%,transparent) 70%,var(--ovs-forest));pointer-events:none}
.ovs-dapple{position:absolute;inset:0;pointer-events:none;z-index:1}
.ovs-dapple i{position:absolute;border-radius:50%;filter:blur(50px);background:radial-gradient(var(--ovs-soft),transparent 65%);opacity:.22;mix-blend-mode:screen;animation:ovs-dap 18s ease-in-out infinite alternate}
.ovs-dapple i:nth-child(1){width:clamp(260px,40vw,520px);height:clamp(220px,34vw,420px);left:-120px;top:-120px}
.ovs-dapple i:nth-child(2){width:clamp(200px,30vw,380px);height:clamp(200px,30vw,380px);right:6%;top:20%;animation-duration:23s;animation-direction:alternate-reverse}
.ovs-dapple i:nth-child(3){width:clamp(180px,24vw,300px);height:clamp(160px,22vw,260px);left:35%;bottom:-80px;animation-duration:15s}
.ovs-dapple i:nth-child(4){width:clamp(140px,16vw,200px);height:clamp(140px,16vw,200px);right:30%;top:-40px;animation-duration:12s;opacity:.3}
@keyframes ovs-dap{0%{transform:translate(0,0) scale(1)}50%{transform:translate(60px,40px) scale(1.15)}100%{transform:translate(-40px,70px) scale(.9)}}
.ovs-quote-wrap{position:relative;z-index:2}
.ovs-quote blockquote p{font-size:clamp(21px,3.8vw,54px);line-height:1.18;letter-spacing:-.035em;font-weight:500;max-width:22em;min-height:4em;text-wrap:pretty}
.ovs-quote figcaption{display:flex;flex-wrap:wrap;align-items:center;gap:12px 16px;margin-top:clamp(24px,3.8vw,48px);font-size:clamp(13.5px,1.25vw,15px)}
.ovs-quote figcaption>span:nth-child(2){display:flex;flex-direction:column;min-width:0}
.ovs-quote figcaption b{font-weight:600}
.ovs-quote figcaption>span:nth-child(2)>span{color:rgba(237,241,230,.68)}
.ovs-avatar{width:clamp(42px,5vw,52px);height:clamp(42px,5vw,52px);flex-shrink:0;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,var(--ovs-soft),var(--ovs-accent));color:#10150d;font-weight:700;letter-spacing:-.02em}
.ovs-quote-mark{margin-left:16px;padding-left:16px;border-left:1px solid rgba(237,241,230,.2);opacity:.75;flex-shrink:0}
.ovs-quote-mark .ovs-svg{height:24px;width:auto}
.ovs-quote-nav{display:flex;align-items:center;gap:clamp(10px,2vw,18px);margin-top:clamp(28px,4.4vw,58px);max-width:100%}
.ovs-round{width:clamp(40px,4.8vw,50px);height:clamp(40px,4.8vw,50px);flex-shrink:0;border-radius:50%;border:1px solid rgba(237,241,230,.25);display:grid;place-items:center;transition:background .3s,color .3s}
.ovs-round:hover{background:#edf1e6;color:#10150d}
.ovs-round .ovs-svg{width:16px;height:16px}
.ovs-dots{display:flex;flex:1 1 auto;max-width:clamp(140px,34vw,250px);gap:clamp(5px,1vw,8px)}
.ovs-dots button{position:relative;flex:1 1 0;min-width:14px;max-width:46px;height:4px;border-radius:4px;background:rgba(237,241,230,.22);overflow:hidden}
.ovs-dots button[aria-current]{background:rgba(237,241,230,.35)}
.ovs-dots i{position:absolute;inset:0;background:var(--ovs-soft);transform-origin:0 50%;animation:ovs-prog 7s linear forwards}
.ovs-dots i[data-paused]{animation-play-state:paused}
@keyframes ovs-prog{from{transform:scaleX(0)}to{transform:scaleX(1)}}

/* pricing */
.ovs-seg{position:relative;display:inline-flex;padding:4px;border-radius:999px;background:var(--ovs-card);border:1px solid var(--ovs-line)}
.ovs-seg button{position:relative;z-index:1;height:38px;padding:0 18px;border-radius:999px;font-size:14px;font-weight:500;transition:color .4s;display:inline-flex;align-items:center;gap:8px}
.ovs-seg button[aria-pressed="true"]{color:var(--ovs-paper)}
.ovs-seg em{font-style:normal;font-size:11.5px;padding:2px 7px;border-radius:999px;background:var(--ovs-soft);color:#10150d}
.ovs-seg-pill{position:absolute;top:4px;bottom:4px;left:4px;width:96px;border-radius:999px;background:var(--ovs-ink);transition:transform .55s cubic-bezier(.7,0,.2,1),width .55s cubic-bezier(.7,0,.2,1)}
.ovs-seg[data-q] .ovs-seg-pill{transform:translateX(96px);width:calc(100% - 104px)}
.ovs-plans{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;align-items:stretch}
.ovs-plan{position:relative;display:flex;border-radius:26px;background:var(--ovs-card);border:1px solid var(--ovs-line);transform-style:preserve-3d;overflow:hidden}
.ovs-plan::before{content:"";position:absolute;inset:0;background:radial-gradient(300px circle at var(--mx,50%) var(--my,0%),color-mix(in oklab,var(--ovs-soft) 30%,transparent),transparent 60%);opacity:0;transition:opacity .5s;pointer-events:none}
.ovs-plan:hover::before{opacity:1}
.ovs-plan[data-featured]{background:var(--ovs-forest);color:#edf1e6;border-color:transparent}
.ovs-plan-ring{position:absolute;inset:-60%;background:conic-gradient(from 0deg,transparent 0 70%,var(--ovs-soft) 85%,transparent 100%);animation:ovs-spin 6s linear infinite;opacity:.9}
@keyframes ovs-spin{to{transform:rotate(1turn)}}
.ovs-plan-in{position:relative;flex:1;padding:30px;display:flex;flex-direction:column;gap:18px;border-radius:25px;margin:1.5px;background:inherit}
.ovs-plan[data-featured] .ovs-plan-in{background:var(--ovs-forest)}
.ovs-plan-name{display:flex;align-items:center;justify-content:space-between;font-weight:600;font-size:16px}
.ovs-plan-name span{font-size:12px;font-weight:600;padding:4px 10px;border-radius:999px;background:var(--ovs-soft);color:#10150d}
.ovs-plan-price{display:flex;align-items:baseline;gap:6px;font-size:clamp(40px,3.8vw,56px);letter-spacing:-.05em;font-weight:500;line-height:1;font-variant-numeric:tabular-nums}
.ovs-plan-price small{font-size:15px;letter-spacing:0;opacity:.6;font-weight:400}
.ovs-plan-text{font-size:15px;opacity:.72}
.ovs-plan ul{display:flex;flex-direction:column;gap:11px;padding:20px 0;border-top:1px solid var(--ovs-line);flex:1}
.ovs-plan[data-featured] ul{border-color:rgba(237,241,230,.15)}
.ovs-plan li{display:flex;gap:10px;font-size:14.5px;align-items:flex-start}
.ovs-plan li .ovs-svg{width:16px;height:16px;margin-top:3px;color:var(--ovs-accent)}
.ovs-root[data-scheme="dark"] .ovs-plan li .ovs-svg,.ovs-plan[data-featured] li .ovs-svg{color:var(--ovs-soft)}
.ovs-plan .ovs-btn{width:100%;height:50px}
.ovs-plan[data-featured] .ovs-btn-line{border-color:rgba(237,241,230,.3)}

/* faq */
.ovs-faq-grid{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:clamp(40px,7vw,110px);align-items:start}
.ovs-faq-card{margin-top:40px;padding:26px;border-radius:22px;background:var(--ovs-card);border:1px solid var(--ovs-line);display:flex;flex-direction:column;gap:18px;align-items:flex-start}
.ovs-faq-card p{color:var(--ovs-ink2);font-size:15px}
.ovs-acc-item{border-top:1px solid var(--ovs-line)}
.ovs-acc-item:last-child{border-bottom:1px solid var(--ovs-line)}
.ovs-acc-item h3 button{width:100%;display:flex;justify-content:space-between;align-items:center;gap:20px;padding:26px 0;text-align:left;font-size:clamp(18px,1.6vw,23px);letter-spacing:-.025em;font-weight:500}
.ovs-acc-item .ovs-plus{width:34px;height:34px;flex:none}
.ovs-acc-item p{padding:0 50px 28px 0;color:var(--ovs-ink2);font-size:16px;max-width:36em}

/* finale */
.ovs-fin{position:relative;height:calc(var(--ovs-h) * 1.9);padding-bottom:clamp(64px,7vw,112px);background:var(--ovs-paper)}
.ovs-root[data-still] .ovs-fin{height:auto}
.ovs-fin-stage{position:sticky;top:0;height:var(--ovs-h);min-height:600px;display:grid;place-items:center}
.ovs-window{--ovs-wi:0%;--ovs-wr:0px;position:absolute;inset:0;clip-path:inset(var(--ovs-wi) round var(--ovs-wr));overflow:hidden;display:grid;place-items:center;color:var(--ovs-hero-ink)}
.ovs-fin-copy{position:relative;z-index:2;text-align:center;display:flex;flex-direction:column;align-items:center;gap:22px;padding:0 24px;max-width:980px}
.ovs-fin-h{font-size:clamp(40px,6vw,96px);line-height:1;letter-spacing:-.05em;font-weight:500;text-shadow:0 1px 30px rgba(255,255,255,.3)}
.ovs-root[data-scheme="dark"] .ovs-fin-h{text-shadow:0 2px 30px rgba(0,0,0,.4)}
.ovs-fin-copy>p{font-size:clamp(16px,1.3vw,19px);max-width:30em;font-weight:500;opacity:.85}
.ovs-fin-actions{display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin-top:8px}

/* footer */
.ovs-foot{position:relative;background:var(--ovs-forest);color:#edf1e6;padding-top:clamp(70px,8vw,110px);overflow:hidden}
.ovs-foot-top{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:60px}
.ovs-news label{display:block;font-size:clamp(22px,2vw,30px);letter-spacing:-.035em;line-height:1.15;font-weight:500;max-width:15em}
.ovs-news-row{display:flex;gap:8px;margin-top:26px;padding:6px;border-radius:999px;background:rgba(237,241,230,.07);border:1px solid rgba(237,241,230,.14);max-width:460px}
.ovs-news input{flex:1;min-width:0;background:transparent;border:0;color:inherit;font:inherit;font-size:15px;padding:0 16px;outline:none}
.ovs-news input::placeholder{color:rgba(237,241,230,.45)}
.ovs-news-row:focus-within{border-color:var(--ovs-soft)}
.ovs-news-msg{min-height:24px;margin-top:10px;font-size:14px;color:rgba(237,241,230,.7)}
.ovs-news-msg[data-state="invalid"],.ovs-news-msg[data-state="error"]{color:#f3a98f}
.ovs-news-msg[data-state="done"]{color:var(--ovs-soft)}
.ovs-foot-cols{display:grid;grid-template-columns:repeat(4,1fr);gap:24px}
.ovs-foot-cols p{font-size:13px;color:rgba(237,241,230,.5);margin-bottom:16px}
.ovs-foot-cols ul{display:flex;flex-direction:column;gap:9px}
.ovs-foot-cols a{font-size:15px;position:relative;background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;transition:background-size .5s cubic-bezier(.2,.8,.2,1);padding-bottom:2px}
.ovs-foot-cols a:hover{background-size:100% 1px}
.ovs-clock{display:flex;align-items:center;gap:8px;font-size:15px;font-variant-numeric:tabular-nums}
.ovs-clock i{width:7px;height:7px;border-radius:50%;background:#4cbb3f;animation:ovs-pulse 2.2s infinite}
.ovs-wordmark-box{container-type:inline-size;width:100%;margin-top:clamp(44px,7vw,96px)}
.ovs-wordmark{display:block;width:min(92%,1050px);height:auto;max-height:340px;margin:0 auto;object-fit:contain;user-select:none}
.ovs-wordmark span{display:inline-block;background:linear-gradient(180deg,var(--ovs-soft),color-mix(in oklab,var(--ovs-soft) 40%,var(--ovs-forest)) 94%);-webkit-background-clip:text;background-clip:text;color:transparent}
.ovs-wordmark span+span{margin-left:-.04em}
.ovs-foot-bottom{display:flex;justify-content:space-between;align-items:center;gap:12px 20px;flex-wrap:wrap;padding-top:22px;padding-bottom:26px;border-top:1px solid rgba(237,241,230,.12);font-size:13.5px;color:rgba(237,241,230,.6)}
.ovs-top{display:inline-flex;align-items:center;gap:8px;color:#edf1e6;font-size:13.5px}
.ovs-top .ovs-svg{width:14px;height:14px;transition:transform .45s cubic-bezier(.2,.8,.2,1)}
.ovs-top:hover .ovs-svg{transform:translateY(-4px)}

/* responsive */
@media (max-width:1020px){.ovs-links{display:none}.ovs-burger{display:flex}.ovs-nav-in,.ovs-root[data-photo][data-scrolled]:not([data-solid]):not([data-menu]) .ovs-nav-in,.ovs-root[data-solid] .ovs-nav-in{justify-content:space-between;height:54px;padding:0 8px 0 14px}.ovs-nav-cta{height:38px;padding:0 14px;font-size:13.5px}.ovs-plans{grid-template-columns:1fr;max-width:520px}.ovs-stats{grid-template-columns:repeat(2,minmax(0,1fr));row-gap:40px}.ovs-foot-top{grid-template-columns:1fr}.ovs-svc-time{display:none}.ovs-svc-h button{grid-template-columns:44px 1fr 40px}.ovs-svc-body{grid-template-columns:44px 1fr}}
@media (max-width:820px){.ovs-proc-grid{grid-template-columns:1fr}.ovs-tree-col{display:none}.ovs-step{opacity:1;min-height:0}.ovs-faq-grid{grid-template-columns:1fr}.ovs-foot-cols{grid-template-columns:repeat(2,1fr);row-gap:36px}.ovs-card-meta{grid-template-columns:1fr;gap:12px}.ovs-card-metric{text-align:left;align-items:flex-start}.ovs-svc-prev{display:none}.ovs-card-art{padding:16px}.ovs-card-inspect{top:10px;right:10px;padding:5px 10px;font-size:11px}.ovs-root[dir="rtl"] .ovs-card-inspect{right:auto;left:10px}}
@media (max-width:640px){.ovs-nav-cta{display:none}.ovs-nav-in,.ovs-root[data-photo][data-scrolled]:not([data-solid]):not([data-menu]) .ovs-nav-in,.ovs-root[data-solid] .ovs-nav-in{height:50px;gap:8px;padding:0 6px 0 12px}}
@media (max-width:560px){.ovs-nav{height:66px;padding:0 10px}.ovs-root[data-solid] .ovs-nav{height:62px}.ovs-brand{gap:4px}.ovs-brandmark,.ovs-root[data-solid] .ovs-brandmark{width:28px;height:28px}.ovs-brand-word,.ovs-root[data-solid] .ovs-brand-word{height:28px}.ovs-nav-end{gap:4px}.ovs-lang-btn,.ovs-root[data-solid] .ovs-lang-btn{height:34px;padding:0 10px;font-size:12px;gap:5px}.ovs-icon-btn,.ovs-root[data-solid] .ovs-icon-btn{width:36px;height:36px}.ovs-icon-btn .ovs-svg{width:17px;height:17px}.ovs-burger{width:38px;height:38px}.ovs-root[data-photo] .ovs-copy::before{left:-4%;right:-4%;top:-14%;bottom:-14%}.ovs-logo-row{column-gap:20px}.ovs-h1{font-size:clamp(34px,10vw,54px)}.ovs-stats{gap:20px}.ovs-stat dd{font-size:clamp(22px,6vw,32px)}.ovs-quote blockquote p{min-height:4.6em}.ovs-quote figcaption{flex-wrap:wrap}.ovs-quote-mark,.ovs-root[dir="rtl"] .ovs-quote-mark{margin-left:0;margin-right:0;padding-left:0;padding-right:0;border-left:0;border-right:0;width:100%}.ovs-mock-phone{width:190px}.ovs-mk-kpis b{font-size:14px}.ovs-acc-item p{padding-right:0}.ovs-wordmark-box{margin-top:36px}.ovs-wordmark{padding:.06em 0 .12em}.ovs-foot-bottom{font-size:13px;padding-top:18px;padding-bottom:78px}.ovs-card{border-radius:22px}.ovs-card-art{min-height:170px;padding:12px}.ovs-card-shot{border-radius:12px}.ovs-card-meta{padding:16px 16px 18px}.ovs-card-next .ovs-card-link{padding:24px;min-height:240px;gap:24px}}
@media (max-width:359px){.ovs-brand-word,.ovs-root[data-solid] .ovs-brand-word{height:24px}.ovs-lang-btn,.ovs-root[data-solid] .ovs-lang-btn{padding:0 8px;font-size:11.5px}.ovs-icon-btn,.ovs-root[data-solid] .ovs-icon-btn{width:32px;height:32px}}
@media (max-height:620px){.ovs-sheet{gap:2px;padding-top:76px;padding-bottom:28px}.ovs-sheet a{font-size:24px}.ovs-sheet .ovs-btn{margin-top:14px}}
.ovs-page-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 16px;margin-bottom:32px;padding-bottom:18px;border-bottom:1px solid var(--ovs-line)}
.ovs-back{display:inline-flex;align-items:center;gap:8px;height:36px;font-size:14px;color:var(--ovs-ink2);white-space:nowrap;flex-shrink:0;transition:color .2s cubic-bezier(.2,.8,.2,1),transform .22s cubic-bezier(.22,1,.36,1)}
.ovs-back:hover{color:var(--ovs-ink)}
.ovs-back svg{width:16px;height:16px;transition:transform .25s cubic-bezier(.22,1,.36,1)}
.ovs-back:hover svg{transform:translateX(-3px)}
.ovs-root[dir="rtl"] .ovs-back:hover svg{transform:scaleX(-1) translateX(-3px)}
.ovs-back:active{transform:scale(.97)}
.ovs-about-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:32px;margin-top:64px}
.ovs-about-facts>div{border-top:1px solid var(--ovs-line);padding-top:20px}
.ovs-about-facts dt{font-size:17px;font-weight:500;color:var(--ovs-ink);letter-spacing:-.01em}
.ovs-about-facts dd{margin-top:8px;font-size:15px;line-height:1.6;color:var(--ovs-ink2);max-width:34ch}
.ovs-svc-list[data-plain] .ovs-svc-h button{grid-template-columns:1fr auto 40px}
.ovs-svc-list[data-plain] .ovs-svc-body{grid-template-columns:1fr}
.ovs-svc-list[data-plain] .ovs-svc-body p,.ovs-svc-list[data-plain] .ovs-svc-body ul{grid-column:1}
.ovs-mile{border-top:1px solid var(--ovs-line);padding:32px 0}
.ovs-mile-k{display:flex;align-items:baseline;gap:12px;margin-bottom:12px}
.ovs-mile-k span{font-size:14px;color:var(--ovs-ink2);font-variant-numeric:tabular-nums}
.ovs-mile-k b{font-family:var(--ovs-serif);font-weight:400;font-size:22px;color:var(--ovs-accent)}
.ovs-root[data-scheme="dark"] .ovs-mile-k b{color:var(--ovs-soft)}
.ovs-mile h3{font-size:clamp(26px,3vw,40px);letter-spacing:-.04em;font-weight:500;line-height:1.1;color:var(--ovs-ink)}
.ovs-mile p{margin-top:12px;font-size:clamp(15px,1.2vw,18px);color:var(--ovs-ink2);max-width:30em;line-height:1.55}
.ovs-about-card{width:100%;border:1px solid var(--ovs-line);background:var(--ovs-card);border-radius:20px;padding:clamp(28px,3vw,40px)}
.ovs-about-card-by{display:flex;align-items:center;gap:12px;font-size:14px;font-weight:500;color:var(--ovs-ink)}
.ovs-about-card blockquote{margin-top:20px;font-family:var(--ovs-serif);font-size:clamp(24px,2.2vw,30px);line-height:1.2;color:var(--ovs-ink)}
.ovs-about-card p{margin-top:16px;font-size:15px;line-height:1.6;color:var(--ovs-ink2)}
.ovs-about-card .ovs-btn{margin-top:28px}
.ovs-legal-switch{display:inline-flex;align-items:center;max-width:100%;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;padding:4px;gap:4px;border:1px solid var(--ovs-line);border-radius:22px;background:var(--ovs-card)}
.ovs-legal-switch::-webkit-scrollbar{display:none}
.ovs-legal-switch a{display:inline-flex;align-items:center;height:34px;padding:0 14px;border-radius:18px;font-size:13.5px;font-weight:500;color:var(--ovs-ink2);white-space:nowrap;flex-shrink:0;transition:background-color .2s cubic-bezier(.2,.8,.2,1),color .2s cubic-bezier(.2,.8,.2,1)}
.ovs-legal-switch a:hover{color:var(--ovs-ink)}
.ovs-legal-switch a[aria-current="page"]{background:var(--ovs-ink);color:var(--ovs-paper)}
.ovs-legal-meta{margin-top:24px;font-size:14px;color:var(--ovs-ink2)}
.ovs-legal-grid{display:grid;grid-template-columns:260px minmax(0,1fr);gap:clamp(40px,7vw,112px);align-items:start}
.ovs-legal-toc{position:sticky;top:112px}
.ovs-legal-toc-h{font-size:14px;color:var(--ovs-ink2);margin-bottom:12px}
.ovs-legal-toc ol{display:flex;flex-direction:column;gap:2px;border-left:1px solid var(--ovs-line)}
.ovs-legal-toc a{display:grid;grid-template-columns:28px 1fr;align-items:baseline;padding:8px 12px;margin-left:-1px;border-left:1px solid transparent;font-size:14px;line-height:1.4;color:var(--ovs-ink2);transition:color .2s cubic-bezier(.2,.8,.2,1),border-color .2s cubic-bezier(.2,.8,.2,1)}
.ovs-legal-toc a span{font-variant-numeric:tabular-nums;font-size:13px}
.ovs-legal-toc a:hover{color:var(--ovs-ink)}
.ovs-legal-toc a[aria-current="true"]{color:var(--ovs-ink);border-left-color:var(--ovs-accent)}
.ovs-root[data-scheme="dark"] .ovs-legal-toc a[aria-current="true"]{border-left-color:var(--ovs-soft)}
.ovs-clause{padding:40px 0;border-top:1px solid var(--ovs-line);scroll-margin-top:112px}
.ovs-clause:first-child{border-top:0;padding-top:0}
.ovs-clause h2{display:flex;align-items:baseline;gap:16px;font-size:clamp(24px,2.6vw,36px);letter-spacing:-.035em;font-weight:500;line-height:1.15;color:var(--ovs-ink)}
.ovs-clause h2 span{font-size:15px;letter-spacing:0;color:var(--ovs-ink2);font-variant-numeric:tabular-nums;flex:none}
.ovs-short{margin-top:20px;padding:16px 20px;border-radius:12px;background:color-mix(in oklab,var(--ovs-soft) 18%,var(--ovs-card));max-width:64ch}
.ovs-short small{display:block;font-size:13px;color:var(--ovs-ink2);margin-bottom:4px}
.ovs-short p{font-family:var(--ovs-serif);font-size:clamp(19px,1.6vw,22px);line-height:1.3;color:var(--ovs-ink)}
.ovs-clause-body{margin-top:20px;display:flex;flex-direction:column;gap:16px}
.ovs-clause-body p{font-size:16px;line-height:1.7;color:var(--ovs-ink2);max-width:64ch}
.ovs-clause ul{margin-top:16px;display:flex;flex-direction:column;gap:8px;max-width:64ch}
.ovs-clause li{position:relative;padding-left:20px;font-size:15px;line-height:1.65;color:var(--ovs-ink)}
.ovs-clause li::before{content:"";position:absolute;left:4px;top:.72em;width:4px;height:4px;border-radius:50%;background:var(--ovs-ink2)}
.ovs-legal-contact{margin-top:16px;padding-top:40px;border-top:1px solid var(--ovs-line)}
.ovs-legal-contact h2{font-size:clamp(22px,2vw,28px);letter-spacing:-.03em;font-weight:500;color:var(--ovs-ink)}
.ovs-legal-contact p{margin-top:8px;font-size:15px;line-height:1.6;color:var(--ovs-ink2);max-width:52ch}
.ovs-legal-contact-a{margin-top:24px;display:flex;flex-wrap:wrap;gap:12px}
.ovs-legal-contact-a .ovs-btn svg{width:16px;height:16px}
@media (max-width:1020px){.ovs-svc-list[data-plain] .ovs-svc-h button{grid-template-columns:1fr 40px}}
@media (max-width:820px){.ovs-about-facts{grid-template-columns:1fr;gap:24px;margin-top:48px}.ovs-legal-grid{grid-template-columns:1fr;gap:40px}.ovs-legal-toc{position:static}}
@media (prefers-reduced-motion:reduce){.ovs-back,.ovs-legal-switch a,.ovs-legal-toc a{transition:none}}
@media (prefers-reduced-motion:reduce){.ovs-sway,.ovs-sway-p,.ovs-status i,.ovs-clock i,.ovs-dapple i,.ovs-plan-ring,.ovs-cue-line::after,.ovs-sheet a{animation:none}.ovs-dots i{animation:none;transform:scaleX(1)}.ovs-fold,.ovs-svc-art,.ovs-svc-row::after,.ovs-svc-t,.ovs-seg-pill,.ovs-nav,.ovs-mock,.ovs-card-sun{transition:none}}

/* RTL & Arabic typographic fidelity */
.ovs-root:not([dir="rtl"]) .ovs-lang-btn{font-family:"IBM Plex Sans Arabic",var(--ovs-sans)}
.ovs-root[dir="rtl"]{--ovs-sans:"IBM Plex Sans Arabic","Inter Display","Inter","SF Pro Display",-apple-system,BlinkMacSystemFont,"Segoe UI","Helvetica Neue",Arial,sans-serif;--ovs-serif:"Amiri","Bodoni Moda","Didot","Bodoni 72","Playfair Display","Libre Caslon Display","Times New Roman","Liberation Serif",serif;text-align:right;font-family:var(--ovs-sans)}
.ovs-root[dir="rtl"] :where(h1,h2,h3,h4,.ovs-h1,.ovs-h2,.ovs-man,.ovs-stat dd,.ovs-svc-t,.ovs-card-title,.ovs-card-metric b,.ovs-card-next-t,.ovs-step h3,.ovs-quote blockquote p,.ovs-fin-h,.ovs-mile h3,.ovs-clause h2,.ovs-legal-contact h2,.ovs-cue,.ovs-kicker,.ovs-above,.ovs-morph,.ovs-sheet a,.ovs-btn,.ovs-trusted,.ovs-brand,.ovs-acc-item h3 button,.ovs-plan-price,.ovs-news label,.ovs-about-facts dt){letter-spacing:0 !important}
.ovs-root[dir="rtl"] .ovs-h1{line-height:1.18}
.ovs-root[dir="rtl"] .ovs-h2{line-height:1.18}
.ovs-root[dir="rtl"] .ovs-man{line-height:1.36}
.ovs-root[dir="rtl"] .ovs-quote blockquote p{line-height:1.4;font-size:clamp(21px,3.6vw,48px)}
.ovs-root[dir="rtl"] .ovs-fin-h{line-height:1.16}
.ovs-root[dir="rtl"] .ovs-step h3,.ovs-root[dir="rtl"] .ovs-svc-t{line-height:1.2}
.ovs-root[dir="rtl"] .ovs-skip{left:auto;right:16px}
.ovs-root[dir="rtl"] .ovs-nav-in{padding:0 18px 0 10px}
.ovs-root[dir="rtl"][data-photo][data-scrolled]:not([data-solid]):not([data-menu]) .ovs-nav-in{padding:0 16px 0 9px}
.ovs-root[dir="rtl"][data-solid] .ovs-nav-in{padding:0 16px 0 8px}
@media (max-width:1020px){.ovs-root[dir="rtl"] .ovs-nav-in,.ovs-root[dir="rtl"][data-photo][data-scrolled]:not([data-solid]):not([data-menu]) .ovs-nav-in,.ovs-root[dir="rtl"][data-solid] .ovs-nav-in{padding:0 14px 0 8px}}
@media (max-width:640px){.ovs-root[dir="rtl"] .ovs-nav-in,.ovs-root[dir="rtl"][data-photo][data-scrolled]:not([data-solid]):not([data-menu]) .ovs-nav-in,.ovs-root[dir="rtl"][data-solid] .ovs-nav-in{padding:0 12px 0 6px}}
.ovs-root[dir="rtl"] .ovs-btn .ovs-arrow{transform:scaleX(-1)}
.ovs-root[dir="rtl"] .ovs-btn:hover .ovs-arrow{transform:scaleX(-1) translateX(4px)}
.ovs-root[dir="rtl"] .ovs-round .ovs-svg,.ovs-root[dir="rtl"] .ovs-back svg{transform:scaleX(-1)}
.ovs-root[dir="rtl"] .ovs-pic{margin:0 0 .1em .22em}
.ovs-root[dir="rtl"] .ovs-pic-team i{margin-left:0;margin-right:-.18em}
.ovs-root[dir="rtl"] .ovs-pic-team i:nth-child(1){margin-right:0}
.ovs-root[dir="rtl"] .ovs-stat-rule{transform-origin:100% 50%}
.ovs-root[dir="rtl"] .ovs-svc-row::before{transform-origin:100% 50%}
.ovs-root[dir="rtl"] .ovs-svc-h button{text-align:right}
.ovs-root[dir="rtl"] .ovs-svc-row:hover .ovs-svc-t,.ovs-root[dir="rtl"] .ovs-svc-row[data-open] .ovs-svc-t{transform:translateX(-14px)}
.ovs-root[dir="rtl"] .ovs-work-track i{transform-origin:100% 50%}
.ovs-root[dir="rtl"] .ovs-work[data-h] .ovs-track{padding-left:clamp(20px,4vw,48px);padding-right:max(clamp(20px,4vw,48px),calc((100vw - 1240px) / 2 + 48px))}
.ovs-root[dir="rtl"] .ovs-card-client span{margin-left:0;margin-right:6px}
.ovs-root[dir="rtl"] .ovs-card-metric{text-align:left;align-items:flex-end}
.ovs-root[dir="rtl"] .ovs-mk-bar span{margin-left:0;margin-right:10px}
.ovs-root[dir="rtl"] .ovs-mk-side{border-right:0;border-left:1px solid var(--ovs-line)}
.ovs-root[dir="rtl"] .ovs-mk-row b{margin-left:0;margin-right:auto}
.ovs-root[dir="rtl"] .ovs-step-k em{margin-left:0;margin-right:auto}
.ovs-root[dir="rtl"] .ovs-quote-mark{margin-left:0;padding-left:0;border-left:0;margin-right:18px;padding-right:18px;border-right:1px solid rgba(237,241,230,.2)}
.ovs-root[dir="rtl"] .ovs-dots i{transform-origin:100% 50%}
.ovs-root[dir="rtl"] .ovs-acc-item h3 button{text-align:right}
.ovs-root[dir="rtl"] .ovs-acc-item p{padding:0 0 28px 50px}
.ovs-root[dir="rtl"] .ovs-legal-toc ol{border-left:0;border-right:1px solid var(--ovs-line)}
.ovs-root[dir="rtl"] .ovs-legal-toc a{margin-left:0;margin-right:-1px;border-left:0;border-right:1px solid transparent}
.ovs-root[dir="rtl"] .ovs-legal-toc a[aria-current="true"]{border-right-color:var(--ovs-accent)}
.ovs-root[dir="rtl"][data-scheme="dark"] .ovs-legal-toc a[aria-current="true"]{border-right-color:var(--ovs-soft)}
.ovs-root[dir="rtl"] .ovs-clause li{padding-left:0;padding-right:20px}
.ovs-root[dir="rtl"] .ovs-clause li::before{left:auto;right:4px}
.ovs-root[dir="rtl"] .dtr{font-family:var(--ovs-sans)}
.ovs-root[dir="rtl"] .dtr-field{transform:scaleX(-1)}
.ovs-root[dir="rtl"] .dtr-copy{padding:clamp(22px,3cqw,44px) var(--dtr-pad) clamp(24px,3.2cqw,48px) clamp(14px,1.8cqw,28px)}
.ovs-root[dir="rtl"] .dtr-title{line-height:1.08;letter-spacing:0 !important;font-weight:800;transform-origin:100% 100%}
.ovs-root[dir="rtl"] .dtr-eyebrow{font-size:.34em;line-height:1.25;letter-spacing:0 !important;margin:0 .02em .28em 0;transform-origin:100% 50%;font-weight:700;opacity:.92}
.ovs-root[dir="rtl"] .dtr-line{clip-path:inset(-30% -20% -28% -400%);padding-bottom:.1em;margin-bottom:-.1em}
.ovs-root[dir="rtl"] .dtr-line>span{transform-origin:100% 50%}
.ovs-root[dir="rtl"] .dtr-intro{line-height:1.7;font-size:clamp(14.5px,1.2cqw,17.5px)}
.ovs-root[dir="rtl"] .dtr-cta{padding:0 20px 0 18px;letter-spacing:0 !important;text-transform:none;font-size:14px;font-weight:700}
.ovs-root[dir="rtl"] .dtr-cta::before{clip-path:inset(0 0 0 100%)}
.ovs-root[dir="rtl"] .dtr-cta:focus-visible::before{clip-path:inset(0 0 0 0)}
.ovs-root[dir="rtl"] .dtr-cta-arrow{transform:scaleX(-1)}
.ovs-root[dir="rtl"] .dtr-wall{padding:10px clamp(12px,1.4cqw,20px) 10px var(--dtr-pad)}
.ovs-root[dir="rtl"] .dtr-chip{left:auto;right:10px}
.ovs-root[dir="rtl"] .dtr-card{--dtr-cr:0px;--dtr-cl:calc(100% - var(--dtr-cw))}
.ovs-root[dir="rtl"] .dtr-col:first-child .dtr-chip{right:auto;left:10px}
.ovs-root[dir="rtl"] .dtr-col:first-child .dtr-card{--dtr-cl:0px;--dtr-cr:calc(100% - var(--dtr-cw))}
.ovs-root[dir="rtl"] .dtr-strip{direction:ltr}
.ovs-root[dir="rtl"] .dtr-strip .dtr-card{direction:rtl}
.ovs-root[dir="rtl"] .dtr-strip .dtr-chip{left:auto;right:10px}
.ovs-root[dir="rtl"] .dtr-chip,.ovs-root[dir="rtl"] .dtr-name,.ovs-root[dir="rtl"] .dtr-roleline,.ovs-root[dir="rtl"] .dtr-bio,.ovs-root[dir="rtl"] .dtr-plate,.ovs-root[dir="rtl"] .dtr-plate em,.ovs-root[dir="rtl"] .dtr-pause{letter-spacing:0 !important;text-transform:none}
.ovs-root[dir="rtl"] .dtr-pause{right:auto;left:var(--dtr-pad)}
.ovs-root[dir="rtl"] .dtr[data-mode="strip"] .dtr-copy{padding:16px clamp(16px,5vw,24px) 26px}
.ovs-root[dir="rtl"] .dtr[data-mode="strip"] .dtr-pause{left:auto;margin-left:0;margin-inline-start:auto}
.ovs-root[dir="rtl"] .dtr-panel a span{transform:scaleX(-1)}
@media (hover:hover) and (pointer:fine){.ovs-root[dir="rtl"] .dtr-cta:hover::before{clip-path:inset(0 0 0 0)}.ovs-root[dir="rtl"] .dtr-cta:hover .dtr-cta-arrow{transform:scaleX(-1) translateX(4px)}.ovs-root[dir="rtl"] .dtr-panel a:hover span{transform:scaleX(-1) translate(2px,-2px)}}
@media (max-width:820px){.ovs-root[dir="rtl"] .ovs-card-metric{text-align:right;align-items:flex-start}}
@media (max-width:560px){.ovs-root[dir="rtl"] .ovs-acc-item p{padding-left:0}}
`

// The canopy photo: looking up through plane trees into a gap of sky. Adobe Stock
// #303147850 (free collection), licensed through the owner's Adobe account,
// cropped, graded toward summer green and encoded as AVIF (1600 x 900).
// Pass your own with the `photo` prop.
