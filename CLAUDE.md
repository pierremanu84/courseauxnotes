# Course aux notes — contexte du projet

App web (une seule page, `index.html`) pour un professeur de musique. Elle sert à entraîner ses élèves à la lecture de notes, sur smartphone.

## Ce que fait l'app
- Affiche une note à la fois sur une portée (clé de sol, fa, ut 3 ou ut 4), rendue avec VexFlow 4.2.3 (copie locale `lib/vexflow-bravura.js`, global `Vex`).
- L'élève dit le nom de la note (do ré mi fa sol la si) ; reconnaissance **dans le téléphone, sans internet**, avec Vosk (`lib/vosk.js` = vosk-browser 0.0.8, WASM dans un Web Worker, global `Vosk`) et le modèle `model/vosk-model-small-fr-0.22.tar.gz` (42 Mo, archive avec un dossier racine). Grammaire limitée aux 7 notes + `[unk]`. La Web Speech API de Google a été abandonnée (trop d'erreurs sur les syllabes isolées : « me » pour « mi »…). Mode boutons en secours. 3e mode « 🎵 Avec un instrument » (xylophone…) : détection de hauteur dans le navigateur (voir plus bas).
- Chrono par note (de l'affichage à la bonne réponse). Points : 3 si ≤ `rapide`, 2 si ≤ `moyen`, sinon 1 ; 0 si une mauvaise réponse a précédé. Temps maximum `tempsMax` (2 s par défaut, 0 = sans limite) : `timeUp()` donne 0 point, montre la réponse 0,9 s et passe à la note suivante (`G.to`).
- Mot secret affiché si score ≥ `pourcentageRequis` % du max (100 % actuellement) (simple, pas sécurisé : c'est voulu, « l'élève joue le jeu »).
- Écran de fin : score, temps moyen, erreurs, temps moyen par nom de note.
- Mot débloqué : affiché avec les règles de la partie (`rulesHtml()` : clé, étendue, nombre de notes, score, temps max, mode, date et heure), car le prof demande une copie d'écran.

## Structure du code (index.html)
- Réglages du prof dans `reglages.js` (global `REGLAGES` : `motSecret` = objet `{sol, fa, ut3, ut4}` (un mot par clé, via `secretFor()` / `CLEF_KEY` ; une simple chaîne reste acceptée), `pourcentageRequis`, `rapide`, `moyen`, `tempsMax`), commenté en français, à garder simple. `index.html` le fusionne dans `CONFIG` par-dessus des valeurs par défaut (la page marche même si le fichier est absent ou cassé).
- `GRAMMAR` / `MAP` : les 7 mots autorisés ; les mots sont normalisés (minuscules, sans accents) par `norm()`.
- Modèle : `loadModel()` le charge dès l'accueil en mode voix (`modelState` : loading/ready/error, affiché par `renderMicInfo()`). vosk-browser le garde dans IndexedDB (clé = URL absolue du modèle) : changer le nom du fichier = nouveau téléchargement. L'URL passée au worker doit être absolue (le worker est un blob et résout mal les URL relatives).
- Reconnaissance : `startRec()` (async) crée l'AudioContext et appelle getUserMedia pendant le clic (exigence navigateur), attend le modèle, puis crée un `KaldiRecognizer` avec la grammaire et l'alimente via un ScriptProcessor (2048). Le compte à rebours ne démarre qu'une fois le micro prêt. `hear()` : bonne réponse acceptée dès le résultat partiel ; mauvaise réponse comptée seulement sur le résultat final (dernier nom de note). `used` = mots de la phrase en cours déjà utilisés ; remis à zéro à chaque résultat final. `stopRec()` coupe tout (micro, recognizer, AudioContext).
- `drawStaff(el, key, color, clef)` : dessine la portée et centre la note (translation du groupe `.vf-stavenote`).
- Réglages élève mémorisés dans localStorage (préfixe `ldn-`).

## Hébergement
- GitHub Pages sur la branche `main`, racine → https://pierremanu84.github.io/courseauxnotes/
- HTTPS obligatoire pour le micro. `sw.js` (service worker) garde la page, `reglages.js` et `lib/` pour l'usage hors ligne : réseau d'abord pour la page et les réglages, cache d'abord pour `lib/` (**changer `CACHE` dans sw.js si on modifie un fichier de lib/**). `model/` n'est pas géré par le service worker (Vosk le garde lui-même).
- Test local : servir le dossier (`python -m http.server`) et ouvrir http://localhost:... ; Chrome headless avec `--use-fake-device-for-media-stream --use-file-for-fake-audio-capture=fichier.wav` permet de simuler le micro.

## Mode instrument (xylophone)
- Dans `index.html` : `startInstr()` / `insLoop()` / `played()` / `stopInstr()` (objet `ins`), même algorithme que `test-instrument.html` (page de test séparée, gardée pour régler/vérifier un instrument). `G.listen` = "voice" | "instr" | null (boutons). Une lame noire (dièse) compte comme une erreur. Sensibilité `S.sens` (1–10), curseur sur l'accueil en mode instrument.
- Algorithme : micro sans traitement (echoCancellation/noiseSuppression/autoGainControl à false). AnalyserNode fftSize 8192, smoothing 0 ; attaque = niveau (RMS des 1024 derniers échantillons) > seuil et > 2,2 × moyenne ; on ignore 25 ms (bruit de frappe) puis vote sur ~100 ms. Hauteur = pic du spectre le plus fort parmi ceux montés de > 8 dB depuis le spectre d'avant la frappe (`pre`, ~100 ms avant : ignore une lame qui résonne encore), entre 120 et 4500 Hz ; si un pic nouveau 3× plus grave est à moins de 15 dB, c'est lui (harmonique accordée des lames en bois). YIN a été abandonné : sur les frappes fortes de lames métalliques, il trouvait f/4 ou f/8 → mauvaise note (signalé par le prof). Une détection d'attaque par « nouveauté spectrale » a été essayée puis retirée (fausses frappes en double). Seul le nom de note compte (pas l'octave). Sensibilité dans localStorage `ldn-sens`.
- Testé avec des sons synthétiques (bois, métal, frappes fortes saturées, harmonique 3 plus forte que la note, lame qui résonne encore) puis par le prof sur son xylophone : notes reconnues. Les frappes fortes donnaient de mauvaises notes avec YIN (corrigé).

## Pistes suivantes (à confirmer avec le prof)
1. Tester Vosk sur de vrais téléphones (Android et iPhone, voix d'enfants) : justesse, rapidité, mémoire sur les vieux téléphones.
2. Mode défilement : plusieurs notes à la suite qui avancent.
3. Manifeste PWA + icône pour « Ajouter à l'écran d'accueil ».
4. Option : code de réussite vérifiable par le prof (prénom + date + score → code), si de la triche apparaît.
5. Tenir compte du délai de la reconnaissance vocale (≈ 0,3–0,8 s) dans les seuils de points si nécessaire.

Langue de l'interface et des échanges : français.
