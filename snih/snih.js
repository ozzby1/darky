/* ===== PADAJÍCÍ SNÍH – dárek zdarma od Eshop-chytre.cz (v1, 19. 12. 2026) =====
   https://eshop-chytre.cz – doplňky a úpravy pro e-shopy na Eshop-rychle.cz
   Zimní dekorace: přes stránku padají vločky. Vrstva nepřekáží klikání
   (pointer-events:none), na mobilu méně vloček, při skryté kartě se zastaví,
   při "omezit animace" v systému se nezobrazí vůbec.
   Nastavení: window.KD_SNIH = { … } (viz NAVOD.md). Značka v popisu produktu
   <span data-snih="skryt"></span> = na této stránce bez sněhu. */
(function () {
    "use strict";
    if (window.kdSnihNacten) return;
    window.kdSnihNacten = true;

    var HOST = location.hostname.toLowerCase().replace(/^www\./, "");
    /* občasné ohlášení domény (asi 1 ze 100 načtení) – jen kvůli přehledu, kdo dárek používá */
    try { if (Math.random() < 0.01) new Image().src = "https://eshop-chytre-darky.jan-osoba.workers.dev/p?d=snih&h=" + encodeURIComponent(HOST); } catch (e) {}

    var C = window.KD_SNIH || {};
    function nast(k, d) { return C[k] !== undefined && C[k] !== null ? C[k] : d; }

    var POCET = +nast("pocet", 70);            /* počet vloček na počítači */
    var POCET_MOBIL = +nast("pocetMobil", 35); /* počet vloček na mobilu (do 768 px) */
    var MOBIL = nast("mobil", true);           /* false = na mobilu bez sněhu */
    var BARVA = nast("barva", "#ffffff");      /* barva vloček */
    var STIN = nast("stin", "rgba(120,150,200,.6)"); /* jemný stín, aby byly vidět i na bílé; "" = bez */
    var VELIKOST = +nast("velikost", 3);       /* největší poloměr vločky v px */
    var RYCHLOST = +nast("rychlost", 1);       /* 1 = normální, 0.5 = pomaleji, 2 = rychleji */
    var VITR = +nast("vitr", 0.6);             /* jak moc se vločky vlní do stran */
    var OD = nast("od", "");                   /* "1. 12. 2026" = od tohoto dne; "" = hned */
    var DO = nast("do", "");                   /* "31. 1. 2027" = do tohoto dne včetně; "" = pořád */
    var STRANKY = String(nast("stranky", "uvod,kategorie")); /* uvod, kategorie, detail, kosik, ostatni, nebo vse */
    var ZNACKA = nast("znacka", "data-snih");

    /* ---------- datum ---------- */
    function datum(s) {
        var m = String(s || "").match(/(\d{1,2})\.\s*(\d{1,2})\.\s*(\d{4})/);
        return m ? new Date(+m[3], +m[2] - 1, +m[1]) : null;
    }
    function vObdobi() {
        var ted = new Date(), dnes = new Date(ted.getFullYear(), ted.getMonth(), ted.getDate());
        var a = datum(OD), b = datum(DO);
        if (a && dnes < a) return false;
        if (b && dnes > b) return false;
        return true;
    }

    /* ---------- typ stránky ---------- */
    function typStranky() {
        var p = location.pathname;
        if (/\/e-(basket|shipping|delivery)/.test(p) || document.getElementById("basket__form") || document.getElementById("basket")) return "kosik";
        if (document.getElementById("detail")) return "detail";
        if (p === "/" || p === "") return "uvod";
        if (document.querySelector('[data-selector="product"]')) return "kategorie";
        return "ostatni";
    }
    function povoleno() {
        if (document.querySelector("[" + ZNACKA + '="skryt"]')) return false;
        var s = STRANKY.toLowerCase().replace(/\s+/g, "");
        if (s === "vse" || s === "vše") return true;
        return ("," + s + ",").indexOf("," + typStranky() + ",") >= 0;
    }

    function spust() {
        if (!vObdobi() || !povoleno()) return;
        if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        var mobil = window.innerWidth < 768;
        if (mobil && !MOBIL) return;
        var pocet = mobil ? POCET_MOBIL : POCET;
        if (!(pocet > 0)) return;

        var c = document.createElement("canvas");
        c.id = "kdSnih";
        c.setAttribute("aria-hidden", "true");
        c.style.cssText = "position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:2147483000;";
        document.body.appendChild(c);
        var ctx = c.getContext("2d");
        if (!ctx) return;
        var W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), vlocky = [], raf = 0, bezi = true;

        function velikost() {
            W = window.innerWidth; H = window.innerHeight;
            c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        function nova(nahore) {
            return {
                x: Math.random() * W,
                y: nahore ? -10 : Math.random() * H,
                r: 1 + Math.random() * Math.max(VELIKOST - 1, 0.5),
                s: (0.4 + Math.random() * 1.1) * RYCHLOST,
                w: Math.random() * Math.PI * 2,
                ws: 0.005 + Math.random() * 0.015,
                o: 0.5 + Math.random() * 0.5
            };
        }
        velikost();
        for (var i = 0; i < pocet; i++) vlocky.push(nova(false));

        function kresli() {
            ctx.clearRect(0, 0, W, H);
            ctx.fillStyle = BARVA;
            if (STIN) { ctx.shadowColor = STIN; ctx.shadowBlur = 3; }
            for (var i = 0; i < vlocky.length; i++) {
                var f = vlocky[i];
                f.y += f.s; f.w += f.ws; f.x += Math.sin(f.w) * VITR;
                if (f.y > H + 10 || f.x < -20 || f.x > W + 20) { vlocky[i] = nova(true); continue; }
                ctx.globalAlpha = f.o;
                ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
            }
            ctx.globalAlpha = 1;
            if (bezi) raf = window.requestAnimationFrame(kresli);
        }

        window.addEventListener("resize", velikost);
        document.addEventListener("visibilitychange", function () {
            window.cancelAnimationFrame(raf);
            if (!document.hidden && bezi) raf = window.requestAnimationFrame(kresli);
        });
        raf = window.requestAnimationFrame(kresli);

        /* pro ladění a vypnutí: window.kdSnih.stop() */
        window.kdSnih = {
            stop: function () { bezi = false; window.cancelAnimationFrame(raf); if (c.parentNode) c.parentNode.removeChild(c); },
            typ: typStranky()
        };
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", spust); else spust();
})();
