# Atijeva kuhna

Aplikacija z recepti za hobi kuharja: https://poni-9.github.io/atijeva-kuhna/

- 34 receptov s fotografijami, tudi brez interneta
- pri vsaki sestavini gumb **Nimam** in konkretni nadomestki, ki se zapišejo v korake
- kuhanje korak po korak z velikim besedilom in štoparicami, zaslon ostane prižgan
- zaloga doma, nakupovalni seznam, ocene, opombe in lastne fotografije
- AI kuhar (Gemini, lasten ključ): nov recept iz želje, glasu ali slike hladilnika

## Zgradba

Brez gradnje in odvisnosti. Recepti so v `js/recepti.js`, sestavine in nadomestki v `js/sestavine.js`, AI v `js/ai.js`.
Nov recept: dodaj `R(...)`, sliki `img/<id>.webp` in `img/<id>-s.webp` ter id v `sw.js`. Ob večji spremembi povečaj `V` v `sw.js`.

Ključ za Gemini se shrani samo v brskalnik in nikoli v ta repozitorij.

Fotografije jedi: [Unsplash](https://unsplash.com/license). Pisavi: Young Serif in Figtree (SIL OFL 1.1).
