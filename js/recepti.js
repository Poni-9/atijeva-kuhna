import { SESTAVINE } from './sestavine.js';
// Sestavina: id | količina | enota | drugo ime | drugi nadomestki | ! (brez nje ne gre)
// Korak: naslov | besedilo | sestavine | minute za odštevalnik | namig
export const RECEPTI = [];
const vr = t => t.trim().split('\n').map(l => l.split('|').map(x => x.trim()));
function R(id, ime, vrsta, cas, tez, por, opis, oznake, ses, oprema, koraki, resitve, cakanje = '') {
  RECEPTI.push({
    id, ime, vrsta, cas, tez, por, opis, oznake: oznake.split(' ').filter(Boolean), cakanje,
    ses: vr(ses).map(([i, q, e = '', n, sub, nuj]) => { const b = SESTAVINE[i.split('.')[0]]; if (!b) throw new Error('Neznana sestavina ' + i + ' v ' + id); return { id: i, ime: n || b[0], q: +q || 0, e, sub: sub ? sub.split(';').map(x => x.trim()) : b[2], nujno: nuj === '!' }; }),
    oprema: oprema.split(';').map(x => x.trim()), resitve: resitve.split(' // '),
    koraki: vr(koraki).map(([h, t, i = '', m = '', n = '']) => (/\D/.test(m) && !n ? [h, t, i, '', m] : [h, t, i, m, n])).map(([h, t, i, m, n]) => ({ h, t, i: i.split(',').map(x => x.trim()).filter(Boolean), m: +m || 0, n })),
  });
}

/* ---------- SLADKO ---------- */
R('tiramisu', 'Tiramisu', 'sladko', 35, 1, 8, 'Brez pečice. Najtežji del je čakanje, da se ohladi.', 'brezmesa brezpecice praznik', `
mascarpone | 500 | g |||!
jajca | 4 | kos | Sveža jajca | Brez jajc: 3 dl stepene sladke smetane namesto beljakov in rumenjakov
sladkor | 100 | g
piskoti | 300 | g |||!
kava | 3 | dl | Močna kava, ohlajena
rum | 2 | žlici
kakav | 2 | žlici
sol | 1 | ščepec`, 'Posoda približno 20 × 30 cm; Električni mešalnik; Dve skledi; Cedilo za kakav', `
Skuhaj kavo | Skuhaj močno kavo, prilij rum in pusti, da se ohladi. V vroči kavi piškoti razpadejo. | kava, rum || Za otroke rum izpusti in uporabi brezkofeinsko kavo.
Loči jajca | Beljake daj v eno skledo, rumenjake v drugo. V beljakih ne sme biti niti kapljice rumenjaka. | jajca || Uporabi res sveža jajca, ker se ne skuhajo. Nosečnicam, majhnim otrokom in starejšim raje naredi različico s smetano.
Stepi rumenjake | Rumenjake in sladkor mešaj, dokler krema ni skoraj bela in gosta. | jajca, sladkor | 5
Dodaj mascarpone | Mascarpone vmešaj na najnižji hitrosti, samo toliko, da je krema gladka. | mascarpone || Predolgo mešanje ga razredči.
Stepi sneg | Beljake s ščepcem soli stepi v trd sneg. Ko skledo nagneš, se ne premakne. | jajca, sol | 4
Združi kremo | Sneg z žlico nežno vmešaj v kremo v treh delih, od spodaj navzgor. |
Zloži prvo plast | Vsak piškot za eno sekundo pomoči v kavo in ga položi v posodo. Čez namaži polovico kreme. | piskoti, kava || Res samo ena sekunda na stran.
Zloži drugo plast | Ponovi s preostalimi piškoti in kremo. Vrh poravnaj. | piskoti
Ohladi | Pokrij in daj v hladilnik za najmanj 4 ure, najbolje čez noč. ||
Posuj s kakavom | Tik pred serviranjem ga skozi cedilo na debelo posuj s kakavom. | kakav || Če ga posuješ prej, se kakav zmoči.`,
  'Če je krema redka, tiramisu za 2 uri postavi v zamrzovalnik in postrezi napol zamrznjenega. // Če je na dnu kava, naslednjič piškote pomakaj krajše; zdaj jo previdno odlij.', '4 ure v hladilniku');

R('brownie', 'Čokoladni brownie', 'sladko', 45, 1, 12, 'Zunaj hrustljav, v sredini mehak in vlažen.', 'brezmesa otroci', `
cokolada | 200 | g |||!
maslo | 150 | g
sladkor | 200 | g
jajca | 3 | kos
moka | 90 | g
kakav | 30 | g
orehi | 80 | g
sol | 1 | ščepec`, 'Pekač približno 20 × 20 cm; Papir za peko; Lonec in skleda za topljenje; Metlica', `
Segrej pečico | Pečico nastavi na 175 °C, zgornji in spodnji grelec. Pekač obloži s papirjem. ||
Stopi čokolado | Čokolado in maslo stopi v skledi nad loncem z vročo vodo. Mešaj, dokler ni gladko. | cokolada, maslo || V mikrovalovni: po 30 sekund, vmes premešaj.
Vmešaj sladkor | Skledo odstavi, vmešaj sladkor in počakaj, da je zmes samo še mlačna. | sladkor | 5
Dodaj jajca | Jajca vmešaj eno po eno. Zmes postane svetleča. | jajca
Dodaj suhe sestavine | Moko, kakav, sol in nasekljane orehe vmešaj s kuhalnico, samo dokler moke ne vidiš več. | moka, kakav, sol, orehi || Manj kot mešaš, bolj sočen bo.
Peci | Vlij v pekač in peci 22 do 25 minut. Zobotrebec iz sredine mora biti rahlo lepljiv, ne čisto suh. || 22 | Raje prej ven kot pozneje. Na vročem pekaču se še peče.
Ohladi in razreži | Pusti v pekaču, da se ohladi, potem razreži na kocke. Topel z vaniljevim sladoledom je najboljši. || 30`,
  'Če je v sredini tekoč, ga peci še 4 minute in preveri znova. // Če se je preveč spekel, ga postrezi toplega s sladoledom ali stepeno smetano.');

R('palacinke', 'Palačinke', 'sladko', 30, 1, 4, 'Tanke, domače, okrog 12 kosov.', 'brezmesa otroci hitro brezpecice', `
moka | 250 | g |||!
jajca | 2 | kos
mleko | 5 | dl
olje | 2 | žlici
sol | 1 | ščepec
marmelada | 200 | g`, 'Ponev, ki se ne prijema; Metlica; Zajemalka', `
Zmešaj gosto testo | Moko, jajca, sol in polovico mleka mešaj z metlico, dokler ni grudic. | moka, jajca, sol, mleko || Najprej gosto, potem redko. Tako ni grudic.
Razredči | Prilij preostalo mleko in olje. Testo naj bo redko kot sladka smetana. | mleko, olje
Pusti počivati | Testo naj miruje. Palačinke bodo mehkejše in se ne bodo trgale. || 15
Segrej ponev | Ponev dobro segrej na srednje močnem ognju in jo na tanko namaži z oljem. | olje | 2 | Prva je za poskus. Skoraj nikoli ne uspe.
Speci | Vlij pol zajemalke in ponev hitro zavrti. Ko je rob zlat in vrh suh, obrni in peci še pol minute. || 1
Namaži | Namaži z marmelado, zvij ali zloži v trikotnik in postrezi toplo. | marmelada`,
  'Če se trgajo, v testo vmešaj še žlico moke ali jajce. // Če se prijemajo, ponev ni dovolj vroča ali premalo namaščena.');

R('lava', 'Čokoladni sufle s tekočo sredico', 'sladko', 30, 2, 4, 'Deset minut dela, izgleda pa kot iz restavracije.', 'brezmesa praznik hitro', `
cokolada | 120 | g |||!
maslo | 120 | g || Margarina za peko
jajca | 3 | kos
sladkor | 70 | g
moka | 40 | g
kakav | 1 | žlica | Kakav za modelčke
sol | 1 | ščepec`, '4 ognjevarni modelčki ali kavne skodelice; Mešalnik; Skleda nad vročo vodo', `
Segrej pečico | Pečico nastavi na 200 °C, zgornji in spodnji grelec. ||
Pripravi modelčke | Modelčke dobro namaži z maslom in posuj s kakavom. Odvečnega iztresi. | maslo, kakav || Ne preskoči tega, sicer ne bodo šli ven.
Stopi čokolado | Čokolado in maslo stopi nad vročo vodo in pusti, da se malo ohladi. | cokolada, maslo | 5
Stepi jajca | Jajca, sladkor in sol stepaj, da zmes posvetli in se podvoji. | jajca, sladkor, sol | 5
Združi | Čokolado počasi vmešaj v jajca, potem presej moko in nežno premešaj. | moka
Peci | Nalij v modelčke do treh četrtin. Peci 10 do 11 minut: rob je čvrst, sredina se še trese. || 10 | Vsaka pečica je malo drugačna. Prvič speci enega za poskus.
Zvrni | Počakaj 1 minuto, z nožem pojdi ob robu in ga zvrni na krožnik. Takoj postrezi. || 1`,
  'Če sredina ni tekoča, je bil v pečici minuto predolgo; naslednjič skrajšaj. // Če se je razlil, ga postrezi kar v skodelici z žličko.');

R('panna', 'Panna cotta z jagodami', 'sladko', 20, 1, 6, 'Pet minut kuhanja, ostalo naredi hladilnik.', 'brezmesa brezpecice praznik', `
smetana | 5 | dl |||!
mleko | 2 | dl
sladkor | 80 | g
vanilija | 1 | vrečka
zelatina | 5 | lističev |||!
jagode | 300 | g
sladkor.p | 2 | žlici | Sladkor za preliv
limona | 0.5 | kos`, 'Lonec; 6 kozarcev ali modelčkov; Palični mešalnik ali vilice', `
Namoči želatino | Lističe daj v skledo mrzle vode, da se zmehčajo. | zelatina | 5
Segrej smetano | Smetano, mleko, sladkor in vanilijo segrej, da se začne kaditi. Ne sme zavreti. | smetana, mleko, sladkor, vanilija
Vmešaj želatino | Lonec odstavi. Želatino ožmi in mešaj, dokler se popolnoma ne stopi. | zelatina || V vreli tekočini želatina izgubi moč.
Nalij in ohladi | Nalij v kozarce, ohladi na sobno temperaturo in daj v hladilnik za najmanj 4 ure. ||
Naredi preliv | Jagode, sladkor in limonin sok na hitro zmiksaj. Nekaj jagod pusti celih. | jagode, sladkor.p, limona
Postrezi | Prelij s prelivom. Če jo želiš zvrniti, modelček za 5 sekund pomoči v vročo vodo. ||`,
  'Če se po 4 urah ne strdi, jo nežno segrej in dodaj še 1 namočen listič želatine. // Če so grudice, zmes precedi skozi cedilo.', '4 ure v hladilniku');

R('zavitek', 'Jabolčni zavitek', 'sladko', 60, 2, 8, 'Klasika z vlečenim testom iz trgovine, brez razvaljanja.', 'brezmesa klasika', `
vlecenotesto | 1 | zavitek |||!
jabolka | 1 | kg |||!
sladkor | 80 | g
cimet | 1 | žlička
drobtine | 80 | g
maslo | 100 | g
rozine | 50 | g
limona | 0.5 | kos
vprahu | 2 | žlici`, 'Velik pekač; Papir za peko; Čopič; Čista kuhinjska krpa; Strgalnik', `
Segrej pečico | Pečico nastavi na 190 °C. Pekač obloži s papirjem. ||
Naribaj jabolka | Jabolka olupi in naribaj ali na tanko nareži. Zmešaj s sladkorjem, cimetom, rozinami in limoninim sokom. | jabolka, sladkor, cimet, rozine, limona | | Če spustijo veliko soka, ga odlij.
Popraži drobtine | Na žlici masla praži drobtine, da zlato porjavijo in zadišijo. | drobtine, maslo | 4 | Drobtine popijejo sok, zato testo ostane hrustljavo.
Namaži testo | Preostalo maslo stopi. Na vlažno krpo položi list testa, namaži z maslom, položi naslednjega. Zloži 3 do 4 liste. | vlecenotesto, maslo
Naloži in zvij | Potresi drobtine, po spodnji tretjini razporedi jabolka. Zapogni robove in s pomočjo krpe zvij. Ponovi za drugi zavitek. ||
Peci | Položi na pekač, namaži z maslom in peci, da je zlato rjav. | maslo | 35 | Na polovici ga še enkrat namaži.
Posuj | Počakaj 10 minut, posuj s sladkorjem v prahu in razreži. | vprahu | 10`,
  'Če poči, nič hudega: posuj ga s sladkorjem, okus je isti. // Če je dno mokro, ga peci še 5 minut na najnižji rešetki.');

R('bananin', 'Bananin kruh', 'sladko', 70, 1, 10, 'Za banane, ki so že rjave. Bolj ko so pikaste, boljši bo.', 'brezmesa otroci', `
banane | 3 | kos |||!
maslo | 100 | g
rjavi | 120 | g
jajca | 2 | kos
moka | 220 | g
soda | 1 | žlička
cimet | 1 | žlička
orehi | 80 | g
sol | 1 | ščepec`, 'Podolgovat model za kruh; Papir za peko; Vilice; Skleda', `
Segrej pečico | Pečico nastavi na 175 °C. Model obloži s papirjem. ||
Pretlači banane | Banane z vilicami pretlači v kašo. Manjši koščki naj ostanejo. | banane
Zmešaj mokro | Vmešaj stopljeno maslo, sladkor in jajca. | maslo, rjavi, jajca
Dodaj suho | Vmešaj moko, sodo, cimet, sol in orehe, samo dokler se ne združi. | moka, soda, cimet, sol, orehi
Peci | Vlij v model in peci 50 do 55 minut. Zobotrebec mora biti suh. || 50 | Če vrh prehitro temni, ga po 35 minutah pokrij s folijo.
Ohladi | V modelu pusti 10 minut, potem ga prestavi na rešetko. || 10`,
  'Če je v sredini surov, ga pokrij s folijo in peci še 10 minut. // Če je naslednji dan suh, rezine popeci na maslu.');

R('cheesecake', 'Pečen cheesecake z borovnicami', 'sladko', 80, 2, 10, 'Gost in kremast. Naredi ga dan prej.', 'brezmesa praznik', `
maslenipiskoti | 200 | g
maslo | 90 | g
kremnisir | 600 | g |||!
sladkor | 150 | g
jajca | 3 | kos
kisla | 150 | g
vanilija | 1 | vrečka
limona | 1 | kos
borovnice | 250 | g
sladkor.p | 2 | žlici | Sladkor za preliv`, 'Okrogel model z obročem, 22 do 24 cm; Mešalnik; Papir za peko', `
Vzemi iz hladilnika | Sir, jajca in kislo smetano daj na pult, da se ogrejejo. Pečico nastavi na 160 °C. | kremnisir, jajca, kisla | 30 | Mrzel sir naredi grudice.
Naredi dno | Piškote zdrobi, zmešaj s stopljenim maslom in s kozarcem potlači na dno modela. Peci 10 minut. | maslenipiskoti, maslo | 10
Umešaj kremo | Sir in sladkor mešaj na nizki hitrosti, da je gladko. Dodaj kislo smetano, vanilijo in limonino lupino. | kremnisir, sladkor, kisla, vanilija, limona
Dodaj jajca | Jajca vmešaj eno po eno, kar se da na kratko. | jajca || Preveč zraka pomeni razpoke.
Peci | Vlij na dno in peci 45 do 50 minut. Rob je čvrst, sredina se še rahlo trese. || 45
Ohladi v pečici | Pečico ugasni, vrata malo odpri in torto pusti noter eno uro. Potem v hladilnik za najmanj 6 ur. || 60
Skuhaj preliv | Borovnice, sladkor in malo limoninega soka kuhaj, da se zgosti. Ohladi in prelij čez torto. | borovnice, sladkor.p, limona | 8`,
  'Če je vrh počil, ga pokrije preliv. // Če je sredina po hlajenju mehka, ga za 1 uro daj v zamrzovalnik.', '6 ur v hladilniku');

R('mousse', 'Čokoladni mousse', 'sladko', 20, 1, 4, 'Trije koraki, brez želatine in brez pečice.', 'brezmesa brezpecice hitro', `
cokolada | 150 | g |||!
smetana | 3 | dl |||!
maslo | 20 | g
sladkor | 1 | žlica
maline | 100 | g
sol | 1 | ščepec`, '4 kozarci ali skodelice; Mešalnik; Skleda nad vročo vodo', `
Stopi čokolado | Čokolado, maslo in žlico smetane stopi nad vročo vodo. Dodaj ščepec soli. | cokolada, maslo, sol
Ohladi | Počakaj, da je čokolada na otip mlačna. || 8 | V vroči čokoladi se smetana raztopi.
Stepi smetano | Hladno smetano s sladkorjem stepi do mehkih vrhov. Ne do trdega. | smetana, sladkor | 3
Združi | Tretjino smetane hitro vmešaj v čokolado, ostalo pa nežno z žlico. ||
Hladi | Razdeli v kozarce in daj v hladilnik za najmanj 1 uro. Na vrh daj maline. | maline | 60`,
  'Če se je čokolada zrnato strdila, vmešaj žlico vroče smetane. // Če je smetana pretepena, vmešaj dve žlici tekoče smetane.', '1 ura v hladilniku');

R('vaflji', 'Vaflji z malinami', 'sladko', 30, 1, 4, 'Hrustljav rob, mehka sredina.', 'brezmesa otroci hitro brezpecice', `
moka | 250 | g
pecilni | 2 | žlički
sladkor | 2 | žlici
jajca | 2 | kos
mleko | 3.5 | dl
maslo | 90 | g
maline | 200 | g
vprahu | 1 | žlica
sol | 1 | ščepec`, 'Pekač za vaflje; Mešalnik; Dve skledi', `
Zmešaj suho | Moko, pecilni prašek, sladkor in sol zmešaj v skledi. | moka, pecilni, sladkor, sol
Dodaj mokro | Loči jajca. Rumenjake, mleko in stopljeno maslo na kratko vmešaj v moko. | jajca, mleko, maslo || Majhne grudice so v redu.
Stepi sneg | Beljake stepi v sneg in ga nežno vmešaj. Od tega so vaflji rahli. | jajca | 3
Segrej pekač | Pekač za vaflje dobro segrej in namaži. || 4
Peci | Vlij zajemalko testa in peci, dokler se skoraj neha kaditi. Prej ne odpiraj. || 4
Postrezi | Takoj naloži maline in posuj s sladkorjem. | maline, vprahu || Za več oseb jih toplo hrani v pečici na 90 °C, na rešetki.`,
  'Če niso hrustljavi, jih peci minuto dlje in jih ne zlagaj enega na drugega. // Če nimaš pekača za vaflje, iz testa v ponvi speci debele ameriške palačinke.');

R('pita', 'Jabolčna pita z mrežo', 'sladko', 90, 2, 8, 'Maslena skorja in veliko jabolk s cimetom.', 'brezmesa klasika', `
moka | 350 | g
maslo | 200 | g | Hladno maslo | Hladna margarina za peko
sladkor.t | 50 | g | Sladkor za testo
jajca | 1 | kos
jabolka | 1 | kg |||!
sladkor | 90 | g
cimet | 2 | žlički
limona | 0.5 | kos
moka.n | 2 | žlici | Moka za nadev | Jedilni škrob, 1 žlica
sol | 1 | ščepec`, 'Okrogel pekač, 24 do 26 cm; Valjar ali steklenica; Čopič', `
Naredi testo | Moko, sladkor za testo in sol s prsti zdrobi s koščki hladnega masla. Dodaj 3 do 4 žlice mrzle vode in hitro stisni v kepo. | moka, sladkor.t, sol, maslo || Ne gneti. Testo naj ostane hladno.
Ohladi testo | Zavij v folijo in daj v hladilnik. || 30
Pripravi jabolka | Jabolka olupi in nareži na tanke rezine. Zmešaj s sladkorjem, cimetom, limono in moko za nadev. | jabolka, sladkor, cimet, limona, moka.n
Razvaljaj dno | Pečico nastavi na 190 °C. Dve tretjini testa razvaljaj in obloži pekač. Naloži jabolka. ||
Naredi mrežo | Ostanek testa razvaljaj, nareži na trakove in jih prepleti čez jabolka. Premaži z razžvrkljanim jajcem. | jajca || Prepletanje je za oko. Lahko samo prekrižaš.
Peci | Peci 45 do 50 minut, dokler ni zlata in sok ob robu brbota. || 45
Počakaj | Pusti jo vsaj 30 minut, da se nadev zgosti. || 30`,
  'Če se testo drobi, vmešaj še žlico mrzle vode. // Če vrh temni prehitro, ga pokrij s folijo.');

R('muffini', 'Borovničevi muffini', 'sladko', 35, 1, 12, 'Ena skleda, pol ure, dvanajst kosov.', 'brezmesa otroci', `
moka | 280 | g
pecilni | 3 | žličke
sladkor | 140 | g
jajca | 2 | kos
jogurt | 200 | g
olje | 1 | dl
borovnice | 200 | g
vanilija | 1 | vrečka
sol | 1 | ščepec`, 'Pekač za 12 muffinov; Papirnate košarice; Skleda', `
Segrej pečico | Pečico nastavi na 190 °C. V pekač daj papirnate košarice. ||
Zmešaj mokro | Jajca, jogurt, olje, sladkor in vanilijo zmešaj z metlico. | jajca, jogurt, olje, sladkor, vanilija
Dodaj suho | Dodaj moko, pecilni prašek in sol. Premešaj 10 do 12-krat, nič več. | moka, pecilni, sol || Grudice so zaželene. Dolgo mešanje naredi žilave muffine.
Dodaj borovnice | Borovnice povaljaj v žlici moke in jih nežno vmešaj. | borovnice || Z moko ne potonejo na dno.
Peci | Košarice napolni do treh četrtin. Peci, dokler zobotrebec ni suh. || 20
Ohladi | V pekaču pusti 5 minut, potem na rešetko. || 5`,
  'Če so se sesedli, pečice prvih 15 minut ne odpiraj. // Če so suhi, jih naslednjič vzemi ven 2 minuti prej.');

R('piskoti', 'Piškoti s čokolado', 'sladko', 30, 1, 20, 'Hrustljavi na robu, mehki v sredini.', 'brezmesa otroci hitro', `
maslo | 120 | g | Mehko maslo
rjavi | 120 | g
sladkor | 60 | g
jajca | 1 | kos
vanilija | 1 | vrečka
moka | 190 | g
soda | 0.5 | žličke
kapljice | 180 | g |||!
sol | 1 | ščepec`, 'Pekač; Papir za peko; Mešalnik; Dve žlici', `
Segrej pečico | Pečico nastavi na 180 °C. Pekač obloži s papirjem. ||
Umešaj maslo | Maslo in oba sladkorja mešaj, da je zmes kremasta. | maslo, rjavi, sladkor | 3
Dodaj jajce | Vmešaj jajce in vanilijo. | jajca, vanilija
Dodaj moko in čokolado | Vmešaj moko, sodo in sol, nazadnje še čokolado. | moka, soda, sol, kapljice
Ohladi testo | Če imaš čas, testo ohladi. Piškoti se bodo manj razlezli. || 20
Oblikuj | Z žlico naredi kepice za oreh. Med njimi pusti 5 cm. ||
Peci | Peci 10 do 12 minut. Rob je zlat, sredina je videti še surova. || 10 | To je prav. Strdi se med hlajenjem.
Ohladi | Na pekaču jih pusti 5 minut, šele potem jih premakni. || 5`,
  'Če so se zlili skupaj, jih še vroče razreži z nožem. // Če so trdi, jih v škatli shrani s koščkom kruha, čez noč se zmehčajo.');

R('prazenec', 'Cesarski praženec', 'sladko', 25, 1, 3, 'Raztrgana puhasta palačinka iz planinske koče.', 'brezmesa otroci hitro brezpecice klasika', `
jajca | 4 | kos |||!
mleko | 2.5 | dl
moka | 130 | g
sladkor | 2 | žlici
maslo | 40 | g
rozine | 40 | g
vprahu | 2 | žlici
marmelada | 150 | g | Jabolčna čežana ali marmelada | Kompot ali sveže sadje
sol | 1 | ščepec`, 'Velika ponev s pokrovko; Mešalnik; Dve lopatki', `
Zmešaj testo | Loči jajca. Rumenjake, mleko, moko in sol gladko zmešaj. | jajca, mleko, moka, sol
Stepi sneg | Beljake s sladkorjem stepi v čvrst sneg in ga nežno vmešaj v testo. | jajca, sladkor | 4
Peci pokrito | V ponvi stopi polovico masla, vlij vse testo, potresi rozine. Pokrij in peci na srednje nizkem ognju. | maslo, rozine | 6
Obrni | Ko je spodaj zlato, razreži na četrtine in vsako obrni. Peci še 3 minute. || 3
Raztrgaj | Z lopatkama raztrgaj na grižljaje. Dodaj preostalo maslo in popraži, da se robovi zapečejo. | maslo | 2
Posuj | Posuj s sladkorjem v prahu in postrezi s čežano. | vprahu, marmelada`,
  'Če se spodaj žge, sredina pa je surova, zmanjšaj ogenj in pokrij. // Če ni puhast, je sneg padel; okus je isti.');

R('cimetovi', 'Cimetovi zvitki', 'sladko', 50, 3, 12, 'Za soboto dopoldne, ko diši po vsej hiši.', 'brezmesa praznik', `
ostramoka | 500 | g
mleko | 2.5 | dl | Mlačno mleko
kvas | 7 | g |||!
sladkor | 70 | g
jajca | 1 | kos
maslo | 70 | g | Maslo za testo
maslo.n | 80 | g | Mehko maslo za nadev
rjavi | 120 | g
cimet | 2 | žlici |||!
kremnisir | 100 | g
vprahu | 80 | g
sol | 1 | žlička`, 'Pekač približno 25 × 35 cm; Valjar; Velika skleda; Čista krpa', `
Zbudi kvas | Kvas in žličko sladkorja zmešaj v mlačno mleko. Ko se peni, je živ. | mleko, kvas, sladkor | 8 | Mleko naj bo toplo kot za dojenčka. V vročem kvas umre.
Zgneti testo | Dodaj moko, preostali sladkor, jajce, sol in stopljeno maslo. Gneti, da je gladko in elastično. | ostramoka, jajca, sol, maslo | 8
Vzhajaj | Pokrij s krpo in pusti na toplem, da se podvoji. || 60 | V pečici s prižgano samo lučko je ravno prav toplo.
Namaži nadev | Razvaljaj na 40 × 50 cm. Namaži z mehkim maslom, potresi z rjavim sladkorjem in cimetom. | maslo.n, rjavi, cimet
Zvij in nareži | Tesno zvij in nareži na 12 kosov. Zloži v namaščen pekač. || | Za lep rez uporabi zobno nitko.
Vzhajaj drugič | Pokrij in počakaj, da se zvitki dotikajo. Pečico nastavi na 180 °C. || 30
Peci | Peci, dokler niso zlati. || 22
Prelij | Kremni sir in sladkor v prahu zmešaj in namaži na še tople zvitke. | kremnisir, vprahu`,
  'Če testo po eni uri ne vzhaja, ga prestavi na toplejše in počakaj še 30 minut. // Če so zgoraj temni, v sredini pa surovi, jih pokrij s folijo in peci še 6 minut.', '1,5 ure vzhajanja');

/* ---------- GLAVNE JEDI ---------- */
R('carbonara', 'Špageti carbonara', 'glavno', 20, 2, 4, 'Prava, brez smetane. Kremo naredijo jajca in sir.', 'hitro brezpecice testenine', `
spageti | 400 | g |||!
slanina | 150 | g
jajca | 4 | kos | Jajca (3 rumenjaki in 1 celo) | Brez jajc to ni carbonara. Naredi raje testenine s slanino in malo smetane |!
parmezan | 80 | g | Pecorino ali parmezan
poper | 1 | žlička
sol | 0 | po okusu`, 'Velik lonec; Ponev; Skleda; Strgalnik', `
Zavri vodo | Zavri velik lonec vode in jo posoli, a malo manj kot običajno. Slanina in sir sta že slana. | sol
Zmešaj kremo | V skledi zmešaj 3 rumenjake, 1 celo jajce, nariban sir in veliko popra. | jajca, parmezan, poper
Popeci slanino | Slanino na kocke daj v hladno ponev in jo počasi popeci, da postane hrustljava. Ponev odstavi. | slanina | 8
Skuhaj špagete | Skuhaj jih minuto manj, kot piše na embalaži. Skodelico vode od kuhanja prihrani. | spageti | 9 | Ta voda rešuje omako. Ne pozabi nanjo.
Združi brez ognja | Špagete stresi v ponev k slanini, ugasnjeno. Počakaj pol minute, prilij jajčno kremo in hitro mešaj. || | Na ognju bi dobil umešana jajca.
Dodaj vodo | Po žlicah prilivaj vodo od testenin, dokler se omaka ne sveti in se prime špagetov. ||
Postrezi takoj | Na vrh še sir in poper. Carbonara ne čaka. | parmezan, poper`,
  'Če se jajca sesirijo, prilij malo vroče vode in močno mešaj. // Če je preredka, dodaj sir in mešaj še minuto.');

R('bolognese', 'Špageti bolognese', 'glavno', 75, 1, 4, 'Deset minut dela, potem se omaka kuha sama.', 'testenine otroci klasika brezpecice', `
spageti | 400 | g
mleto | 500 | g |||!
cebula | 1 | kos
korenje | 1 | kos
zelena | 1 | steblo
cesen | 2 | strok
pasata | 700 | g
koncentrat | 2 | žlici
rdecevino | 1.5 | dl
oljcno | 3 | žlice
lovor | 1 | list
parmezan | 50 | g
sol | 0 | po okusu
poper | 0 | po okusu`, 'Širok lonec ali kozica; Lonec za testenine; Kuhalnica', `
Nasekljaj zelenjavo | Čebulo, korenje in zeleno nasekljaj na čim manjše kocke. | cebula, korenje, zelena
Popraži zelenjavo | Na oljčnem olju jo praži počasi, da se zmehča in zadiši. | oljcno | 8
Zapeci meso | Ogenj povečaj, dodaj meso in ga pusti pri miru, da se zapeče. Šele potem ga razdrobi. | mleto | 8 | Rjava barva je okus. Sivo meso je kuhano, ne pečeno.
Dodaj vino | Dodaj česen in koncentrat, premešaj, zalij z vinom in počakaj, da izpari. | cesen, koncentrat, rdecevino | 3
Kuhaj počasi | Prilij mezgo, dodaj lovor, sol in poper. Kuhaj na nizkem ognju, napol pokrito. | pasata, lovor, sol, poper | 45 | Če imaš čas, kuhaj 2 uri. Če se suši, prilij malo vode.
Skuhaj špagete | Skuhaj jih v slani vodi po navodilih in jih stresi naravnost v omako. | spageti | 9
Postrezi | Premešaj in potresi s parmezanom. | parmezan`,
  'Če je omaka kisla, dodaj pol žličke sladkorja. // Če je redka, jo kuhaj odkrito še 10 minut.');

R('lazanja', 'Lazanja', 'glavno', 100, 2, 6, 'Za cel pekač lačnih ljudi. Naslednji dan še boljša.', 'testenine klasika otroci', `
lazanja | 250 | g |||!
mleto | 500 | g
cebula | 1 | kos
cesen | 2 | strok
pasata | 700 | g
oljcno | 2 | žlici
origano | 1 | žlička
maslo | 50 | g
moka | 50 | g
mleko | 6 | dl
orescek | 1 | ščepec
mocarela | 200 | g
parmezan | 60 | g
sol | 0 | po okusu`, 'Pekač približno 20 × 30 cm; Ponev; Lonec za bešamel; Metlica', `
Skuhaj mesno omako | Na olju popraži čebulo in česen, dodaj meso in ga dobro zapeci. Prilij pasato, origano in sol ter kuhaj. | oljcno, cebula, cesen, mleto, pasata, origano, sol | 25
Začni bešamel | V loncu stopi maslo, vmešaj moko in mešaj eno minuto. | maslo, moka | 1
Dokončaj bešamel | Med mešanjem počasi prilivaj mleko. Kuhaj, da se zgosti kot redek puding. Začini z oreščkom in soljo. | mleko, orescek, sol | 6 | Mešaj z metlico in bodi ves čas zraven.
Zloži plasti | Pečica na 190 °C. Na dno malo omake, potem testo, meso, bešamel. Ponovi 4-krat. | lazanja || Testo mora biti povsod prekrito z omako, sicer ostane trdo.
Naloži sir | Zadnja plast je bešamel. Čez natrgaj mocarelo in potresi parmezan. | mocarela, parmezan
Peci | Pokrij s folijo in peci 25 minut. Folijo odstrani in peci še 15 minut, da se sir zapeče. || 40
Počakaj | Pusti jo pri miru 15 minut, da se lepo razreže. || 15`,
  'Če ima bešamel grudice, ga precedi ali na hitro zmiksaj. // Če je testo še trdo, pokrij in peci 10 minut dlje.');

R('pica', 'Domača pica margerita', 'glavno', 45, 2, 4, 'Testo zmešaš zjutraj, zvečer samo razvlečeš in spečeš.', 'brezmesa otroci praznik', `
ostramoka | 500 | g |||!
kvas | 4 | g
sol | 10 | g
oljcno | 2 | žlici
pasata | 300 | g
mocarela | 300 | g |||!
bazilika | 1 | pest
origano | 1 | žlička`, 'Dva pekača; Velika skleda; Čista krpa', `
Zmešaj testo | Moko in kvas zmešaj, prilij 3,2 dl mlačne vode, dodaj sol in žlico olja. | ostramoka, kvas, sol, oljcno
Gneti | Gneti, da je testo gladko in se ne lepi več na roke. || 8
Vzhajaj | Pokrij in počakaj, da se podvoji. || 90 | Še boljše: čez noč v hladilniku, eno uro pred peko vzemi ven.
Segrej pečico | Pečico daj na najvišjo temperaturo, 250 °C, pekač pusti noter, da se razbeli. || 25 | Vroč pekač je razlika med picerijo in kruhom s sirom.
Pripravi omako | V pasato vmešaj origano, ščepec soli in malo olja. Ne kuhaj je. | pasata, origano, oljcno
Razvleci testo | Testo razdeli na 2 do 4 dele in ga na papirju z rokami razvleci od sredine proti robu. ||
Obloži | Na tanko namaži omako in natrgaj odcejeno mocarelo. Manj je več. | mocarela
Peci | S papirjem jo potegni na vroč pekač. Peci 8 do 10 minut, da rob potemni. || 8
Dodaj baziliko | Baziliko in kapljico olja daj šele na pečeno pico. | bazilika, oljcno`,
  'Če se testo krči nazaj, naj počiva še 10 minut. // Če je sredina mokra, mocarelo prej dobro odcedi in daj manj omake.', '1,5 ure vzhajanja');

R('golaz', 'Goveji golaž', 'glavno', 150, 1, 6, 'Veliko čebule, veliko časa, malo dela.', 'klasika brezpecice', `
govedina | 1 | kg |||!
cebula | 800 | g |||!
olje | 4 | žlice
sladkapaprika | 3 | žlice |||!
koncentrat | 1 | žlica
cesen | 3 | strok
kumina | 0.5 | žličke
majaron | 1 | žlička
lovor | 2 | lista
kis | 1 | žlica
krompir | 1 | kg | Krompir za prilogo | Polenta; Kruhovi cmoki; Testenine
sol | 0 | po okusu
poper | 0 | po okusu`, 'Velik težek lonec s pokrovko; Kuhalnica', `
Nareži | Čebulo nasekljaj, meso nareži na kocke 3 do 4 cm. | cebula, govedina
Praži čebulo | Čebulo počasi praži na olju, dokler ni zlato rjava in mehka. | cebula, olje | 20 | Čebula zgosti golaž. Ne hiti tukaj.
Dodaj papriko | Lonec odstavi, vmešaj papriko in takoj prilij kis in pol decilitra vode. | sladkapaprika, kis || Na vročem paprika v nekaj sekundah zagreni.
Dodaj meso | Dodaj meso, koncentrat, česen, kumino, majaron, lovor, sol in poper. Duši v lastnem soku. | govedina, koncentrat, cesen, kumina, majaron, lovor, sol, poper | 15
Kuhaj počasi | Zalij z vodo toliko, da je meso skoraj pokrito. Kuhaj pokrito na nizkem ognju. || 90 | Samo rahlo naj brbota. Vsakih 20 minut premešaj.
Skuhaj krompir | Krompir olupi, nareži in skuhaj v slani vodi. | krompir, sol | 20
Preveri | Meso je gotovo, ko ga prerežeš z žlico. Po potrebi dosoli in kuhaj odkrito, da se zgosti. || 10`,
  'Če je meso trdo, samo potrebuje več časa: še 30 minut. // Če je preredek, vanj zmečkaj kuhan krompir.');

R('rizota', 'Gobova rižota', 'glavno', 40, 2, 4, 'Kremasta brez smetane. Skrivnost je v mešanju.', 'brezmesa brezpecice', `
rizrizota | 320 | g |||!
gobe | 400 | g |||!
cebula | 1 | kos
cesen | 1 | strok
belovino | 1 | dl
jusna | 1.2 | l
maslo | 60 | g
parmezan | 60 | g
oljcno | 2 | žlici
petersilj | 1 | pest
sol | 0 | po okusu
poper | 0 | po okusu`, 'Široka kozica; Lonec za juho; Zajemalka; Kuhalnica', `
Segrej juho | Jušna osnova naj bo ves čas vroča, tik pod vreliščem. | jusna || Mrzla juha ustavi kuhanje riža.
Popeci gobe | Gobe nareži in jih na močnem ognju popeci na olju, da porjavijo. Dodaj česen, posoli, daj na stran. | gobe, oljcno, cesen, sol | 7
Popraži čebulo in riž | Na polovici masla zmehčaj čebulo. Dodaj riž in mešaj, da zrna na robu postanejo prosojna. | maslo, cebula, rizrizota | 5
Prilij vino | Zalij z vinom in počakaj, da izhlapi. | belovino | 2
Dolivaj juho | Dolij zajemalko juhe, mešaj, počakaj, da jo riž popije, in ponovi. | jusna | 17 | Riž je gotov, ko je mehak, v sredini pa še malo čvrst.
Združi | Vmešaj gobe. Ogenj ugasni, dodaj preostalo mrzlo maslo in parmezan ter močno premešaj. | gobe, maslo, parmezan
Počakaj in postrezi | Pokrij za 2 minuti, potresi s peteršiljem in poprom. Na krožniku se mora počasi razlesti. | petersilj, poper | 2`,
  'Če je gosta kot kaša, prilij zajemalko vroče juhe. // Če ti zmanjka juhe, nadaljuj z vrelo vodo.');

R('piscanec', 'Pečen piščanec s česnom in limono', 'glavno', 100, 1, 4, 'Nedeljsko kosilo. Pečica naredi vse.', 'klasika', `
piscanec | 1.5 | kg |||!
maslo | 60 | g | Mehko maslo
cesen | 1 | glavica
limona | 1 | kos
rozmarin | 3 | vejice
krompir | 1 | kg
oljcno | 2 | žlici
sladkapaprika | 1 | žlička
sol | 2 | žlički
poper | 1 | žlička`, 'Velik pekač; Papirnate brisače; Kuhinjski termometer, če ga imaš', `
Osuši piščanca | Piščanca vzemi iz hladilnika in ga do suhega popivnaj. Ne spiraj ga pod vodo. | piscanec | 20 | Suha koža je hrustljava. Spiranje samo raznese bakterije po koritu.
Namaži | Maslo zmešaj s soljo, poprom, papriko in dvema strokoma česna. Namaži po vsem piščancu in pod kožo. | maslo, sol, poper, sladkapaprika, cesen
Napolni | V notranjost daj pol limone, preostali česen in rožmarin. Pečico nastavi na 200 °C. | limona, cesen, rozmarin
Dodaj krompir | Krompir nareži na krhlje, zmešaj z oljem in soljo ter razporedi okrog piščanca. | krompir, oljcno, sol
Peci | Peci 70 do 75 minut. Na polovici ga polij s sokom iz pekača in premešaj krompir. || 70
Preveri | Zabodi v najdebelejši del bedra. Sok mora biti bister, v sredini 74 °C. || | Če je sok rožnat, peci še 10 minut in preveri znova.
Počivaj | Pokrij s folijo in počakaj, da se sok vrne v meso. Potem razreži. || 10`,
  'Če koža ni hrustljava, za zadnjih 5 minut vklopi žar in glej zraven. // Če je zgoraj že temen, v sredini pa surov, ga pokrij s folijo.');

R('zrezek', 'Dunajski zrezek', 'glavno', 30, 1, 4, 'Valovita skorjica, ki odstopi od mesa.', 'klasika hitro brezpecice otroci', `
zrezki | 4 | kos |||!
moka | 80 | g
jajca | 2 | kos
drobtine | 150 | g |||!
olje | 4 | dl | Olje za cvrtje | Svinjska mast; Repično olje
limona | 1 | kos
sol | 0 | po okusu`, 'Kladivo ali dno ponve; Trije globoki krožniki; Visoka ponev; Papirnate brisače', `
Potolci | Zrezke med dvema listoma folije potolci na 4 do 5 mm in posoli z obeh strani. | zrezki, sol
Pripravi tri krožnike | V prvega moko, v drugega razžvrkljana jajca, v tretjega drobtine. | moka, jajca, drobtine
Paniraj | Vsak zrezek povaljaj v moki, jajcu in drobtinah. Drobtin ne pritiskaj. || | Če drobtine pritisneš, skorjica ne bo valovita.
Segrej olje | Olje naj bo visoko vsaj 1 cm. Drobtina mora takoj zacvrčati. | olje | 4 | Vročega olja ne puščaj samega. Če se vname, ga pokrij s pokrovko, nikoli z vodo.
Ocvri | Ocvri po 2 do 3 minute na vsaki strani. Ponev rahlo stresaj, da olje pljuska čez. || 3
Odcedi | Odloži na papirnate brisače in takoj postrezi z limono. | limona`,
  'Če je skorjica temna, meso pa surovo, je olje prevroče; zrezke dokončaj 8 minut v pečici na 160 °C. // Če je panada mastna, je bilo olje premalo vroče.');

R('burger', 'Domači burger', 'glavno', 30, 1, 4, 'Bolj sočen kot kupljen. Mesa ne gneti.', 'hitro brezpecice otroci', `
burgermeso | 600 | g |||!
zemlje | 4 | kos
cedar | 4 | rezine
solata | 4 | liste
kumarice | 4 | kos
rdecacebula | 1 | kos
majoneza | 4 | žlice
gorcica | 1 | žlica
koncentrat | 1 | žlica | Kečap | Paradižnikov koncentrat z žličko medu
maslo | 20 | g
sol | 1 | žlička
poper | 0.5 | žličke`, 'Težka ponev ali žar; Lopatka; Papirnate brisače', `
Oblikuj meso | Meso razdeli na 4 dele in na rahlo oblikuj pleskavice, malo večje od štručk. Na sredini naredi vdolbinico. | burgermeso || Vdolbinica prepreči, da bi se napihnile.
Zmešaj omako | Zmešaj majonezo, gorčico in kečap. Nareži zelenjavo. | majoneza, gorcica, koncentrat, solata, kumarice, rdecacebula
Popeci štručke | Štručke prereži in jih na maslu popeci, da so zlate. | zemlje, maslo | 2
Speci meso | Pleskavice posoli in popopraj tik pred peko. V zelo vroči ponvi peci 4 minute, ne da bi jih premikal. | sol, poper | 4 | Ne pritiskaj jih z lopatko, sok steče ven.
Obrni in dodaj sir | Obrni, naloži sir in peci še 3 do 4 minute. Mleto meso naj bo v sredini pečeno, 71 °C. | cedar | 4
Sestavi | Omaka, solata, meso s sirom, kumarice, čebula in še malo omake. ||`,
  'Če pleskavice razpadajo, jih za 15 minut daj v hladilnik. // Če so suhe, naslednjič vzemi meso z 20 % maščobe.');

R('losos', 'Losos v medeni glazuri', 'glavno', 25, 1, 4, 'Zdravo, hitro in videti imenitno.', 'hitro', `
losos | 600 | g | Lososov file, 4 kosi ||!
sojina | 4 | žlice
med | 2 | žlici
cesen | 2 | strok
ingver | 2 | cm
limeta | 1 | kos
olje | 1 | žlica
riz | 300 | g | Riž za prilogo
poper | 0 | po okusu`, 'Pekač; Papir za peko; Majhna ponvica', `
Skuhaj riž | Riž speri, prilij 6 dl vode, malo posoli in kuhaj pokrito na nizkem ognju. | riz | 15
Segrej pečico | Pečico nastavi na 200 °C. Pekač obloži s papirjem. ||
Skuhaj glazuro | Sojino omako, med, strt česen in nariban ingver kuhaj, da se malo zgosti. | sojina, med, cesen, ingver | 3
Namaži lososa | Lososa popivnaj, položi s kožo navzdol, naolji in popopraj. Namaži s polovico glazure. | losos, olje, poper || Ne soli ga, sojina omaka je že slana.
Peci | Peci 10 do 12 minut. Gotov je, ko se z vilicami razdeli na luske. || 10 | V najdebelejšem delu naj ima 63 °C.
Dokončaj | Prelij s preostalo glazuro in postrezi z rižem in limeto. | limeta`,
  'Če iz njega leze belo, je le beljakovina; naslednjič ga peci 2 minuti manj. // Če je suh, ga prelij z glazuro in limetinim sokom.');

R('tacos', 'Piščančji tacos', 'glavno', 30, 1, 4, 'Vse na mizo, vsak si zloži svojega.', 'hitro brezpecice otroci', `
prsi | 500 | g |||!
tortilje | 8 | kos |||!
sladkapaprika | 2 | žlički
kumina | 1 | žlička
cili | 1 | ščepec
cesen | 2 | strok
olje | 2 | žlici
limeta | 1 | kos
avokado | 1 | kos
koruza | 150 | g
rdecacebula | 0.5 | kos
kisla | 150 | g
sol | 1 | žlička`, 'Velika ponev; Skleda; Deska', `
Začini meso | Piščanca nareži na trakove in zmešaj s papriko, kumino, čilijem, česnom, soljo in oljem. | prsi, sladkapaprika, kumina, cili, cesen, sol, olje | 10
Nareži dodatke | Čebulo in avokado nareži na kocke. Dodaj koruzo, sok polovice limete in ščepec soli. | rdecacebula, avokado, koruza, limeta
Popeci meso | V zelo vroči ponvi peci, da je zunaj zapečeno, v sredini pa ni nič rožnato. || 7 | Ne naloži preveč naenkrat, sicer se kuha, namesto da se peče.
Pogrej tortilje | Na suhi ponvi jih pogrej po pol minute na vsaki strani. Zavij v krpo, da ostanejo mehke. | tortilje
Zloži | Meso, dodatki, žlica kisle smetane in kapljica limete. | kisla, limeta`,
  'Če je preostro, dodaj kislo smetano. // Če tortilje pokajo, jih pogrej nad paro ali jih navlaži.');

R('curry', 'Kremni piščančji curry', 'glavno', 35, 1, 4, 'Blag in kremast. Ena ponev in riž.', 'brezpecice hitro', `
prsi | 600 | g |||!
cebula | 1 | kos
cesen | 3 | strok
ingver | 3 | cm
curry | 2 | žlici |||!
koncentrat | 2 | žlici
kokosovo | 4 | dl
jogurt | 100 | g
maslo | 30 | g
riz | 300 | g
limeta | 0.5 | kos
petersilj | 1 | pest
sol | 1 | žlička`, 'Globoka ponev; Lonec za riž; Strgalnik', `
Mariniraj | Piščanca nareži na kocke in zmešaj z jogurtom, soljo in žlico curryja. | prsi, jogurt, sol, curry | 10
Skuhaj riž | Riž speri, prilij 6 dl vode, posoli in kuhaj pokrito. | riz | 15
Popeci meso | Na maslu ga z vseh strani zapeci in daj na krožnik. V sredini je lahko še surov. | maslo | 6
Naredi osnovo | V isti ponvi zmehčaj čebulo. Dodaj česen, ingver, preostali curry in koncentrat, praži 1 minuto. | cebula, cesen, ingver, curry, koncentrat | 6 | Začimbe na maščobi zadišijo. V vodi ostanejo dolgočasne.
Prilij kokosovo mleko | Prilij ga, vrni meso in rahlo kuhaj, dokler ni omaka gosta in meso v sredini belo. | kokosovo | 10
Dokončaj | Dodaj limetin sok, potresi s peteršiljem in postrezi z rižem. | limeta, petersilj`,
  'Če je preostro, dodaj jogurt in žličko sladkorja. // Če je preredko, kuhaj odkrito še 5 minut.');

R('shakshuka', 'Šakšuka', 'glavno', 30, 1, 3, 'Jajca v paradižnikovi omaki. Za zajtrk ali hitro večerjo.', 'brezmesa hitro brezpecice', `
jajca | 6 | kos |||!
pasata | 700 | g |||!
paprika | 1 | kos
cebula | 1 | kos
cesen | 3 | strok
sladkapaprika | 2 | žlički
kumina | 1 | žlička
cili | 1 | ščepec
feta | 80 | g
oljcno | 3 | žlice
petersilj | 1 | pest
kruh | 6 | rezin
sol | 0 | po okusu`, 'Široka ponev s pokrovko; Kuhalnica', `
Zmehčaj zelenjavo | Čebulo in papriko na olju praži, da se zmehčata. | oljcno, cebula, paprika | 8
Dodaj začimbe | Dodaj česen, mleto papriko, kumino in čili. Mešaj pol minute. | cesen, sladkapaprika, kumina, cili
Skuhaj omako | Prilij mezgo, posoli in kuhaj, da se zgosti. | pasata, sol | 10 | Ko potegneš s kuhalnico po dnu, mora za njo ostati sled.
Ubij jajca | Z žlico naredi 6 vdolbin in v vsako ubij jajce. | jajca || Jajce najprej ubij v skodelico, potem ga zlij v vdolbino.
Pokrij | Pokrij in kuhaj na nizkem ognju, da je beljak trd. || 6
Postrezi | Nadrobi feto, potresi peteršilj in postrezi kar iz ponve s kruhom. | feta, petersilj, kruh`,
  'Če je beljak še prozoren, pokrij in počakaj še 2 minuti. // Če je omaka kisla, dodaj pol žličke sladkorja.');

/* ---------- PREDJEDI, JUHE, PRILOGE ---------- */
R('bucna', 'Bučna juha', 'predjed', 40, 1, 4, 'Žametna, z bučnim oljem in semeni.', 'brezmesa brezpecice jesen', `
buca | 1 | kg |||!
cebula | 1 | kos
krompir | 1 | kos
cesen | 1 | strok
jusna | 1 | l
smetana | 1 | dl
maslo | 30 | g
ingver | 1 | cm
bucnoolje | 2 | žlici
bucnice | 3 | žlice
sol | 0 | po okusu
poper | 0 | po okusu`, 'Velik lonec; Palični mešalnik', `
Nareži | Bučo prereži, izdolbi semena in jo z lupino vred nareži na kocke. Nareži še krompir in čebulo. | buca, krompir, cebula || Hokaido ima užitno lupino. Maslenko olupi.
Popraži | Na maslu zmehčaj čebulo, česen in ingver, dodaj bučo in praži. | maslo, cebula, cesen, ingver, buca | 6
Kuhaj | Dodaj krompir, zalij z juho in kuhaj, da se buča pod žlico zmečka. | krompir, jusna | 20
Popeci semena | Bučna semena na suhi ponvi praži, da začnejo pokati. | bucnice | 3
Zmiksaj | Lonec odstavi, zmiksaj do gladkega, vmešaj smetano ter začini. | smetana, sol, poper || Pazi, vroča juha rada brizga. Mešalnik naj bo ves pod gladino.
Postrezi | V krožnik, vrtinec bučnega olja in semena na vrh. | bucnoolje, bucnice`,
  'Če je pregosta, prilij vrelo vodo. // Če je pusta, dodaj kapljico kisa in še malo soli.');

R('cezar', 'Cezarjeva solata s piščancem', 'predjed', 30, 1, 4, 'Dovolj za lahko kosilo.', 'hitro brezpecice', `
rimska | 2 | glavi |||!
prsi | 400 | g
kruh | 3 | rezine
parmezan | 50 | g
majoneza | 5 | žlic
gorcica | 1 | žlička
limona | 0.5 | kos
cesen | 1 | strok
oljcno | 3 | žlice
sol | 0 | po okusu
poper | 0 | po okusu`, 'Ponev; Velika skleda; Strgalnik', `
Speci piščanca | Fileje posoli, popopraj in na olju peci 6 minut na vsaki strani. V sredini mora biti bel, 74 °C. | prsi, oljcno, sol, poper | 12
Naredi kruhove kocke | Kruh nareži na kocke in ga v isti ponvi na olju popeci, da hrusta. | kruh, oljcno | 5
Zmešaj preliv | Majonezo, gorčico, limonin sok, strt česen in polovico parmezana gladko zmešaj. | majoneza, gorcica, limona, cesen, parmezan || Pregost? Dodaj žlico vode.
Pripravi solato | Solato operi, zelo dobro osuši in natrgaj. | rimska || Na mokri solati preliv zdrsne dol.
Združi | Solato premešaj s prelivom. Na vrh daj narezanega piščanca, kruh in sir. | parmezan`,
  'Če je preliv preoster, dodaj žlico jogurta. // Če je piščanec suh, naj po peki 5 minut počiva, preden ga narežeš.');

R('krompir', 'Hrustljav krompir iz pečice', 'predjed', 60, 1, 4, 'Priloga, ki ponavadi izgine prva.', 'brezmesa klasika', `
krompir | 1.2 | kg |||!
oljcno | 5 | žlic
cesen | 3 | strok
petersilj | 1 | pest
soda | 0.5 | žličke || Izpusti in krompir v cedilu močneje pretresi
sol | 2 | žlički
poper | 0 | po okusu`, 'Velik pekač; Lonec; Cedilo', `
Segrej pečico | Pečico nastavi na 220 °C, pekač pusti v njej. ||
Skuhaj na pol | Krompir nareži na krhlje in ga v slani vodi s sodo kuhaj, da je na robu mehak. | krompir, sol, soda | 8 | Soda zmehča površino in ta se potem bolj zapeče.
Pretresi | Odcedi, počakaj minuto, da se posuši, in v cedilu močno pretresi. Robovi naj bodo razcefrani. || 1
Naolji | Zmešaj z oljem in poprom ter stresi na vroč pekač v eno plast. | oljcno, poper || Če je nagneten, se duši. Raje vzemi dva pekača.
Peci | Peci 40 minut. Po 25 minutah ga obrni. || 40
Dodaj česen | Na vroč krompir potresi drobno nasekljan česen in peteršilj ter premešaj. | cesen, petersilj || Česen v pečici zagreni, zato pride šele na koncu.`,
  'Če ni hrustljav, vklopi ventilator in peci še 8 minut. // Če se je prijel, počakaj 3 minute, potem sam odstopi.');

R('focaccia', 'Fokača', 'predjed', 45, 1, 8, 'Brez gnetenja. Zunaj hrusta, znotraj je kot oblak.', 'brezmesa', `
ostramoka | 500 | g |||!
kvas | 7 | g |||!
sol | 10 | g
oljcno | 6 | žlic |||!
med | 1 | žlička
rozmarin | 2 | vejici
olive | 50 | g`, 'Pekač približno 25 × 35 cm; Velika skleda; Kuhalnica', `
Zmešaj | V 4 dl mlačne vode raztopi kvas in med. Dodaj moko in sol ter s kuhalnico zmešaj v lepljivo testo. | kvas, med, ostramoka, sol || Testo je prav, če se lepi. Ne dodajaj moke.
Vzhajaj | Prelij z žlico olja, pokrij in počakaj, da se podvoji. | oljcno | 90 | Ali čez noč v hladilniku, okus bo boljši.
V pekač | Pekač dobro naolji, zvrni testo in ga z mastnimi rokami raztegni do roba. Naj počiva. | oljcno | 30
Naredi luknje | Pečica na 220 °C. S prsti naredi luknje do dna, prelij z oljem in obloži z olivami, rožmarinom in soljo. | oljcno, olive, rozmarin, sol
Peci | Peci, dokler ni zlata in spodaj hrustljava. || 23
Ohladi | Takoj jo prestavi na rešetko in počakaj 10 minut. || 10`,
  'Če je bleda, jo peci še 4 minute na najvišji rešetki. // Če testo sploh ni vzhajalo, je bil kvas star; iz testa speci tanke lepinje v ponvi.', '2 uri vzhajanja');

/* ---------- NAJLAŽJE ---------- */
R('jajca', 'Umešana jajca', 'glavno', 10, 1, 2, 'Kremasta, v desetih minutah na mizi.', 'hitro lahko brezmesa', `
jajca | 5 | kos |||!
maslo | 20 | g
mleko | 2 | žlici
kruh | 4 | rezine
sol | 1 | ščepec
poper | 1 | ščepec`, 'Ponev; Kuhalnica; Skleda in vilice', `
Zmešaj jajca | Jajca ubij v skledo, dodaj mleko in sol. Z vilicami dobro premešaj. | jajca, mleko, sol
Stopi maslo | Ponev daj na srednji ogenj in v njej stopi maslo. Ne sme porjaveti. | maslo | 1
Počasi mešaj | Vlij jajca. S kuhalnico jih ves čas počasi porivaj z roba proti sredini. || 3
Odstavi | Ponev odstavi, ko so jajca še malo sijoča, a nikjer več tekoča. Popopraj in postrezi s kruhom. | poper, kruh || V vroči ponvi se še malo strdijo.`,
  'Če so suha, vmešaj košček masla. // Če so še tekoča, jih daj nazaj na ogenj za pol minute.');

R('snite', 'Pohane šnite', 'sladko', 15, 1, 3, 'Za star kruh in za dobro jutro.', 'hitro lahko brezmesa', `
kruh | 6 | rezin | Kruh, lahko je star | Toast ali štruca |!
jajca | 3 | kos |||!
mleko | 1.5 | dl
olje | 4 | žlice
sladkor | 2 | žlici
cimet | 1 | žlička
sol | 1 | ščepec`, 'Ponev; Globok krožnik; Papirnate brisače', `
Zmešaj jajca in mleko | V globokem krožniku z vilicami zmešaj jajca, mleko in sol. | jajca, mleko, sol
Segrej olje | V ponvi na srednjem ognju segrej olje. | olje | 2
Pomoči kruh | Rezino na hitro pomoči z obeh strani in jo pusti, da se malo odcedi. | kruh
Opeci | Peci 2 minuti, da je spodaj zlata. Obrni in peci še 2 minuti. || 2
Potresi | Daj na papirnato brisačo, potem potresi s sladkorjem in cimetom. | sladkor, cimet`,
  'Če kruh razpada, ga pomakaj krajše. // Če so zunaj temne, znotraj pa mokre, zmanjšaj ogenj.');

R('toast', 'Topli sendvič s sirom in šunko', 'glavno', 10, 1, 2, 'Hrustljav zunaj, raztegljiv znotraj.', 'hitro lahko', `
kruh | 4 | rezine | Toast ali kruh | Lepinja ali bageta |!
cedar | 4 | rezine | Sir v rezinah | Katerikoli sir, ki se topi |!
sunka | 4 | rezine
maslo | 20 | g`, 'Ponev s pokrovko ali toaster', `
Namaži | Vsako rezino kruha na eni strani na tanko namaži z maslom. Ta stran gre ven. | kruh, maslo
Zloži | Na nenamazano stran daj sir, šunko in še en sir. Pokrij z drugo rezino. | cedar, sunka
Opeci | Daj v ponev na nizek ogenj in pokrij, da se sir stopi. || 3
Obrni | Obrni in peci še 3 minute brez pokrovke, da je hrustljav. || 3`,
  'Če je kruh že temen, sir pa trd, zmanjšaj ogenj in pokrij. // Če imaš toaster, ga peci v njem, dokler ni zlat.');

R('pesto', 'Testenine s pestom', 'glavno', 15, 1, 4, 'Skuhaš testenine, primešaš pesto, konec.', 'hitro lahko brezmesa', `
spageti | 400 | g | Testenine, katerekoli ||!
pesto | 190 | g | Pesto (1 kozarček) ||!
solata | 1 | pest | Rukola ali solata
parmezan | 40 | g
sol | 1 | žlica`, 'Velik lonec; Cedilo', `
Zavri vodo | Velik lonec vode daj na močan ogenj. Ko zavre, dodaj sol. | sol
Skuhaj testenine | Stresi jih v vodo in kuhaj toliko, kot piše na embalaži. | spageti | 10 | Pol skodelice te vode prihrani.
Zmešaj | Testenine odcedi, lonec odstavi z ognja. Vmešaj pesto in malo prihranjene vode. | pesto || Pesta ne kuhaj, ker potemni.
Postrezi | Dodaj rukolo in na vrh naribaj sir. | solata, parmezan`,
  'Če so suhe, dodaj žlico vode od kuhanja. // Če je preslano, primešaj žlico kisle smetane.');

R('mlecniriz', 'Mlečni riž', 'sladko', 35, 1, 4, 'Okus po otroštvu, z marmelado na vrhu.', 'lahko brezmesa', `
rizrizota | 200 | g | Okroglozrnat riž | Katerikoli beli riž, ki ni predkuhan |!
mleko | 1 | l |||!
sladkor | 3 | žlice
vanilija | 1 | vrečka
maslo | 20 | g
marmelada | 4 | žlice
sol | 1 | ščepec`, 'Lonec z debelim dnom; Kuhalnica', `
Segrej mleko | Mleko, vanilijo in sol počasi segrej, da začne ob robu brbotati. | mleko, vanilija, sol || Ostani zraven, mleko hitro pobegne.
Dodaj riž | Vsuj riž, premešaj in zmanjšaj na najnižji ogenj. | rizrizota
Kuhaj | Kuhaj počasi in večkrat premešaj po dnu, da se ne prime. || 25
Osladi | Ko je riž mehak, vmešaj sladkor in maslo. Pokrij in počakaj 5 minut. | sladkor, maslo | 5
Postrezi | Na vsak krožnik daj žlico marmelade. | marmelada`,
  'Če je pregost, prilij malo mleka. // Če se je prijel, ga prelij v drug lonec in dna ne strgaj.');

R('smuti', 'Bananin napitek', 'sladko', 5, 1, 2, 'Pet minut in en mešalnik.', 'hitro lahko brezmesa', `
banane | 2 | kos |||!
mleko | 3 | dl
jogurt | 150 | g
med | 1 | žlica
cimet | 1 | ščepec`, 'Mešalnik ali palični mešalnik', `
Nareži banani | Banani olupi in nareži na koščke. | banane
Vse v mešalnik | Dodaj mleko, jogurt, med in cimet. | mleko, jogurt, med, cimet
Zmiksaj | Miksaj, da je gladko in penasto. Takoj nalij v kozarce. || 1`,
  'Če je pregost, prilij mleko. // Če ni dovolj sladek, dodaj še žličko medu.');

R('makaroni', 'Makaroni z mesom', 'glavno', 30, 1, 4, 'Domača klasika iz ene ponve in enega lonca.', 'hitro lahko otroci testenine klasika', `
spageti | 400 | g | Makaroni ali peresniki ||!
mleto | 400 | g |||!
cebula | 1 | kos
cesen | 2 | strok
pasata | 500 | g
olje | 2 | žlici
origano | 1 | žlička
parmezan | 40 | g | Nariban sir | Katerikoli trd sir
sol | 1 | žlica
poper | 1 | ščepec`, 'Velik lonec; Velika ponev; Cedilo', `
Nareži čebulo | Čebulo in česen nareži na majhne koščke. | cebula, cesen
Popeci meso | Na močnem ognju segrej olje in popeci čebulo ter meso, da ni nikjer več rdeče. | olje, mleto | 8 | Pusti ga, da na dnu malo porjavi. To je največ okusa.
Dodaj omako | Dodaj česen, pasato, origano, pol žličke soli in poper. Zmanjšaj ogenj in kuhaj. | cesen, pasata, origano, poper | 15
Skuhaj makarone | V velikem loncu zavri vodo, dodaj sol in skuhaj makarone, kot piše na embalaži. | spageti, sol | 10
Zmešaj | Makarone odcedi, stresi v omako, premešaj in potresi s sirom. | parmezan`,
  'Če je omaka kisla, dodaj pol žličke sladkorja. // Če je suho, prilij malo vroče vode.');

R('smetanov', 'Piščanec v smetanovi omaki', 'glavno', 30, 1, 4, 'Mehko meso in omaka, ki jo pomažeš s kruhom.', 'hitro lahko brezpecice', `
prsi | 600 | g |||!
smetana | 2.5 | dl | Smetana za kuhanje | Kisla smetana, dodaj jo čisto na koncu |!
cebula | 1 | kos
cesen | 2 | strok
maslo | 20 | g
olje | 1 | žlica
limona | 0.5 | kos
petersilj | 1 | pest
riz | 300 | g | Riž za prilogo | Testenine ali krompir
sol | 1 | žlička
poper | 1 | ščepec`, 'Velika ponev; Lonec za riž', `
Skuhaj riž | Riž operi, prilij 6 dl vode in malo soli. Pokrij in kuhaj na najnižjem ognju. | riz, sol | 15
Zapeci meso | Meso posoli in popopraj. Na olju in maslu ga peci 5 minut na vsaki strani, potem ga daj na krožnik. | prsi, olje, maslo, poper | 10
Popeci čebulo | V isti ponvi popeci narezano čebulo, da je mehka. Na koncu dodaj česen. | cebula, cesen | 5
Prilij smetano | Prilij smetano, z dna postrgaj, kar se je prijelo, in vrni meso. Rahlo kuhaj. | smetana | 6 | Meso je gotovo, ko je v sredini povsem belo.
Postrezi | Iztisni malo limone, potresi s peteršiljem in daj k rižu. | limona, petersilj`,
  'Če je omaka preredka, jo kuhaj še 3 minute. // Če je pregosta, prilij malo vode.');

R('prazenriz', 'Pražen riž z zelenjavo in jajcem', 'glavno', 20, 1, 3, 'Najboljše, kar lahko narediš iz ostankov riža.', 'hitro lahko brezmesa brezpecice', `
riz | 250 | g | Riž, lahko od včeraj ||!
jajca | 3 | kos
korenje | 1 | kos
paprika | 1 | kos
koruza | 150 | g
cebula | 1 | kos
olje | 3 | žlice
sojina | 3 | žlice
poper | 1 | ščepec`, 'Velika ponev; Lonec', `
Skuhaj riž | Riž skuhaj v dvakrat toliko vode in ga pusti, da se ohladi. Če ga imaš od včeraj, to preskoči. | riz | 15 | Kuhan riž hrani v hladilniku največ en dan.
Nareži zelenjavo | Čebulo, korenje in papriko nareži na majhne kocke. | cebula, korenje, paprika
Popeci zelenjavo | Na močnem ognju jo na olju popeci, da se malo zmehča. Dodaj koruzo. | olje, koruza | 5
Dodaj jajca | Zelenjavo potisni na stran, na prazno ubij jajca in jih premešaj, da se strdijo. | jajca | 2
Dodaj riž | Stresi riž, prelij s sojino omako in mešaj, da je vse vroče. | riz, sojina, poper | 4`,
  'Če se riž lepi, dodaj žlico olja in ga ne mešaj preveč. // Če je preslano, vmešaj še eno jajce.');

R('paradiznikova', 'Paradižnikova juha', 'predjed', 25, 1, 4, 'Iz pločevinke pelatov, a je nihče ne bo prepoznal.', 'hitro lahko brezmesa brezpecice', `
pelati | 800 | g |||!
cebula | 1 | kos
cesen | 2 | strok
maslo | 30 | g
jusna | 5 | dl
smetana | 1 | dl
sladkor | 1 | žlička
kruh | 4 | rezine
sol | 1 | žlička
poper | 1 | ščepec`, 'Lonec; Palični mešalnik', `
Popeci čebulo | Čebulo in česen nareži ter na maslu počasi popeci, da sta mehka. | cebula, cesen, maslo | 5
Skuhaj | Dodaj pelate, juho, sladkor, sol in poper. Kuhaj na srednjem ognju. | pelati, jusna, sladkor, sol, poper | 15 | Sladkor ne sladi, ampak vzame kislino.
Zmiksaj | Lonec odstavi in zmiksaj, da je gladko. Mešalnik naj bo ves pod gladino, da ne brizga. ||
Dodaj smetano | Vmešaj smetano in postrezi s popečenim kruhom. | smetana, kruh`,
  'Če je pregosta, prilij vročo vodo. // Če nimaš mešalnika, čebulo nareži zelo drobno in juho pusti tako.');

R('fizolova', 'Fižolova enolončnica', 'glavno', 45, 1, 6, 'Poceni, nasitna in naslednji dan še boljša.', 'lahko brezpecice klasika', `
fizol | 800 | g | Fižol v pločevinki, 2 kosa | Čičerika ali leča iz pločevinke |!
krompir | 500 | g
slanina | 150 | g | Prekajena slanina ali klobasa | Brez mesa: izpusti in dodaj žličko dimljene paprike
cebula | 1 | kos
korenje | 2 | kos
cesen | 2 | strok
koncentrat | 2 | žlici
sladkapaprika | 1 | žlica
lovor | 1 | list
olje | 1 | žlica
sol | 1 | žlička`, 'Velik lonec', `
Nareži | Krompir, korenje, čebulo in slanino nareži na kocke. | krompir, korenje, cebula, slanina
Popeci slanino | V loncu na olju popeci slanino in čebulo, da zadiši. | slanina, cebula, olje | 6
Dodaj začimbe | Lonec za trenutek odstavi, vmešaj papriko, česen in koncentrat. | sladkapaprika, cesen, koncentrat
Kuhaj | Dodaj krompir, korenje, lovor in sol. Prilij liter vode in kuhaj. | krompir, korenje, lovor, sol | 20
Dodaj fižol | Fižol odcedi in splakni, dodaj ga v lonec in kuhaj še malo. | fizol | 8`,
  'Če je preredka, nekaj krompirja zmečkaj kar v loncu. // Če je preslana, dodaj še en krompir in vodo.');

R('kolac', 'Jogurtov kolač', 'sladko', 50, 1, 12, 'Meriš kar z jogurtovim lončkom, tehtnice ne rabiš.', 'lahko brezmesa otroci', `
jogurt | 180 | g | Navadni jogurt, 1 lonček ||!
jajca | 3 | kos
sladkor | 200 | g | Sladkor, 1 lonček
olje | 120 | ml | Olje, dve tretjini lončka
moka | 330 | g | Moka, 3 lončki ||!
pecilni | 1 | vrečka
limona | 1 | kos | Limonina lupinica
vprahu | 2 | žlici
sol | 1 | ščepec`, 'Pekač za šarkelj ali navaden model; Skleda; Metlica', `
Segrej pečico | Pečico nastavi na 180 °C. Pekač namaži z oljem in potresi z moko. ||
Zmešaj mokro | Jogurt, jajca, sladkor, olje in naribano lupinico zmešaj z metlico. | jogurt, jajca, sladkor, olje, limona
Dodaj moko | Dodaj moko, pecilni prašek in sol. Mešaj samo, dokler ni gladko. | moka, pecilni, sol
Peci | Vlij v pekač in peci 35 do 40 minut. Zobotrebec iz sredine mora biti suh. || 35 | Prvih 25 minut pečice ne odpiraj.
Ohladi | Počakaj 10 minut, zvrni na krožnik in potresi s sladkorjem v prahu. | vprahu | 10`,
  'Če je v sredini še moker, peci 5 minut dlje. // Če se prime, na pekač položi mokro krpo in počakaj 5 minut.');

/* ---------- ŠE VEČ SLANEGA ---------- */
R('sirovi', 'Makaroni s sirom', 'glavno', 25, 1, 4, 'Kremasti, raztegljivi, za prste obliznit.', 'otroci testenine brezmesa', `
spageti | 400 | g | Makaroni ali školjke | Katerekoli kratke testenine |!
sir | 250 | g |||!
mleko | 6 | dl
maslo | 50 | g
moka | 50 | g
gorcica | 1 | žlička
sol | 1 | žlica
poper | 1 | ščepec`, 'Velik lonec; Manjši lonec; Metlica; Strgalnik', `
Skuhaj makarone | V slani vodi jih skuhaj minuto manj, kot piše na embalaži. Odcedi. | spageti, sol | 8
Začni omako | V loncu stopi maslo, vmešaj moko in mešaj eno minuto. | maslo, moka | 1
Prilij mleko | Mleko prilivaj počasi in ves čas mešaj z metlico, da se zgosti. | mleko | 5
Stopi sir | Ogenj ugasni. Vmešaj nariban sir, gorčico in poper, da je gladko. | sir, gorcica, poper || Na vročem ognju se sir zrnati.
Zmešaj | Stresi makarone v omako, premešaj in takoj postrezi. | spageti || Za skorjico jih daj še 10 minut pod žar.`,
  'Če je pregosto, prilij malo mleka. // Če so grudice, omako zmiksaj, preden dodaš sir.');

R('rebrca', 'Pečena BBQ rebrca', 'glavno', 180, 1, 4, 'Tako mehka, da sama padejo s kosti.', 'praznik', `
rebrca | 1.5 | kg |||!
bbq | 250 | ml |||!
rjavi | 2 | žlici
sladkapaprika | 2 | žlici
cesen | 2 | strok
sol | 2 | žlički
poper | 1 | žlička`, 'Velik pekač; Alu folija; Čopič', `
Natri meso | Zmešaj sladkor, papriko, sol, poper in strt česen ter s tem natri rebrca. | rebrca, rjavi, sladkapaprika, cesen, sol, poper || Če imaš čas, naj počivajo čez noč.
Zavij | Rebrca tesno zavij v folijo in daj na pekač. Pečico nastavi na 150 °C. ||
Peci počasi | Peci dve uri in pol. Meso se mora umakniti od konca kosti. || 150
Namaži | Folijo previdno odpri, ker ven puhne para. Namaži z omako. | bbq
Zapeci | Brez folije peci na 220 °C, da se omaka zasveti in malo zapeče. || 15 | Glej zraven, sladkor hitro potemni.`,
  'Če so še trda, jih zavij nazaj in peci še pol ure. // Če se omaka žge, pekač prestavi nižje.');

R('pulled', 'Trgana svinjina v žemlji', 'glavno', 240, 1, 8, 'Pečica dela štiri ure, ti pet minut.', 'praznik', `
plece | 2 | kg |||!
bbq | 300 | ml |||!
zemlje | 8 | kos
cebula | 2 | kos
sladkapaprika | 2 | žlici
rjavi | 2 | žlici
kis | 2 | žlici
sol | 1 | žlica
poper | 1 | žlička`, 'Globok pekač ali lonec za pečico; Alu folija; Dve vilici', `
Natri meso | Zmešaj papriko, sladkor, sol in poper in s tem dobro natri meso. | plece, sladkapaprika, rjavi, sol, poper
V pekač | Na dno daj narezano čebulo, nanjo meso. Prilij 2 dl vode in kis, tesno pokrij. | cebula, kis
Peci počasi | Peci na 150 °C tri ure in pol, dokler se meso ne trga z vilicami. || 210
Raztrgaj | Počakaj 15 minut, potem meso z dvema vilicama raztrgaj na nitke. || 15
Dodaj omako | Vmešaj BBQ omako in nekaj žlic soka iz pekača. | bbq
Postrezi | Naloži v popečene žemlje. | zemlje || Zraven paše zeljna solata.`,
  'Če se ne trga, peci še 30 minut. // Če je suho, dodaj sok iz pekača.');

R('krilca', 'Pekoča piščančja krilca', 'glavno', 55, 1, 4, 'Hrustljava iz pečice, brez cvrtja.', 'otroci', `
krilca | 1.2 | kg |||!
pecilni | 1 | žlica
maslo | 50 | g
bbq | 150 | ml
med | 1 | žlica
cili | 1 | ščepec
kisla | 150 | g | Kisla smetana za pomako
cesen | 1 | strok
sol | 2 | žlički`, 'Pekač z rešetko ali papirjem; Skleda; Papirnate brisače', `
Osuši | Krilca s papirjem dobro osuši. Mokra ne bodo hrustljava. | krilca
Posuj | Premešaj jih s pecilnim praškom in soljo. Položi narazen na pekač. | pecilni, sol || Pecilni prašek osuši kožo. Ne uporabi sode.
Peci | Peci na 220 °C. Na polovici jih obrni. || 45
Naredi omako | Stopi maslo, vmešaj BBQ omako, med in čili. | maslo, bbq, med, cili | 3
Obleci | Vroča krilca premešaj v omaki. Zraven daj kislo smetano s strtim česnom. | kisla, cesen`,
  'Če niso hrustljava, jih peci še 8 minut, šele nato dodaj omako. // Če je preostro, dodaj med.');

R('steak', 'Steak z maslom in česnom', 'glavno', 20, 2, 2, 'Kot v restavraciji, samo ponev mora biti res vroča.', 'hitro brezpecice praznik', `
biftek | 500 | g | Goveji steak, 2 kosa ||!
maslo | 40 | g
cesen | 3 | strok
rozmarin | 2 | vejici
olje | 1 | žlica
sol | 1 | žlička
poper | 1 | ščepec`, 'Težka ponev; Papirnate brisače; Prijemalka', `
Ogrej meso | Steak vzemi iz hladilnika, osuši in posoli. | biftek, sol | 30
Razbeli ponev | Ponev z oljem segrej, da se začne skoraj kaditi. | olje | 3
Peci | Položi meso in ga ne premikaj. Za srednje pečenega 3 minute na vsako stran. || 3
Obrni | Obrni in peci še 3 minute. || 3
Polivaj z maslom | Ogenj zmanjšaj, dodaj maslo, strt česen in rožmarin. Z žlico polivaj meso. | maslo, cesen, rozmarin | 1
Počivaj | Meso daj na desko in počakaj, preden ga narežeš. Popopraj. | poper | 6 | Če ga narežeš takoj, ves sok odteče.`,
  'Če je v sredini premalo pečen, ga za 3 minute daj v pečico na 180 °C. // Če se maslo žge, odstavi ponev.');

R('quesadilla', 'Quesadilla s piščancem in sirom', 'glavno', 25, 1, 4, 'Hrustljava tortilja, polna raztegljivega sira.', 'hitro brezpecice otroci', `
tortilje | 4 | kos |||!
sir | 250 | g |||!
prsi | 300 | g
koruza | 100 | g
sladkapaprika | 1 | žlička
olje | 1 | žlica
kisla | 150 | g
sol | 1 | ščepec`, 'Ponev; Strgalnik', `
Popeci piščanca | Piščanca nareži na majhne koščke, začini s papriko in soljo ter na olju popeci, da v sredini ni rožnat. | prsi, sladkapaprika, sol, olje | 7
Nadevaj | Na pol tortilje daj sir, piščanca in koruzo, na vrh še malo sira. Prepogni. | tortilje, sir, koruza || Sir na obeh straneh je lepilo.
Opeci | Na suhi ponvi peci na srednjem ognju, da je spodaj zlata. || 3
Obrni | Previdno obrni in peci še toliko. || 3
Postrezi | Razreži na trikotnike, zraven daj kislo smetano. | kisla`,
  'Če se sir ne stopi, ponev pokrij in zmanjšaj ogenj. // Če nadev pada ven, ga daj manj.');

R('ocvrt', 'Hrustljav ocvrt piščanec', 'glavno', 50, 2, 4, 'Debela hrustljava skorja in sočno meso.', 'brezpecice otroci', `
bedra | 1 | kg | Piščančja bedra brez kosti | Piščančji file ali krilca |!
jogurt | 250 | g
moka | 250 | g
skrob | 50 | g
sladkapaprika | 1 | žlica
cesen | 2 | strok
olje | 1 | l | Olje za cvrtje
sol | 2 | žlički
poper | 1 | žlička`, 'Globok lonec; Dve skledi; Papirnate brisače; Termometer, če ga imaš', `
Namoči meso | Meso nareži na večje kose. Zmešaj jogurt, strt česen in polovico soli ter meso namoči. | bedra, jogurt, cesen, sol | 30
Zmešaj moko | Moko, škrob, papriko, poper in preostalo sol zmešaj v drugi skledi. | moka, skrob, sladkapaprika, poper, sol
Povaljaj | Meso iz jogurta daj naravnost v moko in jo močno pritisni ob meso. || Grudice moke so dobre, postanejo hrustljave.
Segrej olje | Olja naj bo za 4 cm, lonec največ do polovice poln. Pripravljeno je pri 170 °C. | olje | 6 | Od vročega olja ne hodi stran. Če se vname, pokrij s pokrovko, nikoli ne zalivaj z vodo.
Ocvri | Ocvri po nekaj kosov naenkrat, da so temno zlati. || 8
Preveri | En kos prereži. V sredini ne sme biti rožnat, 74 °C. Odcedi na papirju. ||`,
  'Če je skorja temna, meso pa surovo, ga dokončaj 10 minut v pečici na 180 °C. // Če je mastno, olje ni bilo dovolj vroče.');

R('pecenka', 'Svinjska pečenka s hrustljavo kožo', 'glavno', 150, 2, 6, 'Koža poka, meso se topi.', 'klasika praznik', `
trebuh | 1.5 | kg |||!
krompir | 1 | kg
cebula | 2 | kos
cesen | 4 | strok
kumina | 1 | žlička
olje | 1 | žlica
sol | 1 | žlica
poper | 1 | žlička`, 'Globok pekač; Oster nož; Papirnate brisače', `
Zareži kožo | Kožo z ostrim nožem zareži na vsak centimeter, a ne v meso. Dobro jo osuši. | trebuh
Začini | V zareze vtri sol. Meso spodaj natri s česnom, kumino in poprom. | sol, cesen, kumina, poper
V pekač | Na dno daj čebulo in 3 dl vode. Meso položi s kožo navzgor, koža naj ostane suha. | cebula
Peci počasi | Peci na 160 °C eno uro in pol. || 90
Dodaj krompir | Krompir nareži, naolji, posoli in ga daj okrog mesa. | krompir, olje, sol | 30
Naredi skorjo | Pečico daj na 230 °C in peci, da koža naraste in poka. || 15 | Glej zraven, hitro se zažge.
Počivaj | Počakaj 15 minut, potem nareži. || 15`,
  'Če koža ni hrustljava, jo odreži in samo njo peci pod žarom. // Če zmanjka vode na dnu, jo dolij.');

R('kroglice', 'Mesne kroglice v mezgi', 'glavno', 45, 1, 4, 'Mehke kroglice v gladki paradižnikovi omaki.', 'otroci brezpecice', `
mleto | 500 | g |||!
pasata | 700 | g |||!
drobtine | 60 | g
mleko | 1 | dl
jajca | 1 | kos
cebula | 1 | kos
cesen | 2 | strok
parmezan | 40 | g
olje | 2 | žlici
origano | 1 | žlička
spageti | 350 | g | Špageti za prilogo | Pire krompir ali kruh
sol | 2 | žlički`, 'Velika ponev; Skleda; Lonec', `
Zmešaj | Drobtine prelij z mlekom, počakaj minuto. Dodaj meso, jajce, sir in žličko soli. | drobtine, mleko, mleto, jajca, parmezan, sol || Namočene drobtine naredijo mehke kroglice.
Oblikuj | Z mokrimi rokami naredi kroglice, velike kot oreh. ||
Zapeci | Na olju jih zapeci z vseh strani, potem jih daj na krožnik. | olje | 6
Naredi omako | V isti ponvi zmehčaj drobno čebulo in česen, prilij mezgo, dodaj origano in sol. | cebula, cesen, pasata, origano, sol | 5
Kuhaj skupaj | Vrni kroglice in pokrito kuhaj na nizkem ognju. || 15
Skuhaj špagete | Medtem skuhaj špagete in jih postrezi zraven. | spageti | 10`,
  'Če razpadajo, v maso dodaj žlico drobtin. // Če je omaka kisla, dodaj pol žličke sladkorja.');

R('musaka', 'Krompirjeva musaka', 'glavno', 100, 3, 6, 'Plasti krompirja, mesa in zlate skorje.', 'klasika', `
krompir | 1.2 | kg |||!
mleto | 600 | g |||!
cebula | 2 | kos
cesen | 2 | strok
pasata | 200 | g
sladkapaprika | 1 | žlica
jajca | 3 | kos
kisla | 200 | g
mleko | 2 | dl
sir | 100 | g
olje | 3 | žlice
sol | 2 | žlički
poper | 1 | žlička`, 'Pekač približno 25 × 35 cm; Ponev; Lonec; Skleda', `
Skuhaj krompir | Krompir olupi, nareži na pol centimetra in kuhaj v slani vodi. Ostati mora čvrst. | krompir, sol | 7
Popeci meso | Na olju zmehčaj čebulo, dodaj meso in ga zapeci. | olje, cebula, mleto | 12
Začini | Dodaj česen, papriko, mezgo, sol in poper ter kuhaj, da se zgosti. | cesen, sladkapaprika, pasata, sol, poper | 8
Zloži | V naoljen pekač daj polovico krompirja, vse meso in preostali krompir. ||
Prelij | Jajca, kislo smetano in mleko zmešaj, prelij in potresi s sirom. | jajca, kisla, mleko, sir
Peci | Peci na 190 °C, da je vrh zlat in se preliv strdi. || 40
Počakaj | Pusti 15 minut, da se lepo reže. || 15`,
  'Če je v sredini tekoča, peci še 10 minut. // Če vrh temni, ga pokrij s folijo.');

R('stroganov', 'Goveji stroganov', 'glavno', 40, 2, 4, 'Mehki trakovi mesa v gobovi smetani.', 'brezpecice', `
biftek | 500 | g | Goveji ramstek | Piščančji ali svinjski file |!
gobe | 300 | g
cebula | 1 | kos
kisla | 200 | g
jusna | 2 | dl
gorcica | 1 | žlica
moka | 1 | žlica
maslo | 40 | g
olje | 1 | žlica
spageti | 350 | g | Široki rezanci | Riž ali pire
sol | 1 | žlička
poper | 1 | žlička`, 'Velika ponev; Lonec', `
Nareži | Meso nareži na tanke trakove, gobe in čebulo na rezine. | biftek, gobe, cebula
Zapeci meso | Na zelo vročem olju ga popeci samo minuto ali dve in daj na krožnik. | olje, sol, poper | 2 | V dveh delih, da se peče in ne duši.
Popeci gobe | Na maslu popeci čebulo in gobe, da porjavijo. | maslo | 8
Naredi omako | Potresi moko, premešaj, prilij juho in dodaj gorčico. Kuhaj, da se zgosti. | moka, jusna, gorcica | 5
Skuhaj rezance | Medtem jih skuhaj v slani vodi. | spageti | 9
Dodaj smetano | Ogenj ugasni, vmešaj kislo smetano in vrni meso. Ne sme več vreti. | kisla`,
  'Če se smetana sesiri, omako odstavi in vmešaj žlico mrzle. // Če je meso žilavo, se je peklo predolgo; kuhaj ga v omaki še 15 minut, smetano dodaj na koncu.');

R('alfredo', 'Kremne testenine s piščancem', 'glavno', 30, 1, 4, 'Smetana, maslo, sir. Nič več ne rabiš.', 'hitro brezpecice testenine otroci', `
spageti | 400 | g | Široki rezanci ali špageti ||!
prsi | 400 | g
smetana | 3 | dl | Smetana za kuhanje ||!
parmezan | 100 | g |||!
maslo | 40 | g
cesen | 2 | strok
olje | 1 | žlica
sol | 1 | žlica
poper | 1 | žlička`, 'Velik lonec; Velika ponev', `
Skuhaj testenine | Skuhaj jih v slani vodi. Skodelico vode prihrani. | spageti, sol | 9
Speci piščanca | Piščanca nareži na trakove, posoli in na olju speci, da v sredini ni rožnat. Daj na krožnik. | prsi, olje, sol | 8
Naredi omako | V isti ponvi na maslu pol minute praži česen, prilij smetano in rahlo kuhaj. | maslo, cesen, smetana | 4
Stopi sir | Ogenj ugasni, vmešaj nariban sir in poper. | parmezan, poper
Združi | Dodaj testenine, piščanca in toliko vode, da je vse kremasto. ||`,
  'Če je pregosto, dodaj vodo od testenin. // Če je sir v kepah, je bilo prevroče; dodaj žlico vroče vode in močno mešaj.');

R('njoki', 'Njoki v sirovi omaki', 'glavno', 20, 1, 4, 'Iz ponve v četrt ure.', 'hitro brezpecice brezmesa testenine', `
njoki | 800 | g |||!
smetana | 2.5 | dl | Smetana za kuhanje
sir | 120 | g
parmezan | 50 | g
maslo | 30 | g
orescek | 1 | ščepec
orehi | 40 | g
sol | 1 | žlica
poper | 1 | ščepec`, 'Lonec; Velika ponev', `
Skuhaj njoke | Stresi jih v vrelo slano vodo. Ko priplavajo na vrh, so kuhani. | njoki, sol | 3
Popeci | Odcedi jih in na maslu popeci, da dobijo zlato skorjico. | maslo | 4
Prilij smetano | Prilij smetano, dodaj orešček in segrej. | smetana, orescek | 2
Stopi sir | Ogenj zmanjšaj, vmešaj oba sira in poper. | sir, parmezan, poper
Postrezi | Potresi z nasekljanimi orehi. | orehi`,
  'Če je omaka gosta, prilij malo mleka. // Če njoki razpadajo, so bili predolgo v vodi; naslednjič jih samo popeci.');

R('burek', 'Sirov burek', 'glavno', 70, 2, 6, 'Hrustljave plasti in veliko sira.', 'brezmesa', `
vlecenotesto | 500 | g |||!
skuta | 500 | g |||!
feta | 150 | g
jajca | 3 | kos
kisla | 200 | g
olje | 1 | dl
mleko | 1 | dl
sol | 1 | žlička`, 'Pekač približno 25 × 35 cm; Čopič; Skleda', `
Zmešaj nadev | Skuto, nadrobljeno feto, dve jajci, polovico kisle smetane in sol zmešaj. | skuta, feta, jajca, kisla, sol
Zmešaj preliv | Olje, mleko, preostalo jajce in smetano zmešaj v skodelici. | olje, mleko, jajca, kisla
Zloži dno | V naoljen pekač položi 3 liste, vsakega pokapaj s prelivom. | vlecenotesto || Listi se lahko mečkajo, tako je še boljše.
Nadevaj | Daj tretjino nadeva, pokrij z dvema listoma in ponovi. Zadnji naj bodo 3 listi. ||
Prelij | Razreži na kose in prelij s preostankom preliva. Počakaj 10 minut. || 10
Peci | Peci na 190 °C, da je temno zlat. || 40`,
  'Če je zgoraj temen in spodaj mehak, ga prestavi na najnižjo rešetko. // Če je suh, ga poškropi z vodo in za 5 minut pokrij s krpo.');

R('rezanci', 'Praženi rezanci s piščancem', 'glavno', 25, 1, 3, 'Boljši od naročenih in še hitrejši.', 'hitro brezpecice', `
rezanci | 250 | g |||!
prsi | 300 | g
korenje | 2 | kos
paprika | 1 | kos
cebula | 1 | kos
cesen | 2 | strok
sojina | 5 | žlic |||!
med | 1 | žlica
skrob | 1 | žlička
olje | 3 | žlice`, 'Velika ponev; Lonec; Skodelica', `
Zmešaj omako | Sojino omako, med, škrob in 4 žlice vode zmešaj v skodelici. | sojina, med, skrob
Skuhaj rezance | Skuhaj jih po navodilih, odcedi in splakni z mrzlo vodo. | rezanci | 4
Popeci piščanca | Na zelo vročem olju popeci tanke trakove piščanca, da niso več rožnati. Daj ven. | prsi, olje | 5
Popeci zelenjavo | V isti ponvi na hitro popeci tanko narezano zelenjavo in česen. Naj še hrusta. | korenje, paprika, cebula, cesen | 4
Združi | Dodaj rezance, meso in omako ter mešaj, da se vse sveti. || 2`,
  'Če se rezanci lepijo, dodaj žlico vode. // Če je preslano, dodaj žličko medu in limono.');

R('lignji', 'Ocvrti lignji', 'glavno', 25, 2, 3, 'Kot na morju, samo brez računa.', 'hitro brezpecice', `
lignji | 600 | g |||!
moka | 150 | g
skrob | 50 | g
majoneza | 5 | žlic
cesen | 1 | strok
limona | 1 | kos
olje | 8 | dl | Olje za cvrtje
sol | 1 | žlička`, 'Globok lonec; Skleda; Papirnate brisače', `
Nareži in osuši | Lignje nareži na kolobarje in jih zelo dobro osuši s papirjem. | lignji || Mokri lignji v olju nevarno brizgajo.
Naredi omako | Majonezo zmešaj s strtim česnom in žličko limoninega soka. | majoneza, cesen, limona
Povaljaj | Moko, škrob in sol zmešaj. Lignje povaljaj in otresi. | moka, skrob, sol
Segrej olje | Olja naj bo za 4 cm, lonec največ do polovice. Drobtina mora takoj zacvrčati. | olje | 6 | Ob olju stoj ves čas. Če se vname, pokrij, nikoli z vodo.
Ocvri | Ocvri v majhnih porcijah samo dve minuti, da so svetlo zlati. || 2
Postrezi | Odcedi na papirju, posoli in takoj postrezi z limono. | limona`,
  'Če so gumijasti, so se cvrli predolgo. // Če niso hrustljavi, daj manj kosov naenkrat.');

R('wellington', 'Goveji file v testu', 'glavno', 120, 3, 6, 'Za dan, ko hočeš narediti res velik vtis.', 'praznik', `
file | 1 | kg |||!
listnato | 500 | g |||!
gobe | 500 | g
sunka | 150 | g | Pršut v rezinah | Kuhana šunka
gorcica | 2 | žlici
jajca | 1 | kos
maslo | 30 | g
olje | 2 | žlici
timijan | 1 | žlička
sol | 2 | žlički
poper | 1 | žlička`, 'Težka ponev; Pekač; Folija za živila; Kuhinjski termometer', `
Zapeci meso | File posoli, popopraj in na zelo vročem olju zapeci z vseh strani. Namaži z gorčico in ohladi. | file, sol, poper, olje, gorcica | 6
Pripravi gobe | Gobe zmelji ali drobno nasekljaj in na maslu s timijanom praži, da izgine vsa voda. Ohladi. | gobe, maslo, timijan | 15 | Mokre gobe zmehčajo testo.
Zavij v pršut | Na folijo položi pršut, nanj gobe, nanje meso. Tesno zvij in daj v hladilnik. | sunka | 30
Zavij v testo | Odvij folijo, meso zavij v testo in rob zalepi z jajcem. Šiv naj bo spodaj. | listnato, jajca
Premaži | Premaži z jajcem in z nožem na rahlo zareži vzorec. | jajca
Peci | Peci na 210 °C. Za rožnato sredino naj bo v mesu 54 °C. || 35 | Termometer tu res pomaga.
Počivaj | Počakaj 10 minut, potem nareži na debele rezine. || 10`,
  'Če je testo že temno, meso pa še premrzlo, pokrij s folijo in peci naprej. // Če je dno mehko, ga peci še 5 minut na najnižji rešetki.', '30 min v hladilniku');

/* ---------- JUHE IN PRILOGE ---------- */
R('gobova', 'Gobova kremna juha', 'predjed', 35, 1, 4, 'Gosta, dišeča, za mrzel dan.', 'brezmesa brezpecice', `
gobe | 500 | g |||!
cebula | 1 | kos
cesen | 2 | strok
krompir | 1 | kos
maslo | 40 | g
jusna | 8 | dl
smetana | 1.5 | dl
timijan | 1 | ščepec
sol | 1 | žlička
poper | 1 | ščepec`, 'Lonec; Palični mešalnik', `
Popeci gobe | Gobe nareži in jih na maslu popeci, da porjavijo. Nekaj jih daj na stran za okras. | gobe, maslo | 8
Dodaj čebulo | Dodaj čebulo, česen in timijan ter popeci, da se zmehča. | cebula, cesen, timijan | 4
Kuhaj | Dodaj krompir na kocke, prilij juho, posoli in kuhaj. | krompir, jusna, sol | 15
Zmiksaj | Lonec odstavi, zmiksaj in vmešaj smetano. Popopraj in okrasi. | smetana, poper`,
  'Če je preredka, jo kuhaj še 5 minut. // Če je pusta, dodaj kapljico limone in sol.');

R('pire', 'Kremast pire krompir', 'predjed', 30, 1, 4, 'Gladek kot oblak, z veliko masla.', 'brezmesa brezpecice otroci klasika', `
krompir | 1 | kg |||!
maslo | 80 | g
mleko | 2 | dl
orescek | 1 | ščepec
sol | 1 | žlica`, 'Lonec; Tlačilka za krompir; Kuhalnica', `
Skuhaj | Krompir olupi, nareži na enake kose in skuhaj v slani vodi. | krompir, sol | 18
Posuši | Odcedi in ga v vročem loncu pusti minuto, da izpari voda. || 1
Pretlači | Pretlači ga, ko je še vroč. | krompir || Ne uporabi paličnega mešalnika, ker postane lepljiv.
Dodaj maslo in mleko | Vmešaj maslo, nato po malem vroče mleko. Dodaj orešček in sol. | maslo, mleko, orescek, sol`,
  'Če je pregost, dodaj vroče mleko. // Če so grudice, ga pretlači skozi cedilo.');

R('pomfri', 'Pomfri iz pečice', 'predjed', 50, 1, 4, 'Hrustljav, a skoraj brez olja.', 'brezmesa otroci', `
krompir | 1 | kg |||!
olje | 3 | žlice
skrob | 1 | žlica
sladkapaprika | 1 | žlička
kecap | 4 | žlice
sol | 1 | žlička`, 'Velik pekač; Papir za peko; Čista krpa', `
Nareži | Krompir nareži na prst debele palčke in ga 15 minut namakaj v mrzli vodi. | krompir | 15
Osuši | Odcedi in ga v krpi zelo dobro osuši. || | Samo suh krompir bo hrustljav.
Začini | Premešaj s škrobom in papriko, nato z oljem. | skrob, sladkapaprika, olje
Peci | V eni plasti peci na 220 °C. Na polovici ga obrni. || 30
Posoli | Posoli ga šele zdaj in postrezi s kečapom. | sol, kecap`,
  'Če je mehak, ga peci še 7 minut z ventilatorjem. // Če se prime, vzemi papir za peko.');

R('gratin', 'Zapečen krompir s smetano', 'predjed', 80, 1, 6, 'Priloga, zaradi katere pozabiš na meso.', 'brezmesa', `
krompir | 1.2 | kg |||!
smetana | 4 | dl | Smetana za kuhanje ||!
mleko | 1 | dl
sir | 150 | g
cesen | 2 | strok
maslo | 20 | g
orescek | 1 | ščepec
sol | 2 | žlički
poper | 1 | ščepec`, 'Pekač; Lonček; Oster nož ali strgalnik', `
Nareži | Krompir olupi in nareži na čim tanjše rezine. Ne spiraj ga. | krompir || Škrob na rezinah zgosti smetano.
Segrej smetano | Smetano, mleko, česen, sol, poper in orešček segrej, da se začne kaditi. | smetana, mleko, cesen, sol, poper, orescek | 4
Zloži | Pekač namaži z maslom, zloži krompir in ga prelij s smetano. | maslo
Peci pokrito | Pokrij s folijo in peci na 180 °C. || 40
Zapeci | Odkrij, potresi s sirom in peci, da je zlat. | sir | 20
Počakaj | Pusti 10 minut, da se zgosti. || 10`,
  'Če je krompir še trd, pokrij in peci 10 minut dlje. // Če je tekoče, počakaj še malo, med hlajenjem se zgosti.');

/* ---------- ŠE VEČ SLADKEGA ---------- */
R('ameriske', 'Ameriške palačinke', 'sladko', 25, 1, 4, 'Debele, puhaste, zložene v stolp.', 'hitro brezmesa brezpecice otroci', `
moka | 250 | g
pecilni | 1 | žlica |||!
sladkor | 2 | žlici
jajca | 2 | kos
mleko | 3 | dl
maslo | 40 | g
borovnice | 150 | g
med | 4 | žlice | Javorjev sirup ali med
sol | 1 | ščepec`, 'Ponev; Dve skledi; Metlica', `
Zmešaj suho | Moko, pecilni prašek, sladkor in sol zmešaj. | moka, pecilni, sladkor, sol
Dodaj mokro | Dodaj jajca, mleko in stopljeno maslo. Samo na hitro premešaj. | jajca, mleko, maslo || Majhne grudice pusti.
Počakaj | Testo naj miruje, da se dvigne. || 5
Peci | Na srednjem ognju daj v ponev 2 žlici testa. Ko se naredijo mehurčki, obrni. || 2
Zloži | Zloži jih v stolp, prelij z medom in dodaj borovnice. | med, borovnice`,
  'Če so ploščate, je testo preredko; dodaj žlico moke. // Če so zunaj temne in znotraj surove, zmanjšaj ogenj.');

R('torta', 'Sočna čokoladna torta', 'sladko', 90, 2, 12, 'Testo zmešaš v eni skledi, uspe vedno.', 'brezmesa praznik otroci', `
moka | 250 | g
sladkor | 300 | g
kakav | 70 | g |||!
pecilni | 2 | žlički
soda | 1 | žlička
jajca | 2 | kos
mleko | 2.5 | dl
olje | 1.2 | dl
kava | 2 | dl | Vroča kava | Vroča voda
cokolada | 250 | g |||!
smetana | 2.5 | dl |||!
sol | 1 | ščepec`, 'Okrogel model 22 do 24 cm; Velika skleda; Mešalnik; Papir za peko', `
Segrej pečico | Pečico nastavi na 175 °C, model obloži s papirjem. ||
Zmešaj testo | Zmešaj vse suho. Dodaj jajca, mleko in olje ter mešaj 2 minuti. | moka, sladkor, kakav, pecilni, soda, sol, jajca, mleko, olje | 2
Prilij kavo | Previdno vmešaj vročo kavo. Testo bo zelo tekoče in tako je prav. | kava || Kave ne boš okusil, čokolado pa bolj.
Peci | Peci, dokler ni zobotrebec suh. Povsem ohladi. || 45
Naredi kremo | Smetano segrej, da se kadi, prelij čez koščke čokolade, počakaj in zmešaj. | smetana, cokolada | 3
Ohladi kremo | Daj jo v hladilnik, da postane mazava. || 40
Zloži | Torto prereži na pol, namaži sredino, vrh in rob. ||`,
  'Če se krema zrnati, vmešaj žlico toplega mleka. // Če je vrh izbočen, ga odreži in pojej.');

R('korenckova', 'Korenčkova torta', 'sladko', 80, 2, 12, 'Sočna, z orehi in kremo iz sira.', 'brezmesa praznik', `
korenje | 300 | g |||!
moka | 250 | g
rjavi | 200 | g
jajca | 3 | kos
olje | 2 | dl
orehi | 100 | g
pecilni | 2 | žlički
cimet | 2 | žlički
kremnisir | 300 | g |||!
maslo | 80 | g | Mehko maslo
vprahu | 120 | g
sol | 1 | ščepec`, 'Okrogel model 22 do 24 cm; Mešalnik; Strgalnik', `
Pripravi | Pečico nastavi na 175 °C. Korenje drobno naribaj. | korenje
Stepi | Jajca, sladkor in olje mešaj, da je svetlo. | jajca, rjavi, olje | 3
Dodaj suho | Vmešaj moko, pecilni prašek, cimet in sol, nazadnje korenje in orehe. | moka, pecilni, cimet, sol, korenje, orehi
Peci | Vlij v model in peci, dokler ni zobotrebec suh. Povsem ohladi. || 45
Naredi kremo | Maslo in sladkor v prahu mešaj, da je puhasto, na kratko vmešaj hladen sir. | maslo, vprahu, kremnisir | 3 | Predolgo mešan sir postane tekoč.
Namaži | Torto prereži, namaži sredino in vrh. ||`,
  'Če je krema mehka, jo za pol ure daj v hladilnik. // Če je sredina mokra, peci še 8 minut.');

R('crumble', 'Jabolka pod hrustljavim posipom', 'sladko', 50, 1, 6, 'Kot jabolčna pita, samo brez testa.', 'brezmesa otroci', `
jabolka | 1 | kg |||!
moka | 180 | g
maslo | 120 | g | Hladno maslo
rjavi | 100 | g
sladkor | 2 | žlici
cimet | 2 | žlički
limona | 0.5 | kos
sol | 1 | ščepec`, 'Pekač; Skleda', `
Pripravi jabolka | Jabolka olupi, nareži na koščke in zmešaj s sladkorjem, cimetom in limono. Daj v pekač. | jabolka, sladkor, cimet, limona
Naredi drobljenec | Moko, rjavi sladkor, sol in hladno maslo s prsti drobi, da dobiš kepice. | moka, rjavi, sol, maslo || Kepice naj bodo različno velike.
Potresi | Drobljenec potresi čez jabolka. Ne pritiskaj. ||
Peci | Peci na 185 °C, da je vrh zlat in ob robu brbota. || 35
Postrezi | Počakaj 10 minut. Najboljše je toplo, s sladoledom. || 10`,
  'Če je posip bled, peci še 5 minut na zgornji rešetki. // Če je preveč soka, med jabolka naslednjič vmešaj žlico moke.');

R('sladoled', 'Vanilijev sladoled brez stroja', 'sladko', 15, 1, 8, 'Tri sestavine, zmrzovalnik naredi ostalo.', 'brezmesa brezpecice otroci', `
smetana | 5 | dl | Hladna sladka smetana ||!
kondenzirano | 400 | g |||!
vanilija | 2 | vrečki
sol | 1 | ščepec`, 'Mešalnik; Posoda za zamrzovanje s pokrovom', `
Stepi smetano | Zelo hladno smetano stepi, da stoji. | smetana | 4
Dodaj ostalo | Kondenzirano mleko, vanilijo in sol z žlico nežno vmešaj. | kondenzirano, vanilija, sol || Zdaj lahko dodaš čokolado, piškote ali sadje.
Zamrzni | Daj v posodo, pokrij in zamrzni za najmanj 6 ur. ||
Postrezi | Vzemi ga ven 5 minut prej, da se zmehča. || 5`,
  'Če so ledeni kristali, posoda ni bila dobro zaprta. // Če je premehak, ga pusti čez noč.', '6 ur v zamrzovalniku');

R('churros', 'Churros s čokolado', 'sladko', 35, 2, 4, 'Hrustljave palčke s cimetom in vročo čokolado.', 'brezmesa brezpecice otroci', `
moka | 200 | g |||!
maslo | 60 | g
jajca | 2 | kos
sladkor | 80 | g
cimet | 1 | žlica
cokolada | 120 | g
smetana | 1.2 | dl
olje | 1 | l | Olje za cvrtje
sol | 1 | ščepec`, 'Lonec; Vrečka za brizganje z zvezdastim nastavkom; Globok lonec; Škarje', `
Skuhaj testo | Zavri 2,5 dl vode, maslo in sol. Stresi vso moko naenkrat in mešaj, da nastane kepa. | maslo, sol, moka | 2
Dodaj jajca | Počakaj 5 minut, potem jajci vmešaj eno po eno. | jajca | 5
Napolni vrečko | Testo daj v vrečko z zvezdastim nastavkom. || Nastavek naj bo zvezdast, gladki lahko med cvrtjem počijo.
Segrej olje | Olja naj bo za 4 cm, lonec največ do polovice. Segrej na 175 °C. | olje | 6 | Ob olju stoj ves čas. Če se vname, pokrij, nikoli z vodo.
Ocvri | Iztisni 10 cm dolge palčke, odreži s škarjami in ocvri, da so zlate. || 4
Povaljaj | Še vroče povaljaj v sladkorju s cimetom. | sladkor, cimet
Naredi čokolado | Smetano segrej, prelij čez čokolado in zmešaj. | smetana, cokolada | 2`,
  'Če so znotraj surovi, je olje prevroče. // Če se testo razleze, naj se ohladi še 10 minut.');

R('brulee', 'Crème brûlée', 'sladko', 60, 2, 5, 'Vanilijeva krema pod steklom iz karamele.', 'brezmesa praznik', `
smetana | 5 | dl |||!
jajca | 5 | kos | Rumenjaki ||!
sladkor | 80 | g
vanilija | 1 | vrečka
rjavi | 5 | žlic | Sladkor za skorjico
sol | 1 | ščepec`, '5 plitvih skodelic; Globok pekač; Gorilnik ali žar v pečici', `
Segrej smetano | Smetano, vanilijo in sol segrej, da se kadi. Ne sme zavreti. | smetana, vanilija, sol | 4
Zmešaj rumenjake | Rumenjake in sladkor z metlico na rahlo zmešaj. Smetano prilivaj počasi. | jajca, sladkor || Če vliješ vse naenkrat, se jajca skuhajo.
V vodno kopel | Nalij v skodelice, te postavi v pekač in do polovice nalij vročo vodo. ||
Peci | Peci na 150 °C. Rob je čvrst, sredina se trese kot žele. || 35
Ohladi | Ohladi in daj v hladilnik za najmanj 3 ure. ||
Naredi skorjico | Potresi sladkor in ga z gorilnikom ali čisto pod žarom stopi, da zarjavi. | rjavi | 2 | Pazi na roke, karamela je zelo vroča.`,
  'Če je krema zrnata, je bila pečica prevroča. // Če sladkor ne zarjavi, skodelice prestavi bližje žaru.', '3 ure v hladilniku');

R('kakav', 'Gosta vroča čokolada', 'sladko', 10, 1, 2, 'Tako gosta, da jo ješ z žlico.', 'hitro brezmesa brezpecice otroci', `
mleko | 4 | dl
cokolada | 100 | g |||!
kakav | 1 | žlica
sladkor | 1 | žlica
skrob | 2 | žlički
smetana | 1 | dl | Stepena smetana
sol | 1 | ščepec`, 'Lonec; Metlica', `
Zmešaj škrob | Škrob in kakav zmešaj s tremi žlicami hladnega mleka. | skrob, kakav, mleko
Segrej mleko | Preostalo mleko s sladkorjem in soljo segrej, da se kadi. | mleko, sladkor, sol | 4
Stopi čokolado | Dodaj nalomljeno čokolado in mešaj, da se stopi. | cokolada | 1
Zgosti | Vmešaj škrob in ves čas mešaj, da postane gosta. | skrob | 2
Postrezi | Nalij v skodelici in na vrh daj smetano. | smetana`,
  'Če je pregosta, prilij mleko. // Če so grudice, jo precedi.');

R('medenjaki', 'Medenjaki', 'sladko', 45, 1, 30, 'Mehki, dišeči in zdržijo cel mesec.', 'brezmesa otroci praznik', `
moka | 400 | g
med | 150 | g |||!
rjavi | 100 | g
maslo | 80 | g
jajca | 1 | kos
medenjakzac | 1 | žlica |||!
soda | 1 | žlička
vprahu | 120 | g
limona | 0.5 | kos`, 'Modelčki; Valjar; Pekač s papirjem; Vrečka za okraševanje', `
Stopi | Med, sladkor in maslo segrej, da se stopi. Ohladi, da je mlačno. | med, rjavi, maslo | 10
Zgneti | Dodaj jajce, moko, začimbo in sodo ter zgneti. | jajca, moka, medenjakzac, soda
Ohladi | Zavij in daj v hladilnik. || 30
Izreži | Razvaljaj na pol centimetra in izreži oblike. ||
Peci | Peci na 180 °C. Ven jih vzemi, ko so še mehki. || 9
Okrasi | Sladkor v prahu zmešaj z nekaj kapljicami limone in okrasi ohlajene. | vprahu, limona`,
  'Če so trdi, jih v škatli pusti čez noč s koščkom jabolka. // Če se testo lepi, dodaj žlico moke.');

R('krofi', 'Domači krofi', 'sladko', 60, 3, 16, 'Z belim obročkom in marmelado, kot se spodobi.', 'brezmesa klasika praznik', `
ostramoka | 500 | g |||!
mleko | 2.5 | dl | Mlačno mleko
kvas | 7 | g |||!
jajca | 4 | kos | Rumenjaki | 2 celi jajci
maslo | 60 | g
sladkor | 50 | g
rum | 1 | žlica
marmelada | 250 | g | Marelična marmelada
olje | 1 | l | Olje za cvrtje
vprahu | 3 | žlice
sol | 1 | žlička`, 'Velika skleda; Obroč ali kozarec 7 cm; Globok lonec s pokrovko; Vrečka s tankim nastavkom; Termometer', `
Zbudi kvas | Kvas in žličko sladkorja zmešaj v mlačno mleko, da se speni. | kvas, mleko, sladkor | 10
Zgneti testo | Dodaj moko, rumenjake, sladkor, stopljeno maslo, rum in sol. Gneti, da je gladko in mehko. | ostramoka, jajca, sladkor, maslo, rum, sol | 10
Vzhajaj | Pokrij in pusti na toplem, da se podvoji. || 60
Izreži | Testo na debelo, 2 cm, razvaljaj in izreži kroge. Pokrij in naj vzhajajo. || 35
Segrej olje | Olja naj bo za 5 cm, lonec največ do polovice. Segrej na 165 °C. | olje | 7 | Ob olju stoj ves čas. Če se vname, pokrij, nikoli z vodo.
Ocvri pokrito | Krofe daj v olje z zgornjo stranjo navzdol in pokrij. || 3 | Para jih napihne, zato dobijo obroček.
Obrni | Obrni in cvri odkrito še 2 do 3 minute. Odcedi na papirju. || 3
Napolni | Z vrečko vbrizgaj marmelado in potresi s sladkorjem v prahu. | marmelada, vprahu`,
  'Če nimajo obročka, so premalo vzhajali. // Če so v sredini surovi, je olje prevroče.', '1,5 ure vzhajanja');

R('princeske', 'Princeske z vanilijevo kremo', 'sladko', 90, 3, 20, 'Votle kroglice, polne kreme.', 'brezmesa praznik', `
moka | 150 | g
maslo | 100 | g
jajca | 4 | kos |||!
mleko | 5 | dl
puding | 1 | vrečka | Vanilijev puding v prahu, 40 g
sladkor | 80 | g
smetana | 3 | dl
vprahu | 2 | žlici
sol | 1 | ščepec`, 'Lonec; Vrečka za brizganje; Pekač s papirjem; Mešalnik', `
Skuhaj testo | Zavri 2,5 dl vode, maslo in sol. Stresi moko naenkrat in mešaj, da se testo loči od lonca. | maslo, sol, moka | 3
Dodaj jajca | Počakaj 8 minut. Jajca vmešaj eno po eno, dokler se testo ne sveti. | jajca | 8
Nabrizgaj | Na pekač naredi kupčke, velike kot oreh, s 5 cm razmika. ||
Peci | Peci na 200 °C, da so zlate in trde. Pečice ne odpiraj. || 28 | Če jo odpreš prezgodaj, se sesedejo.
Skuhaj puding | Puding skuhaj z mlekom in sladkorjem. Pokrij s folijo tik ob kremi in ohladi. | mleko, puding, sladkor | 5
Naredi kremo | Hladen puding zmešaj, da je gladek, in vmešaj stepeno smetano. | smetana
Napolni | Princeske prereži, napolni s kremo in potresi s sladkorjem. | vprahu || Napolni jih tik pred serviranjem.`,
  'Če so mehke, jih v ugasnjeni pečici suši še 10 minut. // Če je testo preredko za brizganje, je šlo noter preveč jajc.');

R('potica', 'Orehova potica', 'sladko', 90, 3, 16, 'Prava domača, za praznike in za ponos.', 'brezmesa klasika praznik', `
ostramoka | 500 | g |||!
mleko | 2.5 | dl | Mlačno mleko za testo
kvas | 7 | g |||!
sladkor | 60 | g
jajca | 3 | kos
maslo | 80 | g
orehi | 500 | g | Mleti orehi | Mleti lešniki ali mandlji |!
med | 150 | g
mleko.n | 2 | dl | Vroče mleko za nadev
cimet | 1 | žlička
rum | 2 | žlici
sol | 1 | žlička`, 'Potičnik ali model za šarkelj; Valjar; Čista krpa; Zobotrebec', `
Zbudi kvas | Kvas in žličko sladkorja zmešaj v mlačno mleko, da se speni. | kvas, mleko, sladkor | 10
Zgneti testo | Dodaj moko, sladkor, dve jajci, stopljeno maslo in sol. Gneti, da je gladko. | ostramoka, sladkor, jajca, maslo, sol | 10
Vzhajaj | Pokrij in počakaj, da se podvoji. || 60
Naredi nadev | Orehe prelij z vročim mlekom, dodaj med, cimet in rum. Ko je mlačno, vmešaj jajce. | orehi, mleko.n, med, cimet, rum, jajca || Nadev naj bo mazav, ne tekoč.
Razvaljaj | Na pomokani krpi razvaljaj testo na debelino pol centimetra. ||
Namaži in zvij | Nadev namaži čisto do roba in s krpo tesno zvij. Daj v namaščen model s šivom navzgor. || | Zrak med plastmi naredi luknje.
Prebodi in vzhajaj | Z zobotrebcem jo večkrat prebodi, pokrij in pusti. || 45
Peci | Peci na 170 °C. Če vrh temni, ga pokrij s folijo. || 60
Ohladi | V modelu pusti 15 minut, zvrni in razreži šele hladno. || 15`,
  'Če poči, je imela premalo luknjic ali premalo časa za vzhajanje; okus je isti. // Če se plasti ločijo, je bil nadev prevroč ali presuh.', '2 uri vzhajanja');

R('makroni', 'Francoski makroni', 'sladko', 90, 3, 20, 'Najtežji v tej aplikaciji. Ko uspejo, si mojster.', 'brezmesa praznik', `
mandljeva | 120 | g |||!
vprahu | 200 | g
jajca | 100 | g | Beljaki, približno 3 | Nadomestka za beljake tu ni |!
sladkor | 60 | g
cokolada | 100 | g
smetana | 1 | dl
sol | 1 | ščepec`, 'Kuhinjska tehtnica; Mešalnik; Vrečka z gladkim nastavkom; Dva pekača s papirjem; Cedilo', `
Presej | Mandljevo moko in sladkor v prahu dvakrat presej. Grudice zavrzi. | mandljeva, vprahu || Tehtaj na gram natančno.
Stepi beljake | Beljake s soljo stepaj, počasi dodajaj sladkor, da je sneg trd in svetleč. | jajca, sol, sladkor | 7
Združi | Suho v dveh delih vmešaj v sneg. Mešaj, dokler testo ne teče z žlice kot gost trak. || | Prav je, ko se trak v 20 sekundah zlije.
Nabrizgaj | Naredi 3 cm velike krogce. S pekačem nekajkrat udari ob pult, da gre zrak ven. ||
Posuši | Pusti na zraku, dokler se površina ob dotiku ne lepi več. || 40
Peci | Peci na 150 °C, da se dvignejo in imajo spodaj »nogico«. Popolnoma ohladi. || 14
Naredi nadev | Smetano segrej, prelij čez čokolado in zmešaj. Ohladi, da je mazavo. | smetana, cokolada | 30
Zloži | Po dva zlepi s kremo in čez noč pusti v hladilniku. || | Naslednji dan so veliko boljši.`,
  'Če popokajo, so se premalo sušili. // Če nimajo nogic, je bilo testo predolgo mešano.', 'čez noč v hladilniku');

R('rogljicki', 'Pravi masleni rogljički', 'sladko', 90, 3, 12, 'Cel dan čakanja za zajtrk, ki ga ne pozabiš.', 'brezmesa praznik', `
ostramoka | 500 | g |||!
mleko | 2.8 | dl | Hladno mleko
kvas | 7 | g |||!
sladkor | 50 | g
maslo | 40 | g | Maslo za testo
maslo.p | 250 | g | Hladno maslo za plasti | Nadomestka ni, okus je v maslu |!
jajca | 1 | kos
sol | 10 | g`, 'Valjar; Papir za peko; Oster nož; Dva pekača', `
Zgneti testo | Moko, mleko, kvas, sladkor, maslo za testo in sol gneti, da je gladko. Daj v hladilnik za 1 uro. | ostramoka, mleko, kvas, sladkor, maslo, sol | 5
Pripravi maslo | Hladno maslo med dvema papirjema potolci v kvadrat 18 × 18 cm. Naj ostane hladno. | maslo.p
Zavij maslo | Testo razvaljaj na 26 × 26 cm, maslo položi postrani na sredino in zapri kot pismo. ||
Prvo zlaganje | Razvaljaj na dolg pravokotnik in zloži na tretjine. V hladilnik. || 45 | Če maslo uhaja, je pretoplo. Takoj v hladilnik.
Ponovi | Razvaljaj in zloži še dvakrat, vsakič vmes 45 minut v hladilniku. || 45
Oblikuj | Razvaljaj na 4 mm, nareži dolge trikotnike in jih zvij od širokega konca. ||
Vzhajaj | Pokrij in pusti na sobni temperaturi, da so puhasti. || 120 | Ne na pretoplem, sicer se maslo stopi.
Peci | Premaži z jajcem in peci na 200 °C, da so temno zlati. | jajca | 18`,
  'Če med peko izteka maslo, so premalo vzhajali. // Če so znotraj testeni, jih peci še 4 minute.', '5 ur počitka');

// Brez posebnih sestavin in brez posebnega znanja
for (const id of ['palacinke', 'bananin', 'muffini', 'prazenec', 'krompir', 'bolognese', 'bucna', 'sirovi', 'alfredo', 'kroglice', 'quesadilla', 'rezanci', 'pire', 'pomfri', 'gobova', 'gratin', 'ameriske', 'crumble', 'kakav', 'sladoled']) RECEPTI.find(r => r.id === id).oznake.push('lahko');
const PRVI = ['makaroni', 'alfredo', 'palacinke', 'burger', 'sirovi', 'rebrca', 'tiramisu', 'smetanov', 'ameriske', 'quesadilla', 'kroglice', 'torta', 'pica', 'krilca', 'kakav', 'toast', 'steak', 'brownie', 'ocvrt', 'kolac', 'rezanci', 'crumble', 'pulled', 'njoki', 'churros', 'carbonara', 'sladoled', 'pecenka', 'jajca', 'krofi'];
RECEPTI.sort((a, b) => (PRVI.indexOf(a.id) + 1 || 99) - (PRVI.indexOf(b.id) + 1 || 99));
