// ============================================================
// DATA.JS — Contenu pédagogique complet
// Chapitres : Statistiques/Probabilités (stats) + Trigonométrie (trigo)
// Niveaux : Bloom 1→5 (Mémoriser, Comprendre, Appliquer, Analyser, Évaluer)
// ============================================================

const CHAPTERS = {

  // ──────────────────────────────────────────────────────────
  // CHAPITRE 9 : Statistiques, Pourcentages, Probabilités
  // ──────────────────────────────────────────────────────────
  stats: {
    id: 'stats',
    title: 'Statistiques & Probabilités',
    subtitle: 'Chapitre 9',
    color: '#6366f1',
    colorLight: '#e0e7ff',
    colorDark: '#4338ca',
    icon: '📊',

    mindmap: {
      root: 'Stats & Proba',
      children: [
        {
          label: 'Statistiques',
          color: '#6366f1',
          children: [
            { label: 'Moyenne',     detail: 'x̄ = Σnᵢxᵢ / N' },
            { label: 'Médiane',     detail: 'Valeur centrale de la série ordonnée' },
            { label: 'Quartiles',   detail: 'Q1 (25 %), Q3 (75 %), IQ = [Q1 ; Q3]' },
            { label: 'Variance',    detail: 'V = Σnᵢ(xᵢ − x̄)² / N' },
            { label: 'Écart-type',  detail: 'σ = √V  (dispersion autour de la moyenne)' },
          ]
        },
        {
          label: 'Pourcentages',
          color: '#8b5cf6',
          children: [
            { label: 'CM augmentation',      detail: 'CM = 1 + a/100  →  ex : +20 % ⟹ CM = 1,20' },
            { label: 'CM réduction',          detail: 'CM = 1 − r/100  →  ex : −15 % ⟹ CM = 0,85' },
            { label: 'Évolutions successives',detail: 'CM_total = CM1 × CM2  (on multiplie, jamais on additionne !)' },
            { label: 'Retrouver Vi',          detail: 'Vi = Vf / CM  (utile pour hors-taxe → TTC)' },
          ]
        },
        {
          label: 'Probabilités',
          color: '#a855f7',
          children: [
            { label: 'Équiprobabilité', detail: 'p(A) = Card(A) / Card(Ω)' },
            { label: 'Complément',      detail: 'p(Ā) = 1 − p(A)' },
            { label: 'Union',           detail: 'p(A∪B) = p(A) + p(B) − p(A∩B)' },
            { label: 'Incompatibles',   detail: 'A∩B = ∅  ⟹  p(A∪B) = p(A) + p(B)' },
          ]
        },
        {
          label: 'Fluctuation',
          color: '#7c3aed',
          children: [
            { label: 'Intervalle 95 %', detail: '[p − 1/√n ; p + 1/√n]' },
            { label: 'Conditions',      detail: 'n ≥ 25  et  p ∈ [0,2 ; 0,8]' },
          ]
        }
      ]
    },

    levels: [
      // ── NIVEAU 1 : MÉMORISER ──────────────────────────────
      {
        id: 1,
        bloom: 'Mémoriser',
        bloomDesc: 'Retiens les définitions et formules essentielles.',
        icon: '🧠',
        type: 'flashcards',
        content: [
          { front: 'Formule de la moyenne pondérée',         back: 'x̄ = Σnᵢ · xᵢ / N\n\nSomme (effectif × valeur) divisée par l\'effectif total.' },
          { front: 'Qu\'est-ce que la médiane ?',            back: 'Valeur qui partage la série ordonnée en deux moitiés égales.' },
          { front: 'Qu\'est-ce que Q1 ?',                   back: 'Premier quartile : valeur telle qu\'au moins 25 % des données sont ≤ Q1.' },
          { front: 'Formule de la variance',                 back: 'V = Σnᵢ(xᵢ − x̄)² / N' },
          { front: 'Formule de l\'écart-type',              back: 'σ = √V\n\nPlus σ est petit, plus la série est homogène.' },
          { front: 'CM pour une augmentation de a %',       back: 'CM = 1 + a/100\n\nEx : +20 % ⟹ CM = 1,20' },
          { front: 'CM pour une réduction de r %',          back: 'CM = 1 − r/100\n\nEx : −15 % ⟹ CM = 0,85' },
          { front: 'CM pour des évolutions successives',    back: 'CM_total = CM1 × CM2 × …\n\n⚠️ On multiplie, on n\'additionne JAMAIS les %.' },
          { front: 'Comment retrouver la valeur initiale ?',back: 'Vi = Vf / CM\n\nEx : prix TTC = 120 €, CM=1,20 ⟹ HT = 120/1,20 = 100 €' },
          { front: 'Qu\'est-ce qu\'une expérience aléatoire ?', back: 'Expérience reproductible dont le résultat ne peut pas être prédit à l\'avance.' },
          { front: 'Qu\'est-ce que l\'univers Ω ?',         back: 'Ensemble de tous les résultats possibles de l\'expérience aléatoire.' },
          { front: 'Formule de p(A) en équiprobabilité',   back: 'p(A) = Card(A) / Card(Ω)\n\n(cas favorables / cas possibles)' },
          { front: 'p(Ā) = ?',                             back: 'p(Ā) = 1 − p(A)\n\nProbabilité du complément de A.' },
          { front: 'Formule de p(A ∪ B)',                  back: 'p(A∪B) = p(A) + p(B) − p(A∩B)\n\nSi A et B incompatibles : p(A∪B) = p(A) + p(B)' },
          { front: 'Intervalle de fluctuation à 95 %',      back: '[p − 1/√n ; p + 1/√n]\n\nConditions : n ≥ 25 et p ∈ [0,2 ; 0,8]' },
          { front: 'Qu\'est-ce que l\'étendue ?',           back: 'Étendue = valeur max − valeur min\nMesure la dispersion totale de la série.' },
          { front: 'Qu\'est-ce que l\'intervalle interquartile ?', back: 'IQ = [Q1 ; Q3]\nContient les 50 % centraux des données.\nPlus IQ est petit → série homogène.' },
          { front: 'p(A ∩ B) si A et B sont incompatibles ?', back: 'p(A ∩ B) = 0\nA et B incompatibles ⟺ A ∩ B = ∅\nIls ne peuvent pas se réaliser en même temps.' },
          { front: 'Comment calculer 1/√n pour n = 400 ?', back: '1/√400 = 1/20 = 0,05\nInterv. de fluctuation : [p − 0,05 ; p + 0,05]' },
          { front: 'Qu\'est-ce qu\'un événement certain ?', back: 'Un événement dont la probabilité est 1.\np(Ω) = 1  (l\'univers entier est certain)' },
          { front: 'Qu\'est-ce qu\'un événement impossible ?', back: 'Un événement dont la probabilité est 0.\np(∅) = 0\n(aucun résultat ne lui correspond)' },
        ]
      },

      // ── NIVEAU 2 : COMPRENDRE ─────────────────────────────
      {
        id: 2,
        bloom: 'Comprendre',
        bloomDesc: 'As-tu bien saisi le sens de chaque notion ?',
        icon: '💡',
        type: 'qcm',
        content: [
          {
            question: "Que mesure l'écart-type σ d'une série statistique ?",
            options: ["La valeur la plus fréquente", "La dispersion des données autour de la moyenne", "La valeur centrale de la série"],
            answer: 1,
            explanation: "L'écart-type mesure à quel point les données s'éloignent de la moyenne. Plus σ est petit, plus les données sont regroupées → série homogène."
          },
          {
            question: "Si CM = 1,25, que s'est-il passé à la valeur ?",
            options: ["Elle a diminué de 25 %", "Elle a augmenté de 1,25 %", "Elle a augmenté de 25 %"],
            answer: 2,
            explanation: "CM = 1,25 = 1 + 0,25, donc augmentation de 25 %. Si CM > 1 → augmentation ; si CM < 1 → diminution."
          },
          {
            question: "L'intervalle interquartile [Q1 ; Q3] contient…",
            options: ["25 % des données", "50 % des données", "75 % des données"],
            answer: 1,
            explanation: "Q1 coupe à 25 %, Q3 à 75 %. L'intervalle [Q1 ; Q3] regroupe donc les 50 % des données centrales."
          },
          {
            question: "Que signifie « A et B incompatibles » ?",
            options: ["p(A) = p(B)", "A ∩ B = ∅ (ils ne peuvent pas se produire ensemble)", "A ∪ B = Ω"],
            answer: 1,
            explanation: "Incompatibles ↔ A ∩ B = ∅ : les deux événements ne peuvent pas se réaliser simultanément."
          },
          {
            question: "On augmente un prix de 10 %, puis on le diminue de 10 %. Le résultat est…",
            options: ["Identique au prix initial", "Légèrement inférieur au prix initial (−1 %)", "Légèrement supérieur"],
            answer: 1,
            explanation: "CM = 1,1 × 0,9 = 0,99. Le prix final est 99 % du prix initial → perte de 1 %. Les % ne s'annulent jamais !"
          },
          {
            question: "Deux séries ont la même moyenne. Laquelle est « plus homogène » ?",
            options: ["Celle avec l'écart-type le plus grand", "Celle avec l'écart-type le plus petit", "Elles le sont autant"],
            answer: 1,
            explanation: "Un petit écart-type signifie que les valeurs sont proches de la moyenne → série plus régulière/homogène."
          },
          {
            question: "En équiprobabilité, p(Ω) = ?",
            options: ["0", "1/n (avec n = Card(Ω))", "1"],
            answer: 2,
            explanation: "L'événement certain (l'univers entier Ω) a toujours une probabilité égale à 1."
          },
          {
            question: "Une série a une moyenne de 15 et un écart-type de 0. Que peut-on dire ?",
            options: ["Toutes les valeurs sont différentes", "Toutes les valeurs sont égales à 15", "La série est très dispersée"],
            answer: 1,
            explanation: "σ = 0 signifie qu'il n'y a aucune dispersion : toutes les valeurs sont identiques et égales à la moyenne."
          },
          {
            question: "Quel coefficient multiplicateur correspond à une réduction de 40 % ?",
            options: ["0,4", "0,6", "1,4"],
            answer: 1,
            explanation: "Réduction de 40 % → CM = 1 − 0,40 = 0,60. On multiplie par 0,6, pas par 0,4 !"
          },
          {
            question: "Si p(A) = 0,7, alors p(Ā) = ?",
            options: ["0,7", "0,3", "1,7"],
            answer: 1,
            explanation: "p(Ā) = 1 − p(A) = 1 − 0,7 = 0,3. Les probabilités d'un événement et de son complémentaire s'additionnent à 1."
          },
        ]
      },

      // ── NIVEAU 3 : APPLIQUER ──────────────────────────────
      {
        id: 3,
        bloom: 'Appliquer',
        bloomDesc: 'Sais-tu utiliser les formules pour calculer ?',
        icon: '✏️',
        type: 'exercise',
        content: [
          {
            question: "Les notes d'un élève sont : 8, 12, 15, 10, 14, 11.\nCalcule la moyenne (arrondie au centième).",
            answer: 11.67,
            tolerance: 0.05,
            unit: "",
            hint: "Additionne toutes les notes puis divise par leur nombre.",
            solution: "(8 + 12 + 15 + 10 + 14 + 11) / 6 = 70 / 6 ≈ 11,67"
          },
          {
            question: "Série ordonnée : 3, 5, 7, 9, 11, 13.\nQuelle est la médiane ?",
            answer: 8,
            tolerance: 0,
            unit: "",
            hint: "Avec 6 valeurs paires, la médiane = moyenne des 3ᵉ et 4ᵉ valeurs.",
            solution: "(7 + 9) / 2 = 8"
          },
          {
            question: "Un article coûte 80 € HT. TVA à 20 %.\nQuel est le prix TTC (en €) ?",
            answer: 96,
            tolerance: 0,
            unit: "€",
            hint: "CM pour +20 % = 1,20. Prix TTC = Prix HT × CM.",
            solution: "80 × 1,20 = 96 €"
          },
          {
            question: "Ω = {1, 2, 3, 4, 5, 6},  A = {2, 4, 6}.\nCalcule p(A).",
            answer: 0.5,
            tolerance: 0.01,
            unit: "",
            hint: "p(A) = Card(A) / Card(Ω). Compte les éléments.",
            solution: "p(A) = 3 / 6 = 0,5"
          },
          {
            question: "p(A) = 0,3  ;  p(B) = 0,5  ;  p(A∩B) = 0,1.\nCalcule p(A∪B).",
            answer: 0.7,
            tolerance: 0.01,
            unit: "",
            hint: "p(A∪B) = p(A) + p(B) − p(A∩B)",
            solution: "0,3 + 0,5 − 0,1 = 0,7"
          },
          {
            question: "Un prix augmente de 20 % puis de 10 %.\nQuel est le CM total ?",
            answer: 1.32,
            tolerance: 0.01,
            unit: "",
            hint: "CM_total = CM1 × CM2",
            solution: "1,20 × 1,10 = 1,32  (soit +32 % au total)"
          },
          {
            question: "Série : 4, 4, 6, 8, 8.\nCalcule la moyenne.",
            answer: 6,
            tolerance: 0.01,
            unit: "",
            hint: "Additionne les valeurs et divise par 5.",
            solution: "(4 + 4 + 6 + 8 + 8) / 5 = 30 / 5 = 6"
          },
          {
            question: "Un article vaut 150 € TTC avec une TVA de 20 %.\nQuel est le prix HT (en €) ?",
            answer: 125,
            tolerance: 0.01,
            unit: "€",
            hint: "Vi = Vf ÷ CM.  Ici CM = 1,20.",
            solution: "150 ÷ 1,20 = 125 €"
          },
          {
            question: "Ω = {1, 2, 3, 4, 5, 6, 7, 8}.  B = {2, 4, 6, 8}.\nCalcule p(B̄) (complémentaire de B).",
            answer: 0.5,
            tolerance: 0.01,
            unit: "",
            hint: "p(B) = 4/8, puis p(B̄) = 1 − p(B).",
            solution: "p(B) = 4/8 = 0,5  →  p(B̄) = 1 − 0,5 = 0,5"
          },
          {
            question: "n = 100 et p = 0,4.\nCalcule la borne supérieure de l'intervalle de fluctuation à 95 %.",
            answer: 0.5,
            tolerance: 0.01,
            unit: "",
            hint: "Borne sup = p + 1/√n.  1/√100 = ?",
            solution: "1/√100 = 0,1  →  0,4 + 0,1 = 0,5"
          },
        ]
      },

      // ── NIVEAU 4 : ANALYSER ───────────────────────────────
      {
        id: 4,
        bloom: 'Analyser',
        bloomDesc: 'Sais-tu comparer et mettre en relation les concepts ?',
        icon: '🔍',
        type: 'qcm',
        content: [
          {
            question: "Série A : moyenne = 10, σ = 2.\nSérie B : moyenne = 10, σ = 5.\nQuelle classe est la plus homogène ?",
            options: ["Série A (σ = 2)", "Série B (σ = 5)", "Impossible à dire, les moyennes sont identiques"],
            answer: 0,
            explanation: "La série A a un écart-type plus faible → les notes sont plus proches de la moyenne → classe plus homogène."
          },
          {
            question: "Un article augmente de 50 % puis diminue de 50 %. Comparé au prix initial, le résultat est…",
            options: ["Identique (les % s'annulent)", "Inférieur de 25 %", "Supérieur de 25 %"],
            answer: 1,
            explanation: "CM = 1,5 × 0,5 = 0,75 → perte de 25 % ! C'est le piège classique des évolutions successives."
          },
          {
            question: "p(A) = 0,4 et p(A∪B) = 0,7.\nSi A et B sont incompatibles, que vaut p(B) ?",
            options: ["0,3", "0,1", "1,1"],
            answer: 0,
            explanation: "A et B incompatibles ⟹ p(A∪B) = p(A) + p(B). Donc 0,7 = 0,4 + p(B) ⟹ p(B) = 0,3."
          },
          {
            question: "Dans un diagramme en boîte, la « boîte » (le rectangle central) représente…",
            options: ["Les 25 % des valeurs extrêmes basses", "Les 50 % des valeurs centrales [Q1 ; Q3]", "Toutes les valeurs de la série"],
            answer: 1,
            explanation: "La boîte s'étend de Q1 à Q3 et contient les 50 % centraux. La médiane est tracée à l'intérieur."
          },
          {
            question: "On effectue 10 lancers d'une pièce. Peut-on appliquer l'intervalle de fluctuation ?",
            options: ["Oui, n = 10 est suffisant", "Non, car n < 25 (condition non remplie)", "Oui, si la pièce est équilibrée"],
            answer: 1,
            explanation: "L'intervalle de fluctuation exige n ≥ 25. Avec seulement 10 lancers, la condition n'est pas satisfaite."
          },
          {
            question: "Deux séries ont le même écart-type mais des moyennes différentes. Que peut-on dire ?",
            options: ["Elles sont identiques", "Elles ont la même dispersion relative", "La série avec la plus grande moyenne est plus homogène"],
            answer: 1,
            explanation: "L'écart-type mesure la dispersion absolue. Même σ = même variabilité autour de la moyenne, quelle que soit la valeur de celle-ci."
          },
          {
            question: "p(A) = 0,6, p(B) = 0,5, p(A∩B) = 0,3.\nA et B sont-ils incompatibles ?",
            options: ["Oui, car p(A∩B) < p(A)", "Non, car p(A∩B) = 0,3 ≠ 0", "Impossible à dire sans plus d'information"],
            answer: 1,
            explanation: "A et B incompatibles ⟺ p(A∩B) = 0. Ici p(A∩B) = 0,3 ≠ 0, donc ils peuvent se réaliser ensemble : ils sont compatibles."
          },
          {
            question: "Une fréquence observée f = 0,55 est-elle dans l'intervalle de fluctuation [0,45 ; 0,65] ?",
            options: ["Non, elle en est trop proche du centre", "Oui, 0,55 ∈ [0,45 ; 0,65]", "On ne peut pas conclure sans connaître n"],
            answer: 1,
            explanation: "0,45 ≤ 0,55 ≤ 0,65 → la fréquence est dans l'intervalle. Ce résultat est donc cohérent avec p = 0,55 à 95 %."
          },
        ]
      },

      // ── NIVEAU 5 : ÉVALUER ────────────────────────────────
      {
        id: 5,
        bloom: 'Évaluer',
        bloomDesc: 'Sais-tu résoudre des problèmes complexes et justifier tes réponses ?',
        icon: '🏆',
        type: 'qcm',
        content: [
          {
            question: "Magasin A : deux soldes successifs −20 % puis −30 %.\nMagasin B : −50 % d'un coup.\nLequel est plus avantageux pour le client ?",
            options: [
              "Équivalents : les deux font −50 % au total",
              "Magasin A : CM = 0,8 × 0,7 = 0,56 → −44 % (moins bon)",
              "Magasin B : CM = 0,5 → −50 % (meilleur pour le client)"
            ],
            answer: 2,
            explanation: "Magasin A : 0,80 × 0,70 = 0,56 → −44 %. Magasin B : −50 %. Le magasin B donne une plus grande réduction totale."
          },
          {
            question: "p(A) = 0,5, n = 100. Intervalle de fluctuation à 95 % = [0,4 ; 0,6].\nOn observe 35 succès sur 100. Que conclure ?",
            options: [
              "C'est normal, 35/100 peut s'observer par hasard",
              "35/100 = 0,35 est hors de [0,4 ; 0,6] → résultat anormal, probable biais",
              "Il faut augmenter n pour conclure"
            ],
            answer: 1,
            explanation: "La fréquence 0,35 est en dehors de l'intervalle [0,4 ; 0,6]. Ce résultat est statistiquement anormal à 95 % → il y a probablement un biais."
          },
          {
            question: "Un salaire augmente de 15 % puis diminue de 8 %.\nQuel est le pourcentage d'évolution global ?",
            options: [
              "+7 % (on additionne 15 % − 8 %)",
              "+5,8 % (CM = 1,15 × 0,92 = 1,058)",
              "+6,2 % (CM = 1,15 × 0,92 = 1,062)"
            ],
            answer: 1,
            explanation: "CM = 1,15 × 0,92 = 1,058 → évolution = (1,058 − 1) × 100 = +5,8 %. On ne peut jamais additionner les pourcentages."
          },
          {
            question: "Série : 2, 4, 6, 8, 10. On ajoute 5 à chaque valeur. Quelle affirmation est vraie ?",
            options: [
              "La moyenne augmente de 5, l'écart-type reste inchangé",
              "La moyenne et l'écart-type augmentent tous les deux de 5",
              "Seul l'écart-type change"
            ],
            answer: 0,
            explanation: "Ajouter une constante déplace la moyenne (x̄_new = x̄ + 5) mais ne modifie pas la dispersion. L'écart-type σ reste identique."
          },
          {
            question: "p(A) = 0,4, p(B) = 0,3, A et B incompatibles.\np(A∪B) = ? et p(A∩B) = ?",
            options: [
              "p(A∪B) = 0,7  et  p(A∩B) = 0,12",
              "p(A∪B) = 0,7  et  p(A∩B) = 0",
              "p(A∪B) = 0,1  et  p(A∩B) = 0"
            ],
            answer: 1,
            explanation: "Incompatibles ⟹ p(A∩B) = 0 et p(A∪B) = p(A) + p(B) = 0,4 + 0,3 = 0,7."
          },
          {
            question: "Une série vaut x̄ = 12 et σ = 3. On multiplie toutes les valeurs par 2.\nQue deviennent x̄ et σ ?",
            options: [
              "x̄ = 14, σ = 5  (on ajoute 2 à chaque)",
              "x̄ = 24, σ = 6  (on multiplie par 2)",
              "x̄ = 24, σ = 3  (σ ne change pas)"
            ],
            answer: 1,
            explanation: "Multiplier par 2 double la moyenne ET l'écart-type : x̄_new = 24 et σ_new = 6. La dispersion est aussi multipliée par le même facteur."
          },
          {
            question: "La fréquence observée sur 400 lancers est f = 0,62 pour une pièce supposée équilibrée (p = 0,5).\nL'intervalle de fluctuation est [0,45 ; 0,55]. Quelle conclusion ?",
            options: [
              "Le résultat est normal, 0,62 est proche de 0,5",
              "0,62 est hors de l'intervalle → résultat suspect, la pièce est peut-être truquée",
              "L'intervalle ne s'applique pas car n = 400 est trop grand"
            ],
            answer: 1,
            explanation: "1/√400 = 0,05. Intervalle = [0,45 ; 0,55]. f = 0,62 est hors de cet intervalle → résultat anormal à 95 %. La pièce est probablement biaisée."
          },
        ]
      }
    ],

    // ── TEST DE POSITIONNEMENT (2 questions par niveau Bloom) ──
    positioningTest: [
      { level: 1, question: "Quelle est la formule du CM pour une augmentation de a % ?",
        options: ["CM = a/100", "CM = 1 + a/100", "CM = 1 − a/100"], answer: 1 },
      { level: 1, question: "p(Ā) = ?",
        options: ["p(A) + 1", "1 − p(A)", "p(A) × 2"], answer: 1 },
      { level: 2, question: "L'écart-type mesure…",
        options: ["La valeur centrale", "La dispersion autour de la moyenne", "La valeur la plus fréquente"], answer: 1 },
      { level: 2, question: "+10 % puis −10 % donne…",
        options: ["Identique (0 %)", "−1 %", "+1 %"], answer: 1 },
      { level: 3, question: "Ω = {1…6}, A = {1,3,5}. p(A) = ?",
        options: ["1/2", "1/3", "2/3"], answer: 0 },
      { level: 3, question: "100 € − 15 % = ?",
        options: ["85 €", "90 €", "115 €"], answer: 0 },
      { level: 4, question: "Série A σ=1, Série B σ=4 (même moyenne). Laquelle est plus homogène ?",
        options: ["Série A", "Série B", "Impossible à dire"], answer: 0 },
      { level: 4, question: "−25 % puis +25 %. Résultat ?",
        options: ["−6,25 % (inférieur)", "Identique", "+6,25 % (supérieur)"], answer: 0 },
      { level: 5, question: "p(A)=0,3, p(B)=0,4, p(A∩B)=0,1. p(A∪B) = ?",
        options: ["0,6", "0,7", "0,8"], answer: 0 },
      { level: 5, question: "L'intervalle de fluctuation s'applique si…",
        options: ["n ≥ 10 et p ∈ [0;1]", "n ≥ 25 et p ∈ [0,2 ; 0,8]", "n ≥ 100 toujours"], answer: 1 },
    ]
  },


  // ──────────────────────────────────────────────────────────
  // CHAPITRE 10 : Trigonométrie dans le cercle
  // ──────────────────────────────────────────────────────────
  trigo: {
    id: 'trigo',
    title: 'Trigonométrie',
    subtitle: 'Chapitre 10',
    color: '#10b981',
    colorLight: '#d1fae5',
    colorDark: '#059669',
    icon: '📐',

    mindmap: {
      root: 'Trigonométrie',
      children: [
        {
          label: 'Cercle trigo.',
          color: '#10b981',
          children: [
            { label: 'Rayon = 1',   detail: 'Centre O, repère direct (O, i⃗, j⃗)' },
            { label: 'cos(θ)',      detail: 'Abscisse du point M sur le cercle' },
            { label: 'sin(θ)',      detail: 'Ordonnée du point M sur le cercle' },
            { label: 'tan(θ)',      detail: 'sin(θ) / cos(θ)  (si cos(θ) ≠ 0)' },
          ]
        },
        {
          label: 'Radians',
          color: '#059669',
          children: [
            { label: 'Conversion', detail: '180° = π rad  |  1 rad ≈ 57°' },
            { label: '30° = π/6',  detail: '45° = π/4  |  60° = π/3  |  90° = π/2' },
            { label: 'Mesure princ.', detail: 'Unique mesure dans ]−π ; π]' },
          ]
        },
        {
          label: 'Valeurs remarq.',
          color: '#34d399',
          children: [
            { label: 'sin(π/6) = ½',   detail: 'cos(π/6) = √3/2' },
            { label: 'sin(π/4) = √2/2', detail: 'cos(π/4) = √2/2' },
            { label: 'sin(π/3) = √3/2', detail: 'cos(π/3) = ½' },
            { label: 'Identité fondamentale', detail: 'cos²(x) + sin²(x) = 1' },
          ]
        },
        {
          label: 'Symétries',
          color: '#6ee7b7',
          children: [
            { label: 'Angle opposé',       detail: 'sin(−θ) = −sin(θ)  |  cos(−θ) = cos(θ)' },
            { label: 'Supplémentaire',     detail: 'sin(π−θ) = sin(θ)  |  cos(π−θ) = −cos(θ)' },
            { label: 'π + θ',             detail: 'sin(π+θ) = −sin(θ)  |  cos(π+θ) = −cos(θ)' },
            { label: 'Complémentaire',     detail: 'sin(π/2−θ) = cos(θ)  |  cos(π/2−θ) = sin(θ)' },
          ]
        },
        {
          label: 'Fonctions',
          color: '#a7f3d0',
          children: [
            { label: 'Sinusoïde',  detail: 'Période 2π, amplitude 1' },
            { label: 'Parité',     detail: 'sin : impaire  |  cos : paire' },
          ]
        }
      ]
    },

    levels: [
      // ── NIVEAU 1 : MÉMORISER ──────────────────────────────
      {
        id: 1,
        bloom: 'Mémoriser',
        bloomDesc: 'Connais-tu les valeurs et formules de base ?',
        icon: '🧠',
        type: 'flashcards',
        content: [
          { front: '180° en radians',             back: 'π radians\n(1 rad ≈ 57°)' },
          { front: '30° en radians',              back: 'π / 6' },
          { front: '45° en radians',              back: 'π / 4' },
          { front: '60° en radians',              back: 'π / 3' },
          { front: '90° en radians',              back: 'π / 2' },
          { front: 'sin(0)',                      back: '0' },
          { front: 'sin(π/6)',                    back: '1/2  =  0,5' },
          { front: 'sin(π/4)',                    back: '√2/2  ≈  0,707' },
          { front: 'sin(π/3)',                    back: '√3/2  ≈  0,866' },
          { front: 'sin(π/2)',                    back: '1' },
          { front: 'cos(0)',                      back: '1' },
          { front: 'cos(π/6)',                    back: '√3/2  ≈  0,866' },
          { front: 'cos(π/4)',                    back: '√2/2  ≈  0,707' },
          { front: 'cos(π/3)',                    back: '1/2  =  0,5' },
          { front: 'cos(π/2)',                    back: '0' },
          { front: 'Identité fondamentale',       back: 'cos²(x) + sin²(x) = 1\n(pour tout réel x)' },
          { front: 'sin(−θ) = ?',                back: '−sin(θ)\n(sinus = fonction impaire)' },
          { front: 'cos(−θ) = ?',                back: 'cos(θ)\n(cosinus = fonction paire)' },
          { front: 'sin(π − θ) = ?',             back: 'sin(θ)\n(angles supplémentaires)' },
          { front: 'cos(π − θ) = ?',             back: '−cos(θ)\n(angles supplémentaires)' },
          { front: 'sin(π + θ) = ?',             back: '−sin(θ)\n(le sinus change de signe)' },
          { front: 'cos(π + θ) = ?',             back: '−cos(θ)\n(le cosinus change de signe)' },
          { front: 'sin(π/2 − θ) = ?',           back: 'cos(θ)\n(angles complémentaires)' },
          { front: 'cos(π/2 − θ) = ?',           back: 'sin(θ)\n(angles complémentaires)' },
          { front: 'tan(π/4) = ?',               back: '1\n(car sin(π/4) = cos(π/4) = √2/2)' },
          { front: 'Définition de tan(θ)',        back: 'tan(θ) = sin(θ) / cos(θ)\nDéfini si cos(θ) ≠ 0 (càd θ ≠ π/2 + kπ)' },
          { front: 'Cos et sin sont-ils pairs ou impairs ?', back: 'cos : PAIRE → cos(−θ) = cos(θ)\nsin : IMPAIRE → sin(−θ) = −sin(θ)' },
        ]
      },

      // ── NIVEAU 2 : COMPRENDRE ─────────────────────────────
      {
        id: 2,
        bloom: 'Comprendre',
        bloomDesc: 'Comprends-tu les concepts du cercle trigonométrique ?',
        icon: '💡',
        type: 'qcm',
        content: [
          {
            question: "Sur le cercle trigonométrique, cos(θ) correspond à…",
            options: ["L'ordonnée du point M", "L'abscisse du point M", "La longueur de l'arc AM"],
            answer: 1,
            explanation: "cos(θ) = abscisse (x) de M, et sin(θ) = ordonnée (y) de M sur le cercle de rayon 1."
          },
          {
            question: "Le sens trigonométrique (positif) est…",
            options: ["Dans le sens des aiguilles d'une montre", "Dans le sens inverse des aiguilles d'une montre", "Horizontal, de gauche à droite"],
            answer: 1,
            explanation: "Le sens trigonométrique est antihoraire (inverse des aiguilles d'une montre). Les angles positifs sont mesurés dans ce sens."
          },
          {
            question: "cos(−θ) = ?",
            options: ["−cos(θ)", "cos(θ)", "sin(θ)"],
            answer: 1,
            explanation: "Le cosinus est une fonction paire : cos(−θ) = cos(θ). La courbe cosinus est symétrique par rapport à l'axe des ordonnées."
          },
          {
            question: "La période des fonctions sinus et cosinus est…",
            options: ["π", "2π", "π/2"],
            answer: 1,
            explanation: "sin(x + 2π) = sin(x) et cos(x + 2π) = cos(x). Un tour complet du cercle = 2π."
          },
          {
            question: "cos²(x) + sin²(x) = ?",
            options: ["0", "1", "2"],
            answer: 1,
            explanation: "C'est l'identité fondamentale. Elle vient du théorème de Pythagore dans le cercle de rayon 1 : x² + y² = 1."
          },
          {
            question: "sin(π − θ) = ?",
            options: ["−sin(θ)", "cos(θ)", "sin(θ)"],
            answer: 2,
            explanation: "sin(π − θ) = sin(θ). Les angles supplémentaires ont le même sinus. Géométriquement, M et M' sont symétriques par rapport à l'axe des ordonnées."
          },
          {
            question: "Sur le cercle trigonométrique, dans quel cadrant cos(θ) est-il négatif ?",
            options: ["Cadrants 1 et 2 (partie droite)", "Cadrants 2 et 3 (partie gauche)", "Cadrants 3 et 4 (partie basse)"],
            answer: 1,
            explanation: "cos(θ) = abscisse de M. À gauche de l'axe des ordonnées (cadrants 2 et 3), l'abscisse est négative → cos(θ) < 0."
          },
          {
            question: "Quelle est la valeur de sin²(π/3) + cos²(π/3) ?",
            options: ["1/2", "3/4", "1"],
            answer: 2,
            explanation: "L'identité fondamentale cos²(x) + sin²(x) = 1 est vraie pour TOUT réel x, y compris x = π/3."
          },
          {
            question: "Que représente sin(θ) lorsque θ = 0 ?",
            options: ["sin(0) = 1", "sin(0) = 0", "sin(0) = 1/2"],
            answer: 1,
            explanation: "Pour θ = 0, le point M est au sommet droit du cercle (1, 0). Son ordonnée est 0, donc sin(0) = 0."
          },
        ]
      },

      // ── NIVEAU 3 : APPLIQUER ──────────────────────────────
      {
        id: 3,
        bloom: 'Appliquer',
        bloomDesc: 'Sais-tu convertir et calculer des valeurs trigonométriques ?',
        icon: '✏️',
        type: 'qcm',
        content: [
          {
            question: "Convertis 60° en radians.",
            options: ["π/4", "π/3", "π/2"],
            answer: 1,
            explanation: "60° × π/180 = 60π/180 = π/3."
          },
          {
            question: "Convertis π/4 en degrés.",
            options: ["30°", "45°", "60°"],
            answer: 1,
            explanation: "π/4 × 180/π = 180/4 = 45°."
          },
          {
            question: "Calcule cos(3π/4).\n(Utilise cos(π − π/4) = −cos(π/4))",
            options: ["√2/2", "−√2/2", "−1/2"],
            answer: 1,
            explanation: "3π/4 = π − π/4. Donc cos(3π/4) = cos(π − π/4) = −cos(π/4) = −√2/2."
          },
          {
            question: "Calcule sin(2π/3).\n(Utilise sin(π − π/3) = sin(π/3))",
            options: ["−√3/2", "1/2", "√3/2"],
            answer: 2,
            explanation: "2π/3 = π − π/3. Donc sin(2π/3) = sin(π − π/3) = sin(π/3) = √3/2."
          },
          {
            question: "Quelle est la mesure principale de 5π/3 dans ]−π ; π] ?",
            options: ["2π/3", "π/3", "−π/3"],
            answer: 2,
            explanation: "5π/3 − 2π = 5π/3 − 6π/3 = −π/3. Et −π/3 ∈ ]−π ; π]. Mesure principale = −π/3."
          },
          {
            question: "Calcule sin(−π/4) en utilisant la parité.",
            options: ["√2/2", "−√2/2", "−1/2"],
            answer: 1,
            explanation: "sin est impaire : sin(−π/4) = −sin(π/4) = −√2/2."
          },
          {
            question: "Calcule cos(−π/3).",
            options: ["−1/2", "1/2", "√3/2"],
            answer: 1,
            explanation: "cos est paire : cos(−π/3) = cos(π/3) = 1/2."
          },
          {
            question: "Quelle est la mesure principale de 7π/4 dans ]−π ; π] ?",
            options: ["3π/4", "−π/4", "π/4"],
            answer: 1,
            explanation: "7π/4 − 2π = 7π/4 − 8π/4 = −π/4. Et −π/4 ∈ ]−π ; π]. Mesure principale = −π/4."
          },
          {
            question: "Calcule sin(π + π/6) en utilisant la formule adaptée.",
            options: ["1/2", "−1/2", "√3/2"],
            answer: 1,
            explanation: "sin(π + θ) = −sin(θ). Donc sin(π + π/6) = −sin(π/6) = −1/2."
          },
        ]
      },

      // ── NIVEAU 4 : ANALYSER ───────────────────────────────
      {
        id: 4,
        bloom: 'Analyser',
        bloomDesc: 'Sais-tu exploiter les symétries et raisonner sur le cercle ?',
        icon: '🔍',
        type: 'qcm',
        content: [
          {
            question: "Pour calculer sin(5π/6), quelle est la bonne démarche ?",
            options: [
              "sin(−θ) = −sin(θ) car 5π/6 est un grand angle",
              "sin(π−θ) = sin(θ) car 5π/6 = π − π/6 ⟹ sin(5π/6) = sin(π/6) = 1/2",
              "sin(π+θ) = −sin(θ) car 5π/6 = π + π/6"
            ],
            answer: 1,
            explanation: "5π/6 = π − π/6 → symétrie supplémentaire → sin(5π/6) = sin(π/6) = 1/2."
          },
          {
            question: "cos(7π/4). On remarque que 7π/4 = 2π − π/4. Donc cos(7π/4) = ?",
            options: ["−√2/2", "√2/2", "−1/2"],
            answer: 1,
            explanation: "cos(2π − π/4) = cos(−π/4) = cos(π/4) = √2/2. (cosinus est paire)"
          },
          {
            question: "Sur l'intervalle [0 ; π], sin(x) est…",
            options: ["Toujours positif ou nul", "Toujours négatif ou nul", "Tantôt positif, tantôt négatif"],
            answer: 0,
            explanation: "Sur [0 ; π], les points M sont dans le demi-cercle supérieur (ordonnée y ≥ 0) → sin(x) ≥ 0."
          },
          {
            question: "Parmi ces angles, lequel a le même cosinus que π/3 ?",
            options: [
              "2π/3  (car cos(π − π/3) = −cos(π/3))",
              "−π/3  (car cos(−π/3) = cos(π/3) : cosinus paire)",
              "4π/3  (car cos(π + π/3) = −cos(π/3))"
            ],
            answer: 1,
            explanation: "cos(−π/3) = cos(π/3) = 1/2 car cosinus est paire. Les autres donnent −1/2."
          },
          {
            question: "En comparant les courbes de sin et cos, laquelle est vraie ?",
            options: [
              "cos(x) = sin(x + π/2)",
              "cos(x) = sin(x − π/2)",
              "Les deux courbes sont identiques"
            ],
            answer: 0,
            explanation: "cos(x) = sin(x + π/2). La courbe cosinus est la courbe sinus décalée de π/2 vers la gauche."
          },
          {
            question: "Pour calculer cos(11π/6), quelle démarche est correcte ?",
            options: [
              "11π/6 = 2π − π/6 → cos(11π/6) = cos(−π/6) = cos(π/6) = √3/2",
              "11π/6 = π + 5π/6 → cos(11π/6) = −cos(5π/6)",
              "cos(11π/6) = cos(π/6) = √3/2 directement"
            ],
            answer: 0,
            explanation: "11π/6 = 2π − π/6 → cos(2π − π/6) = cos(−π/6) = cos(π/6) = √3/2. (cosinus paire et périodique)"
          },
          {
            question: "Sur [π ; 2π], sin(x) est…",
            options: ["Toujours positif ou nul", "Toujours négatif ou nul", "Tantôt positif, tantôt négatif"],
            answer: 1,
            explanation: "Sur [π ; 2π], les points M sont dans le demi-cercle inférieur (ordonnée y ≤ 0) → sin(x) ≤ 0."
          },
          {
            question: "sin(θ) = −1/2, θ ∈ [−π ; 0]. Laquelle est la bonne solution ?",
            options: [
              "θ = −π/6  (sin est impaire, donc sin(−π/6) = −1/2)",
              "θ = π/6",
              "θ = 5π/6"
            ],
            answer: 0,
            explanation: "sin(π/6) = 1/2, donc sin(−π/6) = −1/2 car sin est impaire. Et −π/6 ∈ [−π ; 0] ✓."
          },
        ]
      },

      // ── NIVEAU 5 : ÉVALUER ────────────────────────────────
      {
        id: 5,
        bloom: 'Évaluer',
        bloomDesc: 'Sais-tu résoudre des problèmes complexes et justifier ?',
        icon: '🏆',
        type: 'qcm',
        content: [
          {
            question: "On cherche tous les x ∈ [0 ; 2π] tels que cos(x) = 1/2.\nQuelle est la bonne réponse ?",
            options: [
              "x = π/3 seulement",
              "x = π/3 et x = 5π/3  (car cos(2π − π/3) = cos(π/3))",
              "x = π/3 et x = 2π/3  (car cos(π − π/3) = cos(π/3))"
            ],
            answer: 1,
            explanation: "cos(x) = 1/2 ⟹ x = π/3 ou x = −π/3 = 2π − π/3 = 5π/3 dans [0 ; 2π]. cos(2π/3) = −1/2 ≠ 1/2."
          },
          {
            question: "On sait que cos(x) = 3/5. Que vaut sin²(x) ?",
            options: ["9/25", "16/25", "4/5"],
            answer: 1,
            explanation: "cos²(x) + sin²(x) = 1 ⟹ sin²(x) = 1 − (3/5)² = 1 − 9/25 = 16/25."
          },
          {
            question: "La mesure principale de −31π/6 dans ]−π ; π] est…",
            options: ["π/6", "5π/6", "−π/6"],
            answer: 1,
            explanation: "−31π/6 + 6π = −31π/6 + 36π/6 = 5π/6. On vérifie : 5π/6 ∈ ]−π ; π]. ✓"
          },
          {
            question: "sin(θ) = √3/2 avec θ ∈ [0 ; π]. Combien y a-t-il de solutions et lesquelles ?",
            options: [
              "Une seule : θ = π/3",
              "Deux : θ = π/3 et θ = 2π/3",
              "Deux : θ = π/6 et θ = 5π/6"
            ],
            answer: 1,
            explanation: "sin(θ) = √3/2 dans [0 ; π] → θ = π/3 et θ = π − π/3 = 2π/3. Les deux appartiennent à [0 ; π]."
          },
          {
            question: "On sait que sin(x) = 5/13 et x ∈ [0 ; π/2]. Que vaut cos(x) ?",
            options: ["12/13", "8/13", "−12/13"],
            answer: 0,
            explanation: "cos²(x) = 1 − sin²(x) = 1 − 25/169 = 144/169. Donc cos(x) = 12/13 (positif car x ∈ [0 ; π/2])."
          },
          {
            question: "Résoudre cos(x) = −√3/2 dans [0 ; 2π]. Quelles solutions ?",
            options: [
              "x = 5π/6 et x = 7π/6",
              "x = π/6 et x = 11π/6",
              "x = 2π/3 et x = 4π/3"
            ],
            answer: 0,
            explanation: "cos(π/6) = √3/2, donc cos(π − π/6) = −√3/2 → x = 5π/6. Aussi cos(π + π/6) = −√3/2 → x = 7π/6."
          },
          {
            question: "La valeur de tan(π/6) est…",
            options: ["√3", "1/√3 = √3/3", "1/2"],
            answer: 1,
            explanation: "tan(π/6) = sin(π/6)/cos(π/6) = (1/2)/(√3/2) = 1/√3 = √3/3 ≈ 0,577."
          },
        ]
      }
    ],

    // ── TEST DE POSITIONNEMENT ──────────────────────────────
    positioningTest: [
      { level: 1, question: "sin(π/4) = ?",
        options: ["1/2", "√2/2", "√3/2"], answer: 1 },
      { level: 1, question: "60° en radians = ?",
        options: ["π/4", "π/3", "π/2"], answer: 1 },
      { level: 2, question: "cos(−θ) = ?",
        options: ["−cos(θ)", "cos(θ)", "sin(θ)"], answer: 1 },
      { level: 2, question: "Sur le cercle trigo., sin(θ) est…",
        options: ["L'abscisse de M", "L'ordonnée de M", "L'arc AM"], answer: 1 },
      { level: 3, question: "cos(3π/4) = ?",
        options: ["√2/2", "−√2/2", "−1/2"], answer: 1 },
      { level: 3, question: "π/6 en degrés = ?",
        options: ["15°", "30°", "45°"], answer: 1 },
      { level: 4, question: "sin(5π/6) = ?",
        options: ["−1/2", "1/2", "√3/2"], answer: 1 },
      { level: 4, question: "cos(7π/4) = ?",
        options: ["−√2/2", "√2/2", "1/2"], answer: 1 },
      { level: 5, question: "cos(x) = 1/2 dans [0 ; 2π] : combien de solutions ?",
        options: ["1", "2", "4"], answer: 1 },
      { level: 5, question: "cos²(x) = 9/25 ⟹ sin²(x) = ?",
        options: ["3/5", "16/25", "4/25"], answer: 1 },
    ]
  }
};

// ──────────────────────────────────────────────────────────
// BADGES
// ──────────────────────────────────────────────────────────
const BADGES = [
  { id: 'stats_1', chapter: 'stats', level: 1, name: 'Mémoriseur',       icon: '🧠', desc: 'Définitions & formules stats maîtrisées' },
  { id: 'stats_2', chapter: 'stats', level: 2, name: 'Analyste',          icon: '💡', desc: 'Sens des notions statistiques compris' },
  { id: 'stats_3', chapter: 'stats', level: 3, name: 'Calculateur',       icon: '✏️', desc: 'Formules appliquées avec succès' },
  { id: 'stats_4', chapter: 'stats', level: 4, name: 'Comparateur',       icon: '🔍', desc: 'Maîtrise de l\'analyse comparative' },
  { id: 'stats_5', chapter: 'stats', level: 5, name: 'Expert Stats',      icon: '🏆', desc: 'Statistiques & Probabilités maîtrisées !' },
  { id: 'trigo_1', chapter: 'trigo', level: 1, name: 'Cercle débutant',   icon: '⭕', desc: 'Valeurs remarquables mémorisées' },
  { id: 'trigo_2', chapter: 'trigo', level: 2, name: 'Géomètre',          icon: '📐', desc: 'Cercle trigonométrique compris' },
  { id: 'trigo_3', chapter: 'trigo', level: 3, name: 'Convertisseur',     icon: '🔄', desc: 'Conversions et calculs réussis' },
  { id: 'trigo_4', chapter: 'trigo', level: 4, name: 'Symétricien',       icon: '🪞', desc: 'Symétries trigonométriques maîtrisées' },
  { id: 'trigo_5', chapter: 'trigo', level: 5, name: 'Expert Trigo',      icon: '⭐', desc: 'Trigonométrie entièrement maîtrisée !' },
  { id: 'both',    chapter: null,    level: null, name: 'Mathématicien',  icon: '🎓', desc: 'Les deux chapitres complétés — bravo !' },
];
