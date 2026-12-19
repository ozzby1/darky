# Padající sníh – dárek zdarma

Přes e-shop jemně padají vločky. Nakupování nijak neomezují. Dárek zdarma od [Eshop-chytre.cz](https://eshop-chytre.cz) pro e-shopy na Eshop-rychle.cz.

## Nasazení
1. V administraci otevřete **Měřicí kódy → Vlastní kódy → Přidat nový kód**. Název `Padající sníh`, pozice **Patička**.
2. Vložte tento řádek a uložte:

```html
<script src="https://cdn.jsdelivr.net/gh/ozzby1/darky@main/snih/snih.min.js" defer></script>
```

3. Obnovte e-shop (Ctrl+F5). Sněží na celém e-shopu.

## Sníh jen na úvodní stránce
Nad řádek z kroku 2 vložte ještě tento:

```html
<script>window.KD_SNIH = { stranky: "uvod" };</script>
```

## Konec sněžení
Až budete chtít sněžení zastavit, stačí kód v Měřicích kódech odstranit.

## Co kód dělá
Kreslí vločky a nic jiného. Nic nikam neposílá a nic neukládá. Celý čitelný kód je v souboru [snih.js](snih.js).

Dotazy: info@eshop-chytre.cz
