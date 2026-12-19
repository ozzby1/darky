# Padající sníh – dárek zdarma

Zimní dekorace pro e-shop na Eshop-rychle.cz: přes stránku jemně padají vločky.
**Dárek zdarma od [Eshop-chytre.cz](https://eshop-chytre.cz)**, můžete ho použít na libovolném počtu e-shopů.

## Co kód dělá a co nedělá
- Kreslí přes stránku padající vločky. Nic jiného nedělá.
- **Nic nikam neposílá, nic nenačítá z jiných webů a nic neukládá.** Celý kód máte u sebe a můžete si ho přečíst.
- Vločky **nepřekáží nakupování**: všechna tlačítka, menu i košík fungují jako bez nich.
- Na mobilu je vloček méně. Když je karta na pozadí, animace se zastaví. Lidem se zapnutým „omezit animace“ se sníh nezobrazí.
- Sám se vypne k datu, které nastavíte.
- Funguje se všemi šablonami Eshop-rychle.cz.

## Nasazení (2 minuty)
1. V administraci otevřete **Měřicí kódy → Vlastní kódy** a klikněte na **Přidat nový kód**.
2. Název: `Padající sníh`, pozice: **Patička**.
3. Vložte **celý obsah souboru [snih.html](snih.html)**.
4. Klikněte na **Uložit** a obnovte e-shop (Ctrl+F5).

## Nastavení
Na začátku kódu je blok `NASTAVENÍ`. Měňte jen hodnoty za dvojtečkou a nechte čárky na konci řádků.

| Volba | Co dělá | Výchozí |
| --- | --- | --- |
| `pocet` | počet vloček na počítači | `70` |
| `pocetMobil` | počet vloček na mobilu | `35` |
| `mobil` | `false` = na mobilu bez sněhu | `true` |
| `stranky` | kde sněží: `uvod`, `kategorie`, `detail`, `kosik`, `ostatni` (články), nebo `vse` | `"uvod,kategorie"` |
| `od` | od kterého dne sněží, např. `"1. 12. 2026"` | `""` (hned) |
| `do` | do kterého dne sněží (včetně) | `"31. 1. 2027"` |
| `barva` | barva vloček, např. `"#cfe3ff"` (světle modrá) | `"#ffffff"` |
| `stin` | jemný stín kvůli bílému pozadí, `""` = bez | modrošedý |
| `velikost` | největší velikost vločky v px | `3` |
| `rychlost` | `1` normálně, `0.5` pomaleji, `2` rychleji | `1` |
| `vitr` | vlnění do stran, `0` = padají rovně | `0.6` |

## Vypnutí
- Na jedné stránce: do popisu produktu, kategorie nebo článku vložte `<span data-snih="skryt"></span>`.
- Úplně: v Měřicích kódech kód smažte, nebo nastavte `do` na včerejší datum.

## Časté dotazy
**Zpomalí to e-shop?** Ne. Kód má pár kB, běží až po načtení stránky a nic neblokuje.

**Vadí to Googlu?** Ne. Sníh nemění obsah ani strukturu stránky.

**Nevidím vločky.** Zkontrolujte `od`, `do` a `stranky`. Na bílém pozadí jsou bílé vločky záměrně decentní, výraznější budou s `barva: "#cfe3ff"` nebo `velikost: 4`.

---
Další doplňky a úpravy vzhledu pro Eshop-rychle.cz najdete na [eshop-chytre.cz](https://eshop-chytre.cz) · koder@eshop-chytre.cz
