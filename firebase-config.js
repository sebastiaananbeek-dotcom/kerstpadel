// Firebase-instellingen van de padel-app.
//
// Deze gegevens zijn NIET geheim. Ze vertellen de app alleen welk Firebase-project hij moet gebruiken.
// Iedereen die de website opent kan ze zien, en dat is normaal. De beveiliging zit in de
// Firestore Security Rules (firestore.rules) en in de beheerderslogin.
//
// Zet hier NOOIT een wachtwoord of een "service account"-sleutel neer.
//
// Hoe vul je dit in? Firebase Console > Projectinstellingen (tandwiel) > Jouw apps > Web-app > "Config".
// Kopieer de waarden en plak ze hieronder tussen de aanhalingstekens.

export const firebaseConfig = {
  apiKey: "AIzaSyAodOX_bBIPn3aW2i8cZqKYND49tpSs8R4",
  authDomain: "kerstpadel-test.firebaseapp.com",
  projectId: "kerstpadel-test",
  storageBucket: "kerstpadel-test.firebasestorage.app",
  messagingSenderId: "864693033148",
  appId: "1:864693033148:web:e8c3d011e46b168dce18b9",
};

// Het vaste webadres van de live weergave. Hier verwijst de QR-code naar.
// Bijvoorbeeld: "https://jouw-gebruikersnaam.github.io/kerstpadel/"
// Laat leeg om automatisch het huidige adres te gebruiken.
export const PUBLIEKE_URL = "https://sebastiaananbeek-dotcom.github.io/kerstpadel/";
