# Course aux notes

Petit jeu de lecture de notes pour smartphone : une note s'affiche, l'élève dit son nom à voix haute, et l'app mesure le temps de réponse. Avec un bon score, l'élève débloque un mot secret à montrer au professeur.

**Jouer :** https://pierremanu84.github.io/courseauxnotes/

- Clés : sol, fa, ut 3, ut 4 ; notes sur la portée ou avec lignes supplémentaires.
- Réponse à voix haute ou avec des boutons. La reconnaissance vocale tourne dans le téléphone : après un premier chargement de 42 Mo (en wifi de préférence), le jeu marche sans internet.

## Pour le professeur
Ouvre le fichier `reglages.js` (sur GitHub : https://github.com/pierremanu84/courseauxnotes/edit/main/reglages.js) et modifie le mot secret, le pourcentage de points requis ou les seuils de vitesse. Le site se met à jour environ 1 minute après « Commit changes ».

## Crédits
- Reconnaissance vocale : [Vosk](https://alphacephei.com/vosk/) (modèle français vosk-model-small-fr-0.22, licence Apache 2.0) via [vosk-browser](https://github.com/ccoreilly/vosk-browser) (Apache 2.0).
- Portée : [VexFlow](https://www.vexflow.com/) (MIT).
