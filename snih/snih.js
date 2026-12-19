/* ===== PADAJÍCÍ SNÍH – dárek zdarma od Eshop-chytre.cz (v4, 19. 12. 2026) =====
   Jediné, co tento kód dělá: kreslí přes stránku padající vločky.
   Nic nikam neposílá, nic dalšího nenačítá, nic neukládá.
   Vločky nepřekáží klikání (pointer-events:none). Na mobilu je jich méně,
   při skryté kartě se animace zastaví, při "omezit animace" v systému se nezobrazí.
   Na jedné stránce vypnete značkou <span data-snih="skryt"></span> v popisu.
   https://eshop-chytre.cz */
(function () {
    "use strict";

    /* Výchozí nastavení. E-shop je přepíše v window.KD_SNIH = { … }; */
    var NASTAVENI = {
        pocet: 70,                       /* počet vloček na počítači */
        pocetMobil: 35,                  /* počet vloček na mobilu (do 768 px) */
        mobil: true,                     /* false = na mobilu bez sněhu */
        stranky: "vse",                  /* vse, nebo jen některé: uvod, kategorie, detail, kosik, ostatni */
        od: "",                          /* např. "1. 12. 2026" = sněží od tohoto dne; "" = hned */
        do: "",                          /* do tohoto dne včetně; "" = pořád */
        barva: "#ffffff",                /* barva vloček */
        stin: "rgba(120,150,200,.6)",    /* jemný stín, aby byly vidět i na bílé; "" = bez */
        velikost: 3,                     /* největší poloměr vločky v px */
        rychlost: 1,                     /* 1 = normálně, 0.5 = pomaleji, 2 = rychleji */
        vitr: 0.6                        /* vlnění do stran, 0 = padají rovně */
    };
    if (window.kdSnihNacten) return;
    window.kdSnihNacten = true;
    var N = NASTAVENI, V = window.KD_SNIH || {};
    for (var k in V) if (Object.prototype.hasOwnProperty.call(V, k) && V[k] !== undefined && V[k] !== null) N[k] = V[k];

    function datum(s) {
        var m = String(s || "").match(/(\d{1,2})\.\s*(\d{1,2})\.\s*(\d{4})/);
        return m ? new Date(+m[3], +m[2] - 1, +m[1]) : null;
    }
    function vObdobi() {
        var t = new Date(), dnes = new Date(t.getFullYear(), t.getMonth(), t.getDate());
        var a = datum(N.od), b = datum(N.do);
        return !(a && dnes < a) && !(b && dnes > b);
    }
    function typStranky() {
        var p = location.pathname;
        if (/\/e-(basket|shipping|delivery)/.test(p) || document.getElementById("basket__form") || document.getElementById("basket")) return "kosik";
        if (document.getElementById("detail")) return "detail";
        if (p === "/" || p === "") return "uvod";
        if (document.querySelector('[data-selector="product"]')) return "kategorie";
        return "ostatni";
    }
    function povoleno() {
        if (document.querySelector('[data-snih="skryt"]')) return false;
        var s = String(N.stranky).toLowerCase().replace(/\s+/g, "");
        if (s === "vse" || s === "vše") return true;
        return ("," + s + ",").indexOf("," + typStranky() + ",") >= 0;
    }

    function spust() {
        if (!vObdobi() || !povoleno()) return;
        if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        var mobil = window.innerWidth < 768;
        if (mobil && !N.mobil) return;
        var pocet = mobil ? N.pocetMobil : N.pocet;
        if (!(pocet > 0)) return;

        var c = document.createElement("canvas");
        c.id = "kdSnih";
        c.setAttribute("aria-hidden", "true");
        c.style.cssText = "position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:2147483000;";
        document.body.appendChild(c);
        var ctx = c.getContext("2d");
        if (!ctx) return;
        var W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), vlocky = [], raf = 0;

        function velikost() {
            W = window.innerWidth; H = window.innerHeight;
            c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        function nova(nahore) {
            return {
                x: Math.random() * W,
                y: nahore ? -10 : Math.random() * H,
                r: 1 + Math.random() * Math.max(N.velikost - 1, 0.5),
                s: (0.4 + Math.random() * 1.1) * N.rychlost,
                w: Math.random() * Math.PI * 2,
                ws: 0.005 + Math.random() * 0.015,
                o: 0.5 + Math.random() * 0.5
            };
        }
        velikost();
        for (var i = 0; i < pocet; i++) vlocky.push(nova(false));

        function kresli() {
            ctx.clearRect(0, 0, W, H);
            ctx.fillStyle = N.barva;
            if (N.stin) { ctx.shadowColor = N.stin; ctx.shadowBlur = 3; }
            for (var i = 0; i < vlocky.length; i++) {
                var f = vlocky[i];
                f.y += f.s; f.w += f.ws; f.x += Math.sin(f.w) * N.vitr;
                if (f.y > H + 10 || f.x < -20 || f.x > W + 20) { vlocky[i] = nova(true); continue; }
                ctx.globalAlpha = f.o;
                ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
            }
            ctx.globalAlpha = 1;
            raf = window.requestAnimationFrame(kresli);
        }

        window.addEventListener("resize", velikost);
        document.addEventListener("visibilitychange", function () {
            window.cancelAnimationFrame(raf);
            if (!document.hidden) raf = window.requestAnimationFrame(kresli);
        });
        raf = window.requestAnimationFrame(kresli);
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", spust); else spust();
})();
