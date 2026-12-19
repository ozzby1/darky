# Padající sníh – dárek zdarma

Přes e-shop jemně padají vločky. Nakupování nijak neomezují. Dárek zdarma od [Eshop-chytre.cz](https://eshop-chytre.cz) pro e-shopy na Eshop-rychle.cz.

## Nasazení
1. V administraci otevřete **Měřicí kódy → Vlastní kódy → Přidat nový kód**. Název `Padající sníh`, pozice **Patička**.
2. Vložte tyto řádky a uložte:

```html
<script>
window.KD_SNIH = { stranky: "uvod,kategorie", do: "31. 1. 2027" };
</script>
<script src="https://cdn.jsdelivr.net/gh/ozzby1/darky@main/snih/snih.min.js" defer></script>
```

3. Obnovte e-shop (Ctrl+F5). Na úvodní stránce a v kategoriích začne sněžit.

## Nastavení
Volby píšete do závorky `{ … }` a oddělujete čárkou.

| Volba | Co dělá | Výchozí |
| --- | --- | --- |
| `stranky` | kde sněží: `uvod`, `kategorie`, `detail`, `kosik`, `ostatni`, nebo `vse` | `"uvod,kategorie"` |
| `do` | poslední den, kdy sněží | `""` (pořád) |
| `od` | první den, kdy sněží | `""` (hned) |
| `pocet` | počet vloček na počítači | `70` |
| `pocetMobil` | počet vloček na mobilu | `35` |
| `mobil` | `false` = na mobilu nesněží | `true` |
| `barva` | barva vloček | `"#ffffff"` |
| `velikost` | největší vločka v px | `3` |
| `rychlost` | `0.5` pomaleji, `2` rychleji | `1` |

Na jedné stránce sníh vypnete značkou `<span data-snih="skryt"></span>` v popisu.

## Co kód dělá
Kreslí vločky a nic jiného. Nic nikam neposílá a nic neukládá. Celý čitelný kód je v souboru [snih.js](snih.js).
