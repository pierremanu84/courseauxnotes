# Course aux notes — contexte du projet

App web (une seule page, `index.html`) pour un professeur de musique. Elle sert à entraîner ses élèves à la lecture de notes, sur smartphone.

## Ce que fait l'app
- Affiche une note à la fois sur une portée (clé de sol, fa, ut 3 ou ut 4), rendue avec VexFlow 4.2.3 (CDN jsdelivr, `vexflow-bravura.js`, global `Vex`).
- L'élève dit le nom de la note (do ré mi fa sol la si) ; la Web Speech API (`webkitSpeechRecognition`, `fr-FR`, continuous + interimResults) le reconnaît. Mode boutons en secours.
- Chrono par note (de l'affichage à la bonne réponse). Points : 3 si ≤ 2 s, 2 si ≤ 4 s, sinon 1 ; 0 si une mauvaise réponse a précédé.
- Mot secret affiché si score ≥ 75 % du max (simple, pas sécurisé : c'est voulu, « l'élève joue le jeu »).
- Écran de fin : score, temps moyen, erreurs, temps moyen par nom de note.

## Structure du code (index.html)
- Réglages du prof dans `reglages.js` (global `REGLAGES` : `motSecret`, `pourcentageRequis`, `rapide`, `moyen`, `langue`), commenté en français, à garder simple. `index.html` le fusionne dans `CONFIG` par-dessus des valeurs par défaut (la page marche même si le fichier est absent ou cassé).
- `HOMO` : homophones que le moteur vocal peut renvoyer (« mie », « scie », « raie », « là »…). Les mots sont normalisés (minuscules, sans accents) par `norm()`. C'est ici qu'on ajoute les mots mal reconnus remontés par les tests.
- Reconnaissance : `startRec()` doit être appelée directement dans le gestionnaire de clic (exigence navigateur). `maxAlternatives = 5`. Bonne réponse acceptée dès le texte provisoire (dans n'importe quelle alternative) ; mauvaise réponse comptée seulement sur un résultat final (dernier nom de note de l'alternative principale). `used[i]` = mots déjà utilisés du résultat i, pour ne pas réutiliser un mot entre deux notes ; remis à zéro au redémarrage auto sur `onend`.
- `drawStaff(el, key, color, clef)` : dessine la portée et centre la note (translation du groupe `.vf-stavenote`).
- Réglages élève mémorisés dans localStorage (préfixe `ldn-`).

## Hébergement
- GitHub Pages sur la branche `main`, racine → https://pierremanu84.github.io/courseauxnotes/
- HTTPS obligatoire pour le micro. La reconnaissance vocale fonctionne dans Chrome (Android) et Safari (iOS), avec une connexion internet ; pas dans Firefox.

## Pistes suivantes (à confirmer avec le prof)
1. Tester la voix sur de vrais téléphones et enrichir `HOMO` avec les mots mal reconnus.
2. Mode défilement : plusieurs notes à la suite qui avancent.
3. Manifeste PWA + icône pour « Ajouter à l'écran d'accueil ».
4. Option : code de réussite vérifiable par le prof (prénom + date + score → code), si de la triche apparaît.
5. Tenir compte du délai de la reconnaissance vocale (≈ 0,3–0,8 s) dans les seuils de points si nécessaire.

Langue de l'interface et des échanges : français.
