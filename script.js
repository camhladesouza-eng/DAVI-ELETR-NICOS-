
:root{
  --navy:#071a33; --navy2:#0b2749; --navy3:#10345f;
  --gold:#d9a441; --gold2:#f0c268; --gold-ink:#2a1c04;
  --bg:#f4f6f9; --surface:#ffffff; --surface2:#eaf0f7;
  --ink:#0c1c30; --muted:#52657c; --line:#dbe4ef;
  --wa:#1faa55; --wa-dark:#128c46;
  --radius:20px;
  --shadow:0 18px 44px rgba(7,26,51,.13);
}
@media (prefers-color-scheme: dark){
  :root{
    --bg:#050f1f; --surface:#0b1f3a; --surface2:#0e2748;
    --ink:#eef4fc; --muted:#a9bdd3; --line:#1d3a5f;
    --shadow:0 18px 44px rgba(0,0,0,.42);
  }
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{
  margin:0; background:var(--bg); color:var(--ink);
  font-family:"Manrope",system-ui,-apple-system,"Segoe UI",sans-serif;
  font-size:16.5px; line-height:1.55; -webkit-font-smoothing:antialiased;
  padding-bottom:calc(84px + max(env(safe-area-inset-bottom,0px), var(--bottom-padding,0px)));
}
h1,h2,h3{font-family:"Sora","Manrope",sans-serif; line-height:1.12; margin:0; letter-spacing:-.02em}
p{margin:0}
a{color:inherit}
img{display:block; max-width:100%}
.wrap{width:min(1160px,100% - 40px); margin-inline:auto}
@media(max-width:560px){.wrap{width:calc(100% - 32px)}}

/* ---------- top bar ---------- */
.topbar{
  position:sticky; top:0; z-index:40;
  background:rgba(7,26,51,.94); backdrop-filter:blur(10px);
  border-bottom:1px solid rgba(217,164,65,.35); color:#fff;
}
.topbar-in{display:flex; align-items:center; gap:14px; padding:10px 0}
.brand{display:flex; align-items:center; gap:11px; text-decoration:none; min-height:44px}
.brand-mark{flex:0 0 auto}
.brand-name{font-family:"Sora",sans-serif; font-weight:800; font-size:1.08rem; line-height:1.05}
.brand-name em{font-style:normal; color:var(--gold2)}
.brand-sub{font-size:.72rem; font-weight:700; letter-spacing:.14em; text-transform:uppercase; color:#b9cbe2}
.top-nav{display:flex; gap:4px; margin-left:auto}
.top-nav a{
  text-decoration:none; font-weight:700; font-size:.92rem; color:#dbe7f5;
  padding:10px 12px; border-radius:999px; min-height:40px; display:inline-flex; align-items:center;
}
.top-nav a:hover{background:rgba(255,255,255,.09); color:#fff}
@media(max-width:760px){.top-nav{display:none}}
.btn{
  display:inline-flex; align-items:center; justify-content:center; gap:9px;
  min-height:52px; padding:13px 24px; border-radius:999px; border:0; cursor:pointer;
  font-family:"Manrope",sans-serif; font-weight:800; font-size:1rem; text-decoration:none;
  transition:transform .15s ease, background .15s ease, box-shadow .15s ease;
}
.btn:active{transform:scale(.98)}
.btn-wa{background:var(--wa); color:#fff; box-shadow:0 10px 26px rgba(31,170,85,.35)}
.btn-wa:hover{background:var(--wa-dark)}
.btn-gold{background:linear-gradient(135deg,var(--gold2),var(--gold)); color:var(--gold-ink); box-shadow:0 10px 26px rgba(217,164,65,.35)}
.btn-ghost{background:transparent; color:#fff; border:1.5px solid rgba(255,255,255,.45)}
.btn-ghost:hover{border-color:#fff; background:rgba(255,255,255,.08)}
.btn-sm{min-height:46px; padding:10px 18px; font-size:.94rem}
.top-wa{margin-left:auto}
@media(min-width:761px){.top-wa{margin-left:10px}}
@media(max-width:420px){.top-wa{padding:10px 14px} .brand-sub{display:none}}

/* ---------- hero ---------- */
.hero{
  position:relative; overflow:hidden; color:#fff;
  background:
    radial-gradient(720px 420px at 88% -10%, rgba(217,164,65,.28), transparent 62%),
    radial-gradient(640px 520px at -12% 110%, rgba(36,96,170,.5), transparent 60%),
    linear-gradient(150deg,var(--navy3) 0%,var(--navy) 58%);
}
.hero::after{
  content:""; position:absolute; inset:auto -10% -46% auto; width:520px; height:520px;
  border:1.5px solid rgba(217,164,65,.22); border-radius:50%; pointer-events:none;
}
.hero-in{
  position:relative; z-index:1; display:grid; gap:36px;
  grid-template-columns:1.05fr .95fr; align-items:center;
  padding:56px 0 64px;
}
@media(max-width:900px){.hero-in{grid-template-columns:1fr; padding:38px 0 48px; gap:30px}}
.pill{
  display:inline-flex; align-items:center; gap:8px; padding:7px 14px; border-radius:999px;
  background:rgba(217,164,65,.16); border:1px solid rgba(217,164,65,.5);
  color:var(--gold2); font-weight:800; font-size:.82rem; letter-spacing:.06em; text-transform:uppercase;
}
.hero h1{font-size:clamp(2.05rem,5.4vw,3.45rem); font-weight:800; margin:18px 0 16px}
.hero h1 .gold{color:var(--gold2)}
.hero-lead{font-size:clamp(1.02rem,2.4vw,1.18rem); color:#cfdfF2; color:#cfdff2; max-width:34rem}
.hero-ctas{display:flex; flex-wrap:wrap; gap:12px; margin:26px 0 22px}
.hero-ctas .btn{flex:1 1 auto}
@media(min-width:561px){.hero-ctas .btn{flex:0 1 auto}}
.trust{display:flex; flex-wrap:wrap; gap:8px 20px; padding:0; margin:0; list-style:none}
.trust li{display:flex; align-items:center; gap:7px; font-weight:700; font-size:.92rem; color:#e6eef9}
.trust svg{color:var(--gold2); flex:0 0 auto}
.pay-note{
  display:flex; align-items:flex-start; gap:11px; margin-top:22px; max-width:34rem;
  padding:15px 18px; border-radius:16px;
  background:rgba(217,164,65,.14); border:1.5px solid rgba(240,194,104,.75);
  color:#fff; font-weight:800; font-size:1rem; line-height:1.45;
}
.pay-note svg{color:var(--gold2); flex:0 0 auto; margin-top:2px}
.pay-note strong{color:var(--gold2)}
.hero-media{position:relative}
.hero-media .main-img{
  width:100%; aspect-ratio:4/3; object-fit:cover; border-radius:26px;
  border:1px solid rgba(255,255,255,.22); box-shadow:0 30px 70px rgba(0,0,0,.45);
}
.hero-chip{
  position:absolute; left:16px; bottom:16px; display:flex; align-items:center; gap:12px;
  background:rgba(7,26,51,.92); border:1px solid rgba(217,164,65,.55);
  border-radius:16px; padding:12px 16px; backdrop-filter:blur(6px);
}
.hero-chip b{font-family:"Sora",sans-serif; font-size:1.35rem; color:var(--gold2); line-height:1}
.hero-chip span{font-size:.82rem; font-weight:700; color:#dbe7f5; line-height:1.3}
.hero-phone{
  position:absolute; right:-8px; top:-22px; width:34%; max-width:210px;
  border-radius:18px; border:1px solid rgba(255,255,255,.35);
  box-shadow:0 24px 50px rgba(0,0,0,.5); transform:rotate(3deg);
}
@media(max-width:900px){.hero-phone{top:-16px; right:2px}}
@media(max-width:460px){.hero-phone{display:none}}

/* ---------- sections ---------- */
section{padding:58px 0}
@media(max-width:640px){section{padding:42px 0}}
.sec-head{max-width:42rem; margin-bottom:28px}
.sec-kicker{
  font-weight:800; font-size:.8rem; letter-spacing:.16em; text-transform:uppercase;
  color:var(--gold); margin-bottom:10px; display:flex; align-items:center; gap:10px;
}
.sec-kicker::before{content:""; width:26px; height:2.5px; background:var(--gold); border-radius:2px}
.sec-head h2{font-size:clamp(1.65rem,4.4vw,2.35rem); font-weight:800}
.sec-head p{color:var(--muted); margin-top:10px; font-size:1.03rem}

/* categorias */
.cat-grid{display:grid; grid-template-columns:repeat(3,1fr); gap:14px}
@media(max-width:900px){.cat-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:460px){.cat-grid{grid-template-columns:1fr 1fr; gap:10px}}
.cat{
  display:flex; flex-direction:column; gap:6px; text-align:left; cursor:pointer;
  background:var(--surface); border:1px solid var(--line); border-radius:var(--radius);
  padding:20px; font-family:inherit; color:inherit; min-height:44px;
  transition:border-color .15s ease, transform .15s ease, box-shadow .15s ease;
}
.cat:hover{border-color:var(--gold); transform:translateY(-2px); box-shadow:var(--shadow)}
.cat-ico{
  width:48px; height:48px; border-radius:14px; display:grid; place-items:center;
  background:linear-gradient(145deg,var(--navy3),var(--navy)); color:var(--gold2); margin-bottom:6px;
}
.cat b{font-family:"Sora",sans-serif; font-size:1.06rem}
.cat span{color:var(--muted); font-size:.9rem; line-height:1.45}
.cat .go{margin-top:auto; padding-top:8px; font-weight:800; font-size:.88rem; color:var(--gold)}
@media(prefers-color-scheme:dark){.cat .go{color:var(--gold2)}}
@media(max-width:460px){.cat{padding:16px} .cat span{font-size:.84rem}}

/* destaques */
.destaques{background:var(--surface2)}
@media(prefers-color-scheme:dark){.destaques{background:#081a31}}
.filters{display:flex; flex-wrap:wrap; gap:9px; margin-bottom:24px}
.chip{
  min-height:44px; padding:10px 18px; border-radius:999px; cursor:pointer;
  border:1.5px solid var(--line); background:var(--surface); color:var(--ink);
  font-family:inherit; font-weight:800; font-size:.93rem;
  transition:all .15s ease;
}
.chip:hover{border-color:var(--gold)}
.chip[aria-pressed="true"]{background:var(--navy); border-color:var(--navy); color:#fff}
.chip[aria-pressed="true"] .dot{background:var(--gold2)}
.prod-grid{display:grid; grid-template-columns:repeat(3,1fr); gap:18px}
@media(max-width:980px){.prod-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:600px){.prod-grid{grid-template-columns:1fr}}
.prod{
  display:flex; flex-direction:column; overflow:hidden;
  background:var(--surface); border:1px solid var(--line); border-radius:24px;
  transition:transform .18s ease, box-shadow .18s ease, border-color .18s ease;
}
.prod:hover{transform:translateY(-3px); box-shadow:var(--shadow); border-color:var(--gold)}
.prod[hidden]{display:none}
.prod-img{position:relative; background:#fff}
.prod-img img{width:100%; aspect-ratio:4/3; object-fit:cover}
.prod-img.contain img{object-fit:contain; padding:14px; aspect-ratio:4/3}
.prod-tag{
  position:absolute; top:14px; left:14px; padding:6px 12px; border-radius:999px;
  background:rgba(7,26,51,.92); color:var(--gold2);
  font-size:.74rem; font-weight:800; letter-spacing:.08em; text-transform:uppercase;
}
.prod-body{display:flex; flex-direction:column; gap:8px; padding:20px; flex:1}
.prod-body h3{font-size:1.22rem; font-weight:700}
.prod-body p{color:var(--muted); font-size:.96rem}
.prod-note{
  display:flex; align-items:center; gap:7px; font-size:.86rem; font-weight:700; color:var(--muted);
}
.prod-note svg{color:var(--gold); flex:0 0 auto}
.prod-cta{margin-top:auto; padding-top:12px}
.prod-cta .btn{width:100%}
.aviso{
  margin-top:22px; padding:16px 20px; border-radius:16px;
  background:var(--surface); border:1px dashed var(--gold);
  color:var(--muted); font-size:.95rem;
}
.aviso b{color:var(--ink)}

/* beneficios */
.bene-grid{display:grid; grid-template-columns:repeat(3,1fr); gap:14px}
@media(max-width:1020px){.bene-grid{grid-template-columns:repeat(3,1fr)}}
.bene.pay{border-color:var(--gold); background:linear-gradient(150deg,rgba(217,164,65,.16),var(--surface) 62%)}
.bene.pay b{color:var(--ink)}
@media(max-width:640px){.bene-grid{grid-template-columns:1fr 1fr}}
@media(max-width:400px){.bene-grid{grid-template-columns:1fr}}
.bene{
  background:var(--surface); border:1px solid var(--line); border-radius:var(--radius);
  padding:22px 18px;
}
.bene-ico{
  width:46px; height:46px; border-radius:50%; display:grid; place-items:center; margin-bottom:12px;
  background:rgba(217,164,65,.16); color:var(--gold);
}
.bene b{font-family:"Sora",sans-serif; display:block; font-size:1rem; margin-bottom:5px}
.bene span{color:var(--muted); font-size:.9rem; line-height:1.5}

/* como comprar */
.como{background:linear-gradient(155deg,var(--navy3),var(--navy) 62%); color:#fff}
.como .sec-head p{color:#b9cbe2}
.steps{
  position:relative; display:grid; grid-template-columns:repeat(3,1fr); gap:16px;
  margin-top:34px;
}
@media(max-width:820px){.steps{grid-template-columns:1fr; gap:14px; margin-top:8px; padding-left:42px}}
.step{
  position:relative; z-index:1; cursor:pointer;
  border:1px solid rgba(255,255,255,.16); border-radius:22px; padding:42px 24px 26px;
  background:rgba(255,255,255,.045);
  transition:transform .45s cubic-bezier(.22,.8,.3,1), background .45s ease,
    border-color .45s ease, box-shadow .45s ease, opacity .45s ease;
}
@media(max-width:820px){.step{padding:24px 20px}}
.step-num{
  position:absolute; left:50%; top:0; z-index:3;
  transform:translate(-50%,-50%);
  width:56px; height:56px; border-radius:50%;
  display:grid; place-items:center;
  font-family:"Sora",sans-serif; font-weight:800; font-size:1.02rem; line-height:1;
  letter-spacing:.04em; color:var(--gold2);
  background:linear-gradient(150deg,var(--navy3),var(--navy));
  border:2px solid rgba(240,194,104,.45);
  box-shadow:0 10px 26px rgba(0,0,0,.38);
  transition:transform .45s cubic-bezier(.34,1.56,.64,1), background .45s ease,
    color .45s ease, border-color .45s ease, box-shadow .45s ease;
}
@media(max-width:820px){.step-num{left:-21px; top:40px; width:50px; height:50px; font-size:.95rem}}

/* trilhinha ligando os passos */
.trail-svg{
  position:absolute; inset:0; z-index:2; overflow:visible; pointer-events:none;
}
.trail-base{fill:none; stroke:rgba(255,255,255,.28); stroke-width:3; stroke-linecap:round; stroke-dasharray:1 9}
.trail-fill{
  fill:none; stroke:var(--gold2); stroke-width:3.5; stroke-linecap:round;
  filter:drop-shadow(0 0 6px rgba(240,194,104,.85));
}
.trail-dot{
  position:absolute; left:0; top:0; z-index:4; width:18px; height:18px; border-radius:50%;
  pointer-events:none; opacity:0;
  background:radial-gradient(circle at 35% 32%, #fff6dd 0%, var(--gold2) 42%, var(--gold) 100%);
  box-shadow:0 0 0 5px rgba(240,194,104,.22), 0 0 22px 7px rgba(240,194,104,.75);
  will-change:transform,opacity;
}
.trail-dot::after{
  content:""; position:absolute; inset:-9px; border-radius:50%;
  border:2px solid rgba(240,194,104,.65);
  animation:trailPing 1.5s ease-out infinite;
}
@keyframes trailPing{
  0%{transform:scale(.55); opacity:.95}
  70%{transform:scale(1.25); opacity:0}
  100%{transform:scale(1.25); opacity:0}
}
/* passo da vez aceso; os já visitados ficam dourados */
.step.active{
  transform:translateY(-6px);
  background:rgba(240,194,104,.13);
  border-color:rgba(240,194,104,.9);
  box-shadow:0 22px 48px rgba(0,0,0,.38), 0 0 0 1px rgba(240,194,104,.35), 0 0 34px rgba(217,164,65,.28);
}
.step.active .step-num{
  transform:translate(-50%,-50%) scale(1.18);
  background:linear-gradient(140deg,var(--gold2),var(--gold));
  color:var(--gold-ink); border-color:#ffe3a1;
  box-shadow:0 0 0 7px rgba(240,194,104,.2), 0 14px 32px rgba(217,164,65,.5);
}
.step.done{border-color:rgba(240,194,104,.5)}
.step.done .step-num{
  background:linear-gradient(140deg,rgba(240,194,104,.92),rgba(217,164,65,.92));
  color:var(--gold-ink); border-color:rgba(255,227,161,.9);
}
.step.active h3{color:var(--gold2)}
.step h3{transition:color .45s ease}
.step h3{font-size:1.18rem; margin-bottom:8px}
.step p{color:#c7d7ec; font-size:.97rem}
.step a{color:var(--gold2); font-weight:800}
.step .step-pay{
  margin-top:14px; padding:13px 15px; border-radius:13px;
  background:rgba(217,164,65,.15); border:1.5px solid rgba(240,194,104,.7);
  color:#fff; font-weight:800;
}
.step .step-pay strong{color:var(--gold2)}

/* cta final */
.cta-final{text-align:center}
.cta-box{
  position:relative; overflow:hidden; border-radius:30px; padding:52px 28px; color:#fff;
  background:
    radial-gradient(520px 300px at 50% -20%, rgba(217,164,65,.34), transparent 65%),
    linear-gradient(150deg,var(--navy3),var(--navy) 65%);
  border:1px solid rgba(217,164,65,.4);
}
.cta-box h2{font-size:clamp(1.7rem,4.6vw,2.5rem); font-weight:800; max-width:34rem; margin-inline:auto}
.cta-box h2 .gold{color:var(--gold2)}
.cta-box p{color:#cfdff2; max-width:36rem; margin:14px auto 28px}
.cta-btns{display:flex; flex-wrap:wrap; gap:12px; justify-content:center}
.cta-btns .btn{min-width:min(300px,100%)}
.cta-phone{margin-top:20px; font-weight:800; color:#fff; font-size:1.05rem}
.cta-phone a{color:var(--gold2); text-decoration:none; padding:6px 2px; display:inline-block}

footer{padding:34px 0 10px; color:var(--muted); font-size:.92rem}
.foot-in{display:flex; flex-wrap:wrap; gap:10px 28px; align-items:center; justify-content:space-between;
  border-top:1px solid var(--line); padding-top:24px}
.foot-in a{font-weight:800; color:var(--ink); text-decoration:none; padding:8px 0; display:inline-block}

/* floating whatsapp */
.float-wa{
  position:fixed; right:16px; z-index:50;
  bottom:calc(16px + max(env(safe-area-inset-bottom,0px), var(--bottom-padding,0px)));
  display:inline-flex; align-items:center; gap:10px;
  background:var(--wa); color:#fff; text-decoration:none; font-weight:800;
  min-height:56px; padding:14px 22px; border-radius:999px;
  box-shadow:0 16px 38px rgba(18,140,70,.45);
}
.float-wa:active{transform:scale(.97)}
@media(max-width:420px){.float-wa{padding:14px 18px}}

/* ---------- movimento / vida ---------- */
@keyframes fadeUp{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:translateY(0)}}
@keyframes floaty{0%,100%{transform:rotate(3deg) translateY(0)}50%{transform:rotate(2deg) translateY(-12px)}}
@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
@keyframes glowMove{0%,100%{transform:translate(0,0) scale(1);opacity:.75}50%{transform:translate(-46px,34px) scale(1.14);opacity:1}}
@keyframes ringPulse{0%{box-shadow:0 16px 38px rgba(18,140,70,.45),0 0 0 0 rgba(31,170,85,.5)}70%{box-shadow:0 16px 38px rgba(18,140,70,.45),0 0 0 17px rgba(31,170,85,0)}100%{box-shadow:0 16px 38px rgba(18,140,70,.45),0 0 0 0 rgba(31,170,85,0)}}
@keyframes tickerMove{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes popIn{from{opacity:0;transform:translateY(18px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}
@keyframes shineSweep{0%{transform:translateX(-130%) skewX(-18deg)}100%{transform:translateX(240%) skewX(-18deg)}}
@keyframes starPop{0%{transform:scale(.4) rotate(-14deg);opacity:0}70%{transform:scale(1.25) rotate(4deg)}100%{transform:scale(1) rotate(0);opacity:1}}

/* capa viva */
.hero::before{
  content:""; position:absolute; width:440px; height:440px; right:-90px; top:-170px;
  border-radius:50%; pointer-events:none;
  background:radial-gradient(circle,rgba(240,194,104,.34),rgba(240,194,104,0) 66%);
  animation:glowMove 7s ease-in-out infinite;
}
.hero::after{animation:bob 9s ease-in-out infinite}
.hero-in>div:first-child>*{animation:fadeUp .75s cubic-bezier(.22,.8,.3,1) both}
.hero-in>div:first-child>*:nth-child(1){animation-delay:.05s}
.hero-in>div:first-child>*:nth-child(2){animation-delay:.14s}
.hero-in>div:first-child>*:nth-child(3){animation-delay:.24s}
.hero-in>div:first-child>*:nth-child(4){animation-delay:.34s}
.hero-in>div:first-child>*:nth-child(5){animation-delay:.44s}
.hero-in>div:first-child>*:nth-child(6){animation-delay:.54s}
.hero-media{animation:fadeUp .9s .25s cubic-bezier(.22,.8,.3,1) both}
.hero-phone{animation:floaty 5.2s ease-in-out infinite}
.hero-chip{animation:bob 4.4s ease-in-out infinite}
.trust li svg{transition:transform .25s ease}
.trust li:hover svg{transform:scale(1.3) rotate(-8deg)}
.pay-note{transition:transform .25s ease,box-shadow .25s ease}
.pay-note:hover{transform:translateY(-2px);box-shadow:0 14px 34px rgba(217,164,65,.22)}

/* botoes com brilho */
.btn{position:relative;overflow:hidden;isolation:isolate}
.btn::after{
  content:"";position:absolute;top:0;bottom:0;width:42%;left:0;z-index:1;pointer-events:none;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.38),transparent);
  transform:translateX(-130%) skewX(-18deg);
}
.btn:hover::after,.btn:focus-visible::after{animation:shineSweep .75s ease}
.btn:hover{transform:translateY(-2px)}
.btn:active{transform:scale(.97)}

/* faixa em movimento */
.ticker{
  overflow:hidden;background:linear-gradient(90deg,var(--gold),var(--gold2),var(--gold));
  color:var(--gold-ink);border-block:1px solid rgba(42,28,4,.18);
}
.ticker-track{display:flex;width:max-content;animation:tickerMove 26s linear infinite}
.ticker:hover .ticker-track{animation-play-state:paused}
.ticker-track span{
  display:inline-flex;align-items:center;gap:10px;padding:11px 22px;white-space:nowrap;
  font-family:"Sora",sans-serif;font-weight:800;font-size:.92rem;letter-spacing:.01em;
}
.ticker-track i{font-style:normal;opacity:.65}

/* entrada ao rolar */
.enter{animation:fadeUp .7s cubic-bezier(.22,.8,.3,1) both;animation-delay:var(--d,0ms)}

/* cards interativos */
.cat,.prod,.bene,.step,.testi{will-change:transform}
.cat-ico,.bene-ico{transition:transform .3s cubic-bezier(.34,1.56,.64,1),background .3s ease}
.cat:hover .cat-ico,.cat:active .cat-ico{transform:translateY(-4px) rotate(-6deg) scale(1.08)}
.cat .go{display:inline-block;transition:transform .25s ease}
.cat:hover .go{transform:translateX(5px)}
.cat.in:hover{transform:translateY(-5px)}
.prod-img{overflow:hidden}
.prod-img img{transition:transform .55s cubic-bezier(.22,.8,.3,1)}
.prod:hover .prod-img img,.prod:active .prod-img img{transform:scale(1.07)}
.prod.in:hover{transform:translateY(-6px)}
.prod.pop{animation:popIn .5s cubic-bezier(.22,.8,.3,1) both;animation-delay:var(--d,0ms)}
.chip{transition:transform .18s ease,background .18s ease,color .18s ease,border-color .18s ease}
.chip:hover{transform:translateY(-2px)}
.chip:active{transform:scale(.96)}
.bene{transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease}
.bene.in:hover{transform:translateY(-5px);box-shadow:var(--shadow);border-color:var(--gold)}
.bene:hover .bene-ico{transform:scale(1.12) rotate(-7deg)}
.step.in:hover:not(.active){transform:translateY(-5px);background:rgba(255,255,255,.09);border-color:rgba(240,194,104,.65)}

/* depoimentos */
.depoimentos{background:var(--surface2)}
@media(prefers-color-scheme:dark){.depoimentos{background:#081a31}}
.testi-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
@media(max-width:900px){.testi-grid{grid-template-columns:1fr}}
.testi{
  position:relative;display:flex;flex-direction:column;gap:13px;
  background:var(--surface);border:1px solid var(--line);border-radius:24px;padding:24px;
  transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease;
}
.testi.in:hover{transform:translateY(-6px) rotate(-.4deg);box-shadow:var(--shadow);border-color:var(--gold)}
.testi-badge{
  align-self:flex-start;padding:6px 11px;border-radius:999px;
  background:rgba(217,164,65,.16);border:1px dashed var(--gold);color:var(--ink);
  font-size:.74rem;font-weight:800;line-height:1.35;
}
.stars{display:flex;gap:3px;color:var(--gold);font-size:1.28rem;line-height:1}
.stars span{display:inline-block}
.testi.in .stars span{animation:starPop .45s cubic-bezier(.34,1.56,.64,1) both}
.testi.in .stars span:nth-child(2){animation-delay:.07s}
.testi.in .stars span:nth-child(3){animation-delay:.14s}
.testi.in .stars span:nth-child(4){animation-delay:.21s}
.testi.in .stars span:nth-child(5){animation-delay:.28s}
.testi blockquote{margin:0;font-size:1.02rem;line-height:1.62;color:var(--ink)}
.testi blockquote::before{content:"\201C";color:var(--gold);font-family:"Sora",sans-serif;font-weight:800}
.testi blockquote::after{content:"\201D";color:var(--gold);font-family:"Sora",sans-serif;font-weight:800}
.testi figcaption{margin-top:auto;padding-top:6px;color:var(--muted);font-size:.9rem;font-weight:700}
.testi figcaption b{display:block;color:var(--ink);font-family:"Sora",sans-serif;font-size:.98rem}
.testi-note{margin-top:18px;color:var(--muted);font-size:.92rem}

/* whatsapp flutuante chamando */
.float-wa{animation:ringPulse 2.4s ease-out infinite;transition:transform .2s ease}
.float-wa:hover{transform:translateY(-3px) scale(1.03)}
.float-wa svg{animation:bob 2.4s ease-in-out infinite}
.brand-mark{transition:transform .4s cubic-bezier(.34,1.56,.64,1)}
.brand:hover .brand-mark{transform:rotate(-8deg) scale(1.08)}
.top-nav a{transition:background .2s ease,color .2s ease,transform .2s ease}
.top-nav a:hover{transform:translateY(-1px)}

@media(prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  *,*::before,*::after{transition:none !important;animation:none !important}
  .ticker-track{transform:none}
}
:focus-visible{outline:3px solid var(--gold); outline-offset:2px; border-radius:6px}
