/* Aviso de la app en «Arquería explicada».
   Se muestra una vez al entrar a la sección y no vuelve a salir en 30 días.
   Reutiliza los botones de tienda que ya trae cada página (con su idioma y rutas). */
(function () {
  "use strict";
  var CLAVE = "aj-aviso-app", DIAS = 30;
  var yo = document.currentScript;
  if (/bot|crawl|spider|slurp|lighthouse|preview/i.test(navigator.userAgent)) return;
  if (/[?&]app=0\b/.test(location.search)) return;
  var forzar = /[?&]app=1\b/.test(location.search);
  try {
    var visto = +localStorage.getItem(CLAVE) || 0;
    if (!forzar && Date.now() - visto < DIAS * 864e5) return;
  } catch (e) { if (!forzar) return; }

  var TX = {
    es: { ojo: "Antes de leer", tit: "También tenemos app", sub: "Archery Journal es tu diario de tiro con arco: registra cada flecha en la diana, mide tu postura con la cámara y mira cómo mejora tu promedio.", li: ["Toca la diana y marca con lupa", "Tu postura en cámara lenta", "Tu agrupación y tu promedio"], gratis: "Gratis y sin anuncios · Android y iPhone", ver: "Conocer la app", seguir: "Seguir leyendo", cerrar: "Cerrar", alt: "Pantalla de registro de Archery Journal" },
    en: { ojo: "Before you read", tit: "We also have an app", sub: "Archery Journal is your archery diary: log every arrow on the target, check your form with the camera and watch your average improve.", li: ["Tap the target and mark with a magnifier", "Your form in slow motion", "Your grouping and your average"], gratis: "Free, no ads · Android and iPhone", ver: "See the app", seguir: "Keep reading", cerrar: "Close", alt: "Archery Journal scoring screen" },
    fr: { ojo: "Avant de lire", tit: "Nous avons aussi une app", sub: "Archery Journal est ton carnet de tir à l'arc : note chaque flèche sur la cible, mesure ta posture avec la caméra et regarde ta moyenne progresser.", li: ["Touche la cible et marque avec la loupe", "Ta posture au ralenti", "Ton groupement et ta moyenne"], gratis: "Gratuit et sans publicité · Android et iPhone", ver: "Découvrir l'app", seguir: "Continuer la lecture", cerrar: "Fermer", alt: "Écran de saisie d'Archery Journal" },
    pt: { ojo: "Antes de ler", tit: "Também temos um app", sub: "Archery Journal é o seu diário de tiro com arco: registre cada flecha no alvo, meça sua postura com a câmera e veja sua média melhorar.", li: ["Toque no alvo e marque com a lupa", "Sua postura em câmera lenta", "Seu agrupamento e sua média"], gratis: "Grátis e sem anúncios · Android e iPhone", ver: "Conhecer o app", seguir: "Continuar lendo", cerrar: "Fechar", alt: "Tela de registro do Archery Journal" },
    it: { ojo: "Prima di leggere", tit: "Abbiamo anche un'app", sub: "Archery Journal è il tuo diario di tiro con l'arco: registra ogni freccia sul bersaglio, misura la tua postura con la fotocamera e guarda migliorare la tua media.", li: ["Tocca il bersaglio e segna con la lente", "La tua postura al rallentatore", "Il tuo raggruppamento e la tua media"], gratis: "Gratis e senza pubblicità · Android e iPhone", ver: "Scopri l'app", seguir: "Continua a leggere", cerrar: "Chiudi", alt: "Schermata di registrazione di Archery Journal" }
  };
  var lang = (document.documentElement.lang || "es").slice(0, 2);
  var t = TX[lang] || TX.es;
  var base = yo && yo.src ? yo.src : location.href;
  var rutaImg = new URL("tel-registro-limpio.webp", base).href;
  var rutaLogo = new URL("logo-128.png", base).href;

  var CSS =
    ".aj-av{position:fixed;inset:0;z-index:1000;display:grid;place-items:center;padding:16px;background:rgb(11 31 59/.55);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);animation:aj-av-f .25s ease both}" +
    ".aj-av-c{position:relative;width:min(760px,100%);max-height:calc(100dvh - 32px);overflow:auto;display:grid;grid-template-columns:minmax(0,1fr) 230px;background:#fff;color:var(--texto,#0B1F3B);border-radius:26px;box-shadow:var(--flota,0 30px 60px rgb(0 0 0/.3));animation:aj-av-s .35s cubic-bezier(.3,1.3,.5,1) both}" +
    ".aj-av-t{padding:34px 30px 30px}" +
    ".aj-av-marca{display:flex;align-items:center;gap:10px;margin:0 0 14px;font-weight:800}" +
    ".aj-av-marca img{width:40px;height:40px;border-radius:10px}" +
    ".aj-av-ojo{display:inline-block;margin:0 0 6px;padding:4px 10px;border-radius:99px;background:var(--suave,#DBEAFE);color:var(--azul,#2563EB);font-size:.8rem;font-weight:800;letter-spacing:.02em;text-transform:uppercase}" +
    ".aj-av h2{margin:0 0 8px;font-size:clamp(1.5rem,4vw,2rem);line-height:1.1}" +
    ".aj-av p{margin:0 0 12px;color:var(--texto-2,#44546f);line-height:1.45}" +
    ".aj-av ul{margin:0 0 16px;padding:0;list-style:none;display:grid;gap:6px}" +
    ".aj-av li{display:flex;gap:8px;align-items:center;font-weight:700}" +
    ".aj-av li:before{content:'';flex:none;width:14px;height:14px;border-radius:50%;background:radial-gradient(circle,#fcc93a 0 30%,#e03e32 31% 55%,#2563EB 56%)}" +
    ".aj-av .tiendas{margin:4px 0 6px}" +
    ".aj-av .tiendas .mano,.aj-av .tiendas .toque{display:none}" +
    ".aj-av-gratis{font-size:.88rem;margin:0 0 18px!important}" +
    ".aj-av-acc{display:flex;flex-wrap:wrap;gap:10px;align-items:center}" +
    ".aj-av-acc a,.aj-av-acc button{font:inherit;font-weight:800;border-radius:99px;padding:11px 20px;cursor:pointer;text-decoration:none;border:2px solid var(--azul-osc,#0B1F3B)}" +
    ".aj-av-acc a{background:var(--azul-osc,#0B1F3B);color:#fff}" +
    ".aj-av-acc button{background:#fff;color:var(--azul-osc,#0B1F3B)}" +
    ".aj-av-x{position:absolute;top:12px;right:12px;z-index:2;width:40px;height:40px;border-radius:50%;border:0;background:rgb(255 255 255/.9);color:#0B1F3B;font-size:26px;line-height:1;cursor:pointer;box-shadow:0 1px 4px rgb(0 0 0/.2)}" +
    ".aj-av-img{background:linear-gradient(160deg,#2563EB,#0B1F3B);display:grid;place-items:end center;padding:28px 18px 0;border-radius:0 26px 26px 0;overflow:hidden}" +
    ".aj-av-img img{width:100%;max-width:190px;height:auto;border-radius:24px 24px 0 0;border:6px solid #0B1F3B;border-bottom:0;display:block}" +
    ".aj-av :focus-visible{outline:3px solid #2563EB;outline-offset:3px}" +
    "@media (max-width:640px){.aj-av-c{grid-template-columns:1fr}.aj-av-img{display:none}.aj-av-t{padding:28px 22px 24px}}" +
    "@keyframes aj-av-f{from{opacity:0}}@keyframes aj-av-s{from{opacity:0;transform:translateY(24px) scale(.96)}}" +
    "@media (prefers-reduced-motion:reduce){.aj-av,.aj-av-c{animation:none}}" +
    "html.aj-av-abierto{overflow:hidden}";

  function abrir() {
    var est = document.createElement("style");
    est.textContent = CSS;
    document.head.appendChild(est);

    var nav = document.querySelector(".tabs a:not([aria-current])");
    var hrefApp = nav ? nav.getAttribute("href") : "index.html";
    var tiendas = document.querySelector(".tiendas");

    var fondo = document.createElement("div");
    fondo.className = "aj-av";
    fondo.innerHTML =
      '<div class="aj-av-c" role="dialog" aria-modal="true" aria-labelledby="aj-av-tit" aria-describedby="aj-av-sub">' +
      '<button type="button" class="aj-av-x" aria-label="' + t.cerrar + '">×</button>' +
      '<div class="aj-av-t">' +
      '<p class="aj-av-marca"><img src="' + rutaLogo + '" alt="" width="40" height="40">Archery Journal</p>' +
      '<span class="aj-av-ojo">' + t.ojo + '</span>' +
      '<h2 id="aj-av-tit">' + t.tit + '</h2>' +
      '<p id="aj-av-sub">' + t.sub + '</p>' +
      '<ul>' + t.li.map(function (x) { return "<li>" + x + "</li>"; }).join("") + '</ul>' +
      '<div class="aj-av-ti"></div>' +
      '<p class="aj-av-gratis">' + t.gratis + '</p>' +
      '<div class="aj-av-acc"><a href="' + hrefApp + '">' + t.ver + '</a><button type="button" class="aj-av-seguir">' + t.seguir + '</button></div>' +
      '</div>' +
      '<div class="aj-av-img" aria-hidden="true"><img src="' + rutaImg + '" alt="" width="560" height="1187" decoding="async"></div>' +
      '</div>';
    if (tiendas) fondo.querySelector(".aj-av-ti").appendChild(tiendas.cloneNode(true));

    var antes = document.activeElement;
    var caja = fondo.querySelector(".aj-av-c");
    function cerrar() {
      try { localStorage.setItem(CLAVE, String(Date.now())); } catch (e) {}
      document.removeEventListener("keydown", teclas, true);
      document.documentElement.classList.remove("aj-av-abierto");
      fondo.remove();
      if (antes && antes.focus) antes.focus();
    }
    function teclas(e) {
      if (e.key === "Escape") { e.preventDefault(); cerrar(); return; }
      if (e.key !== "Tab") return;
      var f = caja.querySelectorAll("a[href],button");
      var a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
    fondo.querySelector(".aj-av-x").addEventListener("click", cerrar);
    fondo.querySelector(".aj-av-seguir").addEventListener("click", cerrar);
    fondo.addEventListener("click", function (e) { if (e.target === fondo) cerrar(); });
    // Ir a la app o a una tienda también cuenta como visto.
    caja.querySelectorAll("a[href]").forEach(function (a) {
      a.addEventListener("click", function () { try { localStorage.setItem(CLAVE, String(Date.now())); } catch (e) {} });
    });
    document.addEventListener("keydown", teclas, true);
    document.documentElement.classList.add("aj-av-abierto");
    document.body.appendChild(fondo);
    fondo.querySelector(".aj-av-seguir").focus();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", abrir);
  else abrir();
})();
