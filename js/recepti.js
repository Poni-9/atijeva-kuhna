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
    koraki: vr(koraki).map(([h, t, i = '', m, n = '']) => ({ h, t, i: i.split(',').map(x => x.trim()).filter(Boolean), m: +m || 0, n })),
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
pelati | 800 | g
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
Kuhaj počasi | Dodaj pelate, lovor, sol in poper. Kuhaj na nizkem ognju, napol pokrito. | pelati, lovor, sol, poper | 45 | Če imaš čas, kuhaj 2 uri. Če se suši, prilij malo vode.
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
paradiznik | 1 | kos
rdecacebula | 1 | kos
majoneza | 4 | žlice
gorcica | 1 | žlica
koncentrat | 1 | žlica | Kečap | Paradižnikov koncentrat z žličko medu
maslo | 20 | g
sol | 1 | žlička
poper | 0.5 | žličke`, 'Težka ponev ali žar; Lopatka; Papirnate brisače', `
Oblikuj meso | Meso razdeli na 4 dele in na rahlo oblikuj pleskavice, malo večje od štručk. Na sredini naredi vdolbinico. | burgermeso || Vdolbinica prepreči, da bi se napihnile.
Zmešaj omako | Zmešaj majonezo, gorčico in kečap. Nareži zelenjavo. | majoneza, gorcica, koncentrat, solata, paradiznik, rdecacebula
Popeci štručke | Štručke prereži in jih na maslu popeci, da so zlate. | zemlje, maslo | 2
Speci meso | Pleskavice posoli in popopraj tik pred peko. V zelo vroči ponvi peci 4 minute, ne da bi jih premikal. | sol, poper | 4 | Ne pritiskaj jih z lopatko, sok steče ven.
Obrni in dodaj sir | Obrni, naloži sir in peci še 3 do 4 minute. Mleto meso naj bo v sredini pečeno, 71 °C. | cedar | 4
Sestavi | Omaka, solata, meso s sirom, paradižnik, čebula in še malo omake. ||`,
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
paradiznik | 2 | kos
rdecacebula | 0.5 | kos
kisla | 150 | g
sol | 1 | žlička`, 'Velika ponev; Skleda; Deska', `
Začini meso | Piščanca nareži na trakove in zmešaj s papriko, kumino, čilijem, česnom, soljo in oljem. | prsi, sladkapaprika, kumina, cili, cesen, sol, olje | 10
Nareži dodatke | Paradižnik, čebulo in avokado nareži na kocke. Dodaj koruzo, sok polovice limete in ščepec soli. | paradiznik, rdecacebula, avokado, koruza, limeta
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
pelati | 800 | g |||!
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
Skuhaj omako | Dodaj pelate, jih zdrobi, posoli in kuhaj, da se zgosti. | pelati, sol | 10 | Ko potegneš s kuhalnico po dnu, mora za njo ostati sled.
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

R('caprese', 'Solata caprese', 'predjed', 10, 1, 4, 'Trije okusi in deset minut. Vse je v dobrih sestavinah.', 'brezmesa hitro brezpecice poletje', `
paradiznik | 4 | kos |||!
mocarela | 250 | g |||!
bazilika | 1 | pest
oljcno | 3 | žlice
balzam | 1 | žlica
sol | 0 | po okusu
poper | 0 | po okusu`, 'Oster nož; Velik krožnik', `
Vzemi iz hladilnika | Paradižnik in mocarela naj bosta na sobni temperaturi. Mrzla nimata okusa. | paradiznik, mocarela | 20
Nareži | Paradižnik nareži na pol centimetra debele rezine in posoli. Mocarelo natrgaj ali nareži. | paradiznik, mocarela, sol
Zloži | Izmenično zloži paradižnik in mocarelo, vmes zatakni liste bazilike. | bazilika
Prelij | Prelij z oljem in kapljicami balzamičnega kisa, popopraj in takoj postrezi. | oljcno, balzam, poper`,
  'Če paradižnik nima okusa, ga posoli 10 minut prej in dodaj ščepec sladkorja. // Če je na krožniku voda, jo odlij, preden dodaš olje.');

R('bruschetta', 'Bruskete s paradižnikom', 'predjed', 15, 1, 4, 'Ko pridejo gostje in še ni kosila.', 'brezmesa hitro poletje', `
kruh | 8 | rezin |||!
cesnjev | 400 | g |||!
cesen | 1 | strok
bazilika | 1 | pest
kremnisir | 100 | g || Ricotta ali gladka skuta; Mascarpone; Izpusti
oljcno | 4 | žlice
balzam | 1 | žlička
sol | 0 | po okusu
poper | 0 | po okusu`, 'Pekač ali ponev; Skleda; Deska', `
Pripravi paradižnik | Paradižnik nareži na četrtine, zmešaj z baziliko, polovico olja, kisom, soljo in poprom. | cesnjev, bazilika, oljcno, balzam, sol, poper | 10
Popeci kruh | Kruh pokapaj z oljem in ga pod žarom ali v ponvi popeci, da je hrustljav. | kruh, oljcno | 4 | Pod žarom ga glej. Od zlatega do črnega je pol minute.
Natri s česnom | Še vroč kruh podrgni s prerezanim strokom česna. | cesen
Naloži | Namaži s sirom, naloži paradižnik brez soka in takoj postrezi. | kremnisir`,
  'Če se kruh zmehča, paradižnik naslednjič bolj odcedi. // Če je česen premočan, kruha drgni samo enkrat.');

R('cezar', 'Cezarjeva solata s piščancem', 'predjed', 30, 1, 4, 'Dovolj za lahko kosilo.', 'hitro brezpecice', `
rimska | 2 | glavi |||!
prsi | 400 | g
kruh | 3 | rezine
parmezan | 50 | g
cesnjev | 150 | g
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
Združi | Solato premešaj s prelivom. Na vrh daj narezanega piščanca, kruh, paradižnik in sir. | cesnjev, parmezan`,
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
cesnjev | 200 | g
rozmarin | 2 | vejici
olive | 50 | g`, 'Pekač približno 25 × 35 cm; Velika skleda; Kuhalnica', `
Zmešaj | V 4 dl mlačne vode raztopi kvas in med. Dodaj moko in sol ter s kuhalnico zmešaj v lepljivo testo. | kvas, med, ostramoka, sol || Testo je prav, če se lepi. Ne dodajaj moke.
Vzhajaj | Prelij z žlico olja, pokrij in počakaj, da se podvoji. | oljcno | 90 | Ali čez noč v hladilniku, okus bo boljši.
V pekač | Pekač dobro naolji, zvrni testo in ga z mastnimi rokami raztegni do roba. Naj počiva. | oljcno | 30
Naredi luknje | Pečica na 220 °C. S prsti naredi luknje do dna, prelij z oljem in obloži s paradižnikom, olivami, rožmarinom in soljo. | oljcno, cesnjev, olive, rozmarin, sol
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
cesnjev | 200 | g
solata | 1 | pest | Rukola ali solata
parmezan | 40 | g
sol | 1 | žlica`, 'Velik lonec; Cedilo', `
Zavri vodo | Velik lonec vode daj na močan ogenj. Ko zavre, dodaj sol. | sol
Skuhaj testenine | Stresi jih v vodo in kuhaj toliko, kot piše na embalaži. | spageti | 10 | Pol skodelice te vode prihrani.
Nareži paradižnik | Medtem paradižnik prereži na polovice. | cesnjev
Zmešaj | Testenine odcedi, lonec odstavi z ognja. Vmešaj pesto in malo prihranjene vode. | pesto || Pesta ne kuhaj, ker potemni.
Postrezi | Dodaj paradižnik in rukolo, na vrh naribaj sir. | cesnjev, solata, parmezan`,
  'Če so suhe, dodaj žlico vode od kuhanja. // Če je preslano, primešaj žlico kisle smetane.');

R('grska', 'Grška solata', 'predjed', 10, 1, 4, 'Nič kuhanja. Samo narežeš in preliješ.', 'hitro lahko brezmesa', `
paradiznik | 4 | kos |||!
kumara | 1 | kos
paprika | 1 | kos | Paprika
rdecacebula | 1 | kos
feta | 200 | g |||!
olive | 80 | g
oljcno | 4 | žlice
kis | 1 | žlica
origano | 1 | žlička
sol | 1 | ščepec`, 'Velika skleda; Nož in deska', `
Nareži zelenjavo | Paradižnik in kumaro nareži na večje koščke, papriko in čebulo na tanke kolobarje. | paradiznik, kumara, paprika, rdecacebula
Začini | Vse daj v skledo, dodaj olive, olje, kis in malo soli. Premešaj. | olive, oljcno, kis, sol || S soljo varčuj, feta je slana.
Dodaj sir | Na vrh položi cel kos fete in jo potresi z origanom. | feta, origano`,
  'Če je čebula preostra, jo 5 minut namoči v mrzli vodi. // Če je solata vodena, odlij sok in dodaj žlico olja.');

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

// Brez posebnih sestavin in brez posebnega znanja
for (const id of ['palacinke', 'bananin', 'muffini', 'prazenec', 'krompir', 'bolognese', 'bruschetta', 'bucna']) RECEPTI.find(r => r.id === id).oznake.push('lahko');
const PRVI = ['makaroni', 'palacinke', 'toast', 'smetanov', 'kolac', 'jajca', 'pesto', 'prazenriz', 'paradiznikova', 'snite', 'fizolova', 'mlecniriz', 'grska', 'bananin', 'smuti', 'krompir', 'tiramisu', 'brownie', 'pica', 'burger'];
RECEPTI.sort((a, b) => (PRVI.indexOf(a.id) + 1 || 99) - (PRVI.indexOf(b.id) + 1 || 99));
