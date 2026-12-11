# Padel ladder toernooi · Padel Centrum Bol

Een app voor ladder toernooien. Op het grote scherm in de hal voer je de uitslagen in. Spelers en toeschouwers kijken live mee op hun telefoon via een QR-code.

## Versie 1.3

Nieuw speelschema: 10 rondes van 20 minuten, iedereen speelt 5 wedstrijden. De groep met de laagste banen begint om 14:00, de hoogste groep om 14:20; ze wisselen elkaar af. De ronde van 17:00 speelt zonder baan 5 (banen 1, 2, 3, 4, 6, 7, 9). De finale is om 17:30 op baan 3 (30 minuten): de winnaars van baan 1 en baan 2 uit de ronde van 16:20. Maximaal 64 spelers. Versie 1.2.1 staat bewaard als release.

Ook nieuw in 1.3: de finale heeft een eigen knop (17:30) en om 17:00 is baan 5 niet in gebruik. Losse betaalpagina op kerstpadel.nl/betalen (zonder code): typ je naam en tik op Betaal, dan ga je naar Tikkie. Elke tik gaat naar de volgende seniorlink (maximaal 30 betalingen per Tikkie, beheer waarschuwt als er te weinig links zijn). In beheer bij Betalingen zie je wie op betalen heeft geklikt (Firestore `betaalkliks`, alleen leesbaar voor beheerders). Telefoon: kaart Nu spelen of Volgende wedstrijd bovenaan, slim zoeken op een deel van je naam, uitslag doorgeven met grote knoppen en een samenvatting, betaalbalk alleen bij Eigen wedstrijden. Beheer: compacte tijdknoppen met een gekleurd bolletje, finalisten op het winnaarsscherm voor de finale. Afmelden en vaste invallers werken nu op tijdvolgorde (ronde 4 om 14:40 komt voor ronde 3 om 15:00).

Schakelaar **App dicht / App live** in het B menu van het beheer (twee keer tikken). Zolang de app dicht staat, ziet kerstpadel.nl alleen een welkomstbericht (open op zaterdag 19 december) met een knop naar de betaalpagina. Beheer en kerstpadel.nl/betalen werken altijd. Firestore document `app/opening` (`open: true` of `false`); zonder dat document staat de app dicht. Dit is een scherm, geen beveiliging: de gegevens zelf blijven openbaar leesbaar.


## Versie 1.2

Nieuw: Tikkie links staan los van het toernooi (blijven bij een nieuwe indeling), waarschuwing als er geen links zijn, telefoon app met zwarte kop en drie knoppen onderin (Eigen wedstrijden, Alle wedstrijden, Stand) met de betaalbalk erboven, QR-code linksonder op het scorebord, heer of dame direct uit de Excel, Uitslagen wissen verplaatst naar het B menu. Versies 1.0 en 1.1 staan bewaard als release.

Daarna toegevoegd: welkomscherm met toegangscode op de telefoon (code en aan of uit in beheer onder B, Toegangscode telefoon; standaardcode 0311), overal alleen voornamen (met de eerste letter van de achternaam als een voornaam dubbel is; de volledige naam blijft alleen in het beheer op je eigen computer), en oude toernooien opruimen vanuit beheer (B, Oude toernooien opruimen; het live toernooi kan niet weg).

## Versie 1.1

Nieuw: betalingen met Tikkie links (senior en junior), reglement, uitslag doorgeven op de telefoon, prijzen (kampioenen en beste saldo met loting), gemengd spelen (heer of dame per speler), afmelden bij blessure of afzegging, aftelklok en de huisstijl van Padel Centrum Bol. De app draait op het eigen domein kerstpadel.nl (bestand `CNAME`). Versie 1.0 staat bewaard als release `v1.0`.

## Twee webadressen

| Adres | Voor wie | Wat kan je |
|---|---|---|
| `https://kerstpadel.nl/` | Iedereen, via de QR-code | Alleen kijken: rondes, uitslagen, stand, zoeken op je naam |
| `https://kerstpadel.nl/beheer/` | Laptop bij het grote scherm | Inloggen, spelers laden, indeling maken, uitslagen invoeren |

## Wat staat waar

| Bestand | Wat het is |
|---|---|
| `index.html` | De hele app (beheer en live) |
| `firebase-config.js` | De instellingen van jouw Firebase-project. Niet geheim. |
| `firestore.rules` | De beveiliging: wie mag lezen en wie mag schrijven |
| `firebase.json` | Alleen nodig als je later met de Firebase-tool werkt |
| `beheer/index.html` | Stuurt door naar het beheerscherm |

## Wat is geheim en wat niet?

1. **Niet geheim:** alles in `firebase-config.js`, ook de `apiKey`. Dit vertelt de app alleen welk project hij moet gebruiken. Google zegt zelf dat dit openbaar mag zijn.
2. **Wel geheim:** het wachtwoord van het beheerdersaccount. Dat zet je nergens in de code. Je typt het alleen in op het inlogscherm.
3. **Nooit in GitHub:** een "service account"-bestand (een `.json` met `private_key`). Dat heb je voor deze app ook niet nodig.

De beveiliging zit in `firestore.rules`. Die regels draaien bij Google, niet in de browser. Ook als iemand de code aanpast, kan hij niets veranderen zonder beheerderslogin.

---

## Stap 1. Firebase-project maken (ongeveer 10 minuten)

1. Ga naar [console.firebase.google.com](https://console.firebase.google.com) en log in met je Google-account.
2. Klik op **Project toevoegen**. Noem het bijvoorbeeld `kerstpadel`. Google Analytics mag uit.

### Database aanzetten

1. Kies links **Build** en dan **Firestore Database**. Klik op **Database maken**.
2. Kies als locatie **eur3 (Europe)**. Zo blijven de gegevens in Europa.
3. Kies **Productiemodus**.
4. Open het tabblad **Regels**. Haal alles weg, plak de inhoud van `firestore.rules` erin en klik op **Publiceren**.

### Login aanzetten

1. Kies links **Build** en dan **Authentication**. Klik op **Aan de slag**.
2. Zet **E-mailadres/wachtwoord** aan en sla op.
3. Ga naar het tabblad **Gebruikers** en klik op **Gebruiker toevoegen**. Vul een e-mailadres en een sterk wachtwoord in. Dit wordt het beheerdersaccount.
4. In de lijst zie je nu een **User UID** (een lange code). Kopieer die.

### Jezelf beheerder maken

1. Ga terug naar **Firestore Database**, tabblad **Gegevens**.
2. Klik op **Verzameling starten**. Naam: `beheerders`.
3. Bij **Document-ID** plak je de User UID.
4. Voeg een veld toe: naam `naam`, type `string`, waarde bijvoorbeeld `Sebastiaan`. Opslaan.

Alleen accounts die hier staan mogen uitslagen invoeren. Een tweede beheerder? Maak een tweede gebruiker aan en voeg ook zijn UID hier toe.

### De instellingen ophalen

1. Klik linksboven op het tandwiel en dan **Projectinstellingen**.
2. Scroll naar **Jouw apps** en klik op het icoon `</>` (Web).
3. Geef een naam, bijvoorbeeld `padel-app`. Firebase Hosting hoef je niet aan te vinken. Klik op **App registreren**.
4. Je ziet een blok met `const firebaseConfig = { ... }`. Neem de waarden over in `firebase-config.js`, of stuur ze naar Claude. Ze zijn niet geheim.

## Stap 2. Op GitHub zetten (ongeveer 10 minuten)

1. Maak een account op [github.com](https://github.com) als je dat nog niet hebt.
2. Klik rechtsboven op **+** en dan **New repository**. Naam: `kerstpadel`. Kies **Public**. Klik op **Create repository**.
3. Klik op **uploading an existing file**. Sleep alle bestanden en de map `beheer` erin. Klik op **Commit changes**.
4. Ga naar **Settings** en dan **Pages**. Kies bij **Source**: *Deploy from a branch*. Kies branch `main` en map `/ (root)`. Klik op **Save**.
5. Na een minuut of twee staat bovenaan het adres, bijvoorbeeld `https://sebastiaananbeek-dotcom.github.io/kerstpadel/`.

## Stap 3. Alles aan elkaar koppelen

1. In Firebase: **Authentication**, tabblad **Instellingen**, dan **Geautoriseerde domeinen**. Klik op **Domein toevoegen** en vul `sebastiaananbeek-dotcom.github.io` in.
2. Zet in `firebase-config.js` bij `PUBLIEKE_URL` het adres van stap 2, bijvoorbeeld `"https://sebastiaananbeek-dotcom.github.io/kerstpadel/"`. Upload het bestand opnieuw op GitHub (zelfde naam, het oude wordt vervangen).

## Stap 4. Testen

1. Open op de laptop `https://kerstpadel.nl/beheer/` en log in.
2. Rechtsboven staat **Live verbonden**. Laad de spelers en klik op **Maak indeling**.
3. Klik op **QR** en scan de code met je telefoon. Je ziet de indeling.
4. Voer op de laptop een uitslag in. Binnen een seconde staat hij op je telefoon.

## Op de dag zelf

1. Laptop via HDMI aan het scherm, browser schermvullend met de knop ⤢.
2. Log in op `/beheer/`. Je blijft ingelogd, ook na opnieuw opstarten.
3. Spelers tikken op het winnende team en vullen de games in.
4. Valt de wifi even weg? De laptop bewaart de uitslagen en verstuurt ze zodra er weer verbinding is.
5. Toon de QR-code tussendoor via de knop **QR**.

## Een volgend toernooi

1. Open `/beheer/`, laad de nieuwe spelerslijst en pas de naam van het toernooi aan.
2. Klik op **Maak indeling**. Er komt een nieuw toernooi. Het oude blijft bewaard in Firebase.
3. Het webadres en de QR-code blijven hetzelfde.

## Kosten

Het gratis Spark-abonnement van Firebase is ruim genoeg: 50.000 keer lezen en 20.000 keer schrijven per dag. Een toernooi met 100 kijkers gebruikt daar maar een klein deel van. GitHub Pages is gratis voor openbare repositories.

## Extra beveiliging (mag, hoeft niet)

In de Google Cloud Console kun je de `apiKey` beperken tot je eigen website. Ga naar **APIs en services**, dan **Inloggegevens**, klik op de sleutel en kies bij **Websitebeperkingen** `kerstpadel.nl/*` en `sebastiaananbeek-dotcom.github.io/*`.
