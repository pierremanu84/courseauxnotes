/* =====================================================================
   RÉGLAGES DU PROFESSEUR — Course aux notes
   ---------------------------------------------------------------------
   Modifie seulement ce qui est entre guillemets ou les nombres.
   Garde les guillemets "…" et les virgules telles qu'elles sont.
   Le site se met à jour environ 1 minute après l'enregistrement.
   ===================================================================== */
var REGLAGES = {
  motSecret: {               // le mot que l'élève doit te rapporter, un par clé :
    sol: "PAPILLON",         //   clé de sol
    fa:  "HIBOU",            //   clé de fa
    ut3: "KOALA",            //   clé d'ut 3e ligne
    ut4: "TORTUE"            //   clé d'ut 4e ligne
  },
  pourcentageRequis: 100,    // % des points maximum pour débloquer le mot (100 = sans faute)
  rapide: 2,                 // réponse en moins de 2 s  -> 3 points
  moyen: 4,                  // réponse en moins de 4 s  -> 2 points (sinon 1 point ; 0 si erreur avant)
  tempsMax: 2                // au bout de 2 s sans bonne réponse : 0 point, note suivante (0 = pas de limite)
};
