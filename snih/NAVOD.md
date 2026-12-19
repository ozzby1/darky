# Padající sníh – implementační návod

Zimní dekorace pro e-shop na Eshop-rychle.cz: přes stránku jemně padají vločky.

**Dárek zdarma od [Eshop-chytre.cz](https://eshop-chytre.cz)** – použijte ho na kolika e-shopech chcete.

## Co doplněk umí

- Vločky padají přes celou stránku, ale **nepřekáží nakupování**. Na všechna tlačítka, menu i košík jde klikat jako bez nich.
- Na mobilu se zobrazí méně vloček, aby se telefon nezpomaloval.
- Když má zákazník e-shop otevřený na pozadí, animace se zastaví a nezatěžuje počítač.
- Zákazníkům, kteří mají v telefonu nebo počítači zapnuté „omezit animace“, se sníh nezobrazí.
- Vypne se **sám k datu, které si zvolíte**, takže na něj po zimě nemusíte myslet.
- Funguje se všemi šablonami Eshop-rychle.cz.

## Nasazení (asi 2 minuty)

1. V administraci otevřete **Měřicí kódy → Vlastní kódy** (do vyhledávání v administraci stačí napsat „Měřicí kódy“) a klikněte na **Přidat nový kód**.
2. Název: `Eshop-chytre.cz – sníh`, pozice: **Patička**.
3. Do pole s kódem vložte:

```html
<!-- Padající sníh – Eshop-chytre.cz -->
<script>
window.KD_SNIH = { pocet: 70, pocetMobil: 35, stranky: "uvod,kategorie", do: "31. 1. 2027" };
</script>
<script src="https://cdn.jsdelivr.net/gh/ozzby1/darky@main/snih/snih.min.js" defer></script>
```

4. Klikněte na **Uložit**. Sníh se objeví hned po obnovení stránky (Ctrl+F5).

## Nastavení

Všechno se mění v řádku `window.KD_SNIH = { … }`. Volby oddělujte čárkou a text pište do rovných uvozovek `"…"`.

| Volba | Co dělá | Výchozí |
| --- | --- | --- |
| `pocet` | počet vloček na počítači | `70` |
| `pocetMobil` | počet vloček na mobilu | `35` |
| `mobil` | `false` = na mobilu bez sněhu | `true` |
| `stranky` | kde sněží: `uvod`, `kategorie`, `detail`, `kosik`, `ostatni` (články), nebo `vse` | `"uvod,kategorie"` |
| `od` | od kterého dne sněží, např. `"1. 12. 2026"` | hned |
| `do` | do kterého dne sněží (včetně), např. `"31. 1. 2027"` | pořád |
| `barva` | barva vloček, např. `"#ffffff"` (bílá) nebo `"#cfe3ff"` (světle modrá) | `"#ffffff"` |
| `velikost` | největší velikost vločky v px | `3` |
| `rychlost` | `1` normálně, `0.5` pomaleji, `2` rychleji | `1` |
| `vitr` | jak moc se vločky vlní do stran (`0` = padají rovně) | `0.6` |
| `stin` | jemný stín, aby byly vločky vidět i na bílém pozadí; `""` = bez stínu | modrošedý |

### Příklady

Sníh všude, i v detailu produktu a v košíku:
```js
window.KD_SNIH = { stranky: "vse", do: "31. 1. 2027" };
```

Jen na úvodní stránce, světle modré vločky, od 1. 12.:
```js
window.KD_SNIH = { stranky: "uvod", barva: "#cfe3ff", od: "1. 12. 2026", do: "6. 1. 2027" };
```

Méně a pomalejší vločky, na mobilu vůbec:
```js
window.KD_SNIH = { pocet: 40, rychlost: 0.6, mobil: false };
```

## Vypnutí na jedné stránce

Do HTML popisu produktu, kategorie nebo článku vložte značku:

```html
<span data-snih="skryt"></span>
```

## Vypnutí úplně

V Měřicích kódech u kódu „Eshop-chytre.cz – sníh“ klikněte na smazat. Nebo jen nastavte `do` na dnešní datum.

## Časté dotazy

**Zpomalí to e-shop?** Ne. Doplněk má asi 3 kB, načítá se z rychlé sítě jsDelivr až po stránce a nic neblokuje.

**Posílá doplněk nějaká data?** Jen občas (asi 1 ze 100 načtení) adresu e-shopu, abychom věděli, kde dárek pomáhá. Žádné údaje o zákaznících.

**Vadí to Googlu?** Ne. Sníh nemění obsah ani strukturu stránky.

**Nevidím vločky.** Zkontrolujte datum v `od` a `do` a obnovte stránku klávesami Ctrl+F5. Na bílém pozadí jsou bílé vločky záměrně decentní. Pokud chcete výraznější, nastavte `barva: "#cfe3ff"` nebo `velikost: 4`.

---
Líbí se vám? Další doplňky a úpravy vzhledu pro Eshop-rychle.cz najdete na [eshop-chytre.cz](https://eshop-chytre.cz) · koder@eshop-chytre.cz
