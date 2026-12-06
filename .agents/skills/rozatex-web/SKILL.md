---
name: rozatex-web
description: Rozatex web development guidelines, brand identity, styling rules for Predlog br. 1, and catalog structure for Astro 4.
---

# Rozatex Web Development Skill

## Identitet brenda
- **Naziv**: ROZATEX (Aleksandra Travica PR Proizvodnja tekstilnih proizvoda Rozatex Ruma)
- **Tradicija**: Više od 20 godina tekstilnog zanata — EST. 2004.
- **Materijali**: 100% čist pamuk i pamuk sa likrom, bez sintetike; gramaže 220g/m² – 400g/m².
- **Kontakt**: Telefon `064 643 0463`, Email `m43info@gmail.com`, Instagram `@roza.tex`, Facebook `rozatex.ruma`.
- **Pravilo o adresi**: U footer-u i na sajtu STROGO NE prikazivati fizičku ulicu i broj.

## Dizajn pravac (Predlog br. 1 — Flagship retro-mekani stil)
- **Boje**: Topla krem/pesak pozadina (`#F5F0E6` / `#EFE8D8`), tamno-maslinasti/ugljen tekst (`#242820`), roza akcent (`#e6198e`).
- **Tipografija**: Veliki serif naslovi upareni sa oštrim sans-serif oznakama gramaže (`220g/m² – 400g/m²`).
- **Vizuelni elementi**: Tamni Hero baner preko cele širine sa dokumentarnom teksturom tkanine, asimetrična mreža proizvoda, monohromatski logotipi partnera (FK Inđija, Opština Inđija, DM Enterijer) i diskretni SVG krojački ornamenti u uglovima (igle, konac, rolne, šivaće mašine) animirani pomoću GSAP-a.
- **CSS varijable**: Organizovati modularno kako bi se po potrebi lako prebacilo i na Predlog br. 2 (visoki luksuz / slonovača) ili Predlog br. 3 (mekani roza prelaz).

## Struktura naslovne strane
1. **Header**: Monogram „R“ + ROZATEX, navigacija (Maloprodaja, Veleprodaja, Vez i štampa, O nama, Kontakt, pretraga / lista upita).
2. **Hero sekcija**: „VIŠE OD 20 GODINA TEKSTILNOG ZANATA“, `100% ČIST PAMUK & LIKRA`, `BEZ SINTETIKE`, `EST. 2004`.
3. **Asortiman**: Majice, Duksevi, Trenerke, Rolke za decu i odrasle.
4. **Partneri i namenska proizvodnja B2B**: Majice, radna odela, dresovi, trenerke za trening, paradne trenerke.
5. **Vez i štampa**.
6. **Maloprodaja vs. Veleprodaja**.
7. **Društvene mreže i čist višestubični footer** bez fizičke adrese.

## Katalog (Faza 1)
- ~100 proizvoda u `src/data/products.json` sa klijentskim filtriranjem i korpom/listom za slanje upita (Viber/WhatsApp/Email).
