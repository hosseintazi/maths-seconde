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
    title: 'Statistiques',
    subtitle: 'Chapitre 9',
    color: '#6366f1',
    colorLight: '#e0e7ff',
    colorDark: '#4338ca',
    icon: '📊',

    mindmap: {
      root: 'Statistiques',
      children: [
        {
          label: 'Vocabulaire',
          color: '#6366f1',
          children: [
            { label: 'Population',   detail: 'Ensemble sur lequel on travaille en statistique' },
            { label: 'Échantillon',  detail: 'Partie restreinte de la population étudiée' },
            { label: 'Individu',     detail: 'Élément de la population' },
            { label: 'Caractère',    detail: 'Particularité commune étudiée (= variable)' },
            { label: 'Modalités',    detail: 'Valeurs prises par le caractère' },
          ]
        },
        {
          label: 'Types de variables',
          color: '#8b5cf6',
          children: [
            { label: 'Qualitatif',  detail: 'Ne s\'exprime pas par un nombre (ex : couleur)' },
            { label: 'Discret',     detail: 'Valeurs isolées (ex : nombre d\'enfants)' },
            { label: 'Continu',     detail: 'Valeurs dans un intervalle réel (ex : taille)' },
            { label: 'Classes',     detail: 'Regroupement des valeurs continues en intervalles' },
          ]
        },
        {
          label: 'Effectifs',
          color: '#a855f7',
          children: [
            { label: 'Effectif nᵢ',   detail: 'Nombre d\'individus ayant la modalité xᵢ' },
            { label: 'Effectif total N', detail: 'N = Σnᵢ  (somme de tous les effectifs)' },
            { label: 'Fréquence fᵢ',  detail: 'fᵢ = nᵢ / N  (∈ [0;1], Σfᵢ = 1)' },
            { label: 'Eff. cumulés', detail: 'Somme des effectifs jusqu\'à la valeur xᵢ' },
          ]
        },
        {
          label: 'Tendance centrale',
          color: '#7c3aed',
          children: [
            { label: 'Mode',    detail: 'Valeur d\'effectif le plus élevé (peut être multiple)' },
            { label: 'Moyenne', detail: 'x̄ = Σnᵢxᵢ / N' },
            { label: 'Médiane', detail: 'Valeur qui partage la série en deux moitiés égales' },
          ]
        },
        {
          label: 'Dispersion',
          color: '#4f46e5',
          children: [
            { label: 'Étendue',      detail: 'e = Max − Min' },
            { label: 'Q1 / Q3',      detail: 'Q1 : 25 % des données ≤ Q1 | Q3 : 75 % ≤ Q3' },
            { label: 'Écart IQ',     detail: 'Q3 − Q1  (dispersion des 50 % centraux)' },
            { label: 'Variance V',   detail: 'V = Σnᵢ(xᵢ − x̄)² / N' },
            { label: 'Écart-type σ', detail: 'σ = √V  (même unité que les données)' },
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
          { front: 'Qu\'est-ce qu\'une population ?',        back: 'L\'ensemble sur lequel on travaille en statistique.' },
          { front: 'Qu\'est-ce qu\'un échantillon ?',        back: 'Une partie restreinte de la population, étudiée lorsque la population est trop vaste.' },
          { front: 'Qu\'est-ce qu\'un individu ?',           back: 'Un élément de la population étudiée.' },
          { front: 'Qu\'est-ce qu\'un caractère (variable) ?', back: 'La particularité commune que l\'on étudie sur tous les individus.' },
          { front: 'Qu\'est-ce que les modalités ?',         back: 'Les valeurs prises par le caractère étudié.' },
          { front: 'Caractère qualitatif vs quantitatif',   back: 'Qualitatif : ne s\'exprime pas par un nombre (ex : couleur)\nQuantitatif : s\'exprime par un nombre ordonné (ex : note)' },
          { front: 'Caractère discret vs continu',          back: 'Discret : valeurs isolées (ex : nb d\'enfants)\nContinu : valeurs dans un intervalle réel (ex : taille)' },
          { front: 'Formule de la fréquence fᵢ',            back: 'fᵢ = nᵢ / N\n\nnᵢ = effectif de la modalité\nN = effectif total\nfᵢ ∈ [0 ; 1]  et  Σfᵢ = 1' },
          { front: 'Qu\'est-ce que le mode ?',              back: 'La valeur du caractère dont l\'effectif est le plus grand.\nUne série peut avoir plusieurs modes.' },
          { front: 'Formule de la moyenne pondérée',        back: 'x̄ = Σnᵢ · xᵢ / N\n\nou : x̄ = f₁x₁ + f₂x₂ + … + fₖxₖ' },
          { front: 'Propriété de linéarité de la moyenne', back: 'Si la série (xᵢ) a pour moyenne x̄,\nalors (axᵢ + b) a pour moyenne :\nx̄\' = a · x̄ + b' },
          { front: 'Définition de la médiane (N impair)',   back: 'Valeur de rang (N+1)/2 dans la série ordonnée.\nElle partage la série en deux moitiés égales.' },
          { front: 'Définition de la médiane (N pair)',     back: 'Demi-somme des valeurs de rang N/2 et N/2 + 1\ndans la série ordonnée.' },
          { front: 'Définition de Q1',                      back: 'Premier quartile : la plus petite valeur telle\nqu\'au moins 25 % des données lui soient ≤.' },
          { front: 'Définition de Q3',                      back: 'Troisième quartile : la plus petite valeur telle\nqu\'au moins 75 % des données lui soient ≤.' },
          { front: 'Formule de l\'étendue',                 back: 'e = Max − Min\n\nDifférence entre la plus grande et la plus petite valeur.' },
          { front: 'Intervalle interquartile',              back: '[Q1 ; Q3]\nContient au moins 50 % des données.\nMesure la dispersion autour de la médiane.' },
          { front: 'Écart interquartile',                   back: 'Q3 − Q1\n\nPlus il est petit, plus les 50 % centraux sont concentrés.' },
          { front: 'Formule de la variance V',              back: 'V = Σnᵢ(xᵢ − x̄)² / N\n\nMoyenne des carrés des écarts à la moyenne.' },
          { front: 'Formule de l\'écart-type σ',            back: 'σ = √V\n\nMême unité que les données.\nPlus σ est petit → série homogène.' },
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
            question: "Le nombre d'élèves ayant obtenu la note 8 dans une classe est appelé…",
            options: ["La fréquence de la note 8", "L'effectif de la note 8", "La modalité de la note 8"],
            answer: 1,
            explanation: "L'effectif nᵢ est le nombre d'individus ayant une modalité donnée. La fréquence est le rapport effectif/total."
          },
          {
            question: "Un caractère est dit « continu » lorsque…",
            options: ["Il ne peut prendre qu'un nombre fini de valeurs isolées", "Ses valeurs appartiennent à tout un intervalle réel", "Il ne s'exprime pas par un nombre"],
            answer: 1,
            explanation: "Un caractère continu prend ses valeurs dans un intervalle réel (ex : taille, poids, temps). On regroupe alors les données en classes."
          },
          {
            question: "Que mesure l'écart-type σ d'une série statistique ?",
            options: ["La valeur la plus fréquente", "La dispersion des données autour de la moyenne", "La valeur centrale de la série"],
            answer: 1,
            explanation: "L'écart-type mesure à quel point les données s'éloignent de la moyenne. Plus σ est petit, plus les données sont regroupées → série homogène."
          },
          {
            question: "L'intervalle interquartile [Q1 ; Q3] contient…",
            options: ["25 % des données", "50 % des données", "75 % des données"],
            answer: 1,
            explanation: "Q1 coupe à 25 %, Q3 à 75 %. L'intervalle [Q1 ; Q3] regroupe les 50 % des données centrales."
          },
          {
            question: "Deux séries ont la même moyenne. Laquelle est « plus homogène » ?",
            options: ["Celle avec l'écart-type le plus grand", "Celle avec l'écart-type le plus petit", "Elles le sont autant"],
            answer: 1,
            explanation: "Un petit écart-type signifie que les valeurs sont proches de la moyenne → série plus régulière/homogène."
          },
          {
            question: "La somme de toutes les fréquences d'une série statistique est toujours égale à…",
            options: ["N (l'effectif total)", "1", "100"],
            answer: 1,
            explanation: "Σfᵢ = Σ(nᵢ/N) = (Σnᵢ)/N = N/N = 1. Exprimées en pourcentages, les fréquences totalisent 100 %."
          },
          {
            question: "Une série a une moyenne de 12 et un écart-type de 0. Que peut-on dire ?",
            options: ["Toutes les valeurs sont différentes", "Toutes les valeurs sont égales à 12", "La série est très dispersée"],
            answer: 1,
            explanation: "σ = 0 signifie aucune dispersion : toutes les valeurs sont identiques et égales à la moyenne."
          },
          {
            question: "Dans une série, la médiane Me est la valeur telle que…",
            options: ["Elle a l'effectif le plus grand", "50 % des valeurs lui sont inférieures ou égales", "Elle est égale à la moyenne"],
            answer: 1,
            explanation: "La médiane partage la série ordonnée en deux moitiés de même effectif. Elle n'est pas forcément égale à la moyenne."
          },
          {
            question: "L'étendue d'une série mesure…",
            options: ["La dispersion autour de la moyenne", "La différence entre la plus grande et la plus petite valeur", "La concentration des 50 % centraux"],
            answer: 1,
            explanation: "Étendue = Max − Min. Elle tient compte uniquement des valeurs extrêmes et est sensible aux valeurs aberrantes."
          },
          {
            question: "Quelle propriété utilise-t-on si toute la série est augmentée de 3 points ?",
            options: ["La variance est aussi augmentée de 3", "La moyenne augmente de 3, l'écart-type reste inchangé", "La médiane reste inchangée"],
            answer: 1,
            explanation: "Linéarité de la moyenne : x̄' = x̄ + 3. Mais l'écart-type mesure une dispersion relative → ajouter une constante ne change pas la dispersion."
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
            hint: "Additionne toutes les notes puis divise par leur nombre (6).",
            solution: "(8 + 12 + 15 + 10 + 14 + 11) / 6 = 70 / 6 ≈ 11,67"
          },
          {
            question: "Série ordonnée : 3, 5, 7, 9, 11, 13 (N = 6).\nQuelle est la médiane ?",
            answer: 8,
            tolerance: 0,
            unit: "",
            hint: "N = 6 (pair) : médiane = moyenne des valeurs de rang 3 et 4.",
            solution: "(7 + 9) / 2 = 8"
          },
          {
            question: "Série : 4, 4, 5, 6, 6, 7, 8, 8, 9, 10 (N = 10).\nCalcule Q1.",
            answer: 5,
            tolerance: 0,
            unit: "",
            hint: "N/4 = 2,5 → non entier → Q1 = valeur de rang immédiatement supérieur à 2,5 = rang 3.",
            solution: "N/4 = 2,5 → rang 3 → Q1 = 5"
          },
          {
            question: "Même série : 4, 4, 5, 6, 6, 7, 8, 8, 9, 10 (N = 10).\nCalcule Q3.",
            answer: 8,
            tolerance: 0,
            unit: "",
            hint: "3N/4 = 7,5 → non entier → Q3 = valeur de rang immédiatement supérieur à 7,5 = rang 8.",
            solution: "3N/4 = 7,5 → rang 8 → Q3 = 8"
          },
          {
            question: "Série : 2, 4, 6, 8, 10 (N = 5).\nCalcule la variance V (arrondie au centième).",
            answer: 8,
            tolerance: 0.05,
            unit: "",
            hint: "Calcule d'abord x̄ = 6, puis V = Σ(xᵢ − x̄)² / N.",
            solution: "x̄ = 30/5 = 6\nV = [(2−6)²+(4−6)²+(6−6)²+(8−6)²+(10−6)²]/5\n= [16+4+0+4+16]/5 = 40/5 = 8"
          },
          {
            question: "Même série : 2, 4, 6, 8, 10.\nV = 8. Calcule l'écart-type σ (arrondi au centième).",
            answer: 2.83,
            tolerance: 0.02,
            unit: "",
            hint: "σ = √V = √8",
            solution: "σ = √8 = 2√2 ≈ 2,83"
          },
          {
            question: "Notes : 5, 7, 7, 8, 9, 10, 10, 10 (N = 8).\nQuel est le mode ?",
            answer: 10,
            tolerance: 0,
            unit: "",
            hint: "Le mode est la valeur qui apparaît le plus souvent.",
            solution: "10 apparaît 3 fois → mode = 10"
          },
          {
            question: "Série ordonnée : 3, 5, 8, 12, 15, 20 (N = 6).\nCalcule l'étendue.",
            answer: 17,
            tolerance: 0,
            unit: "",
            hint: "Étendue = Max − Min",
            solution: "20 − 3 = 17"
          },
          {
            question: "Une série a x̄ = 14 et σ = 2.\nOn ajoute 3 à chaque valeur. Quelle est la nouvelle moyenne ?",
            answer: 17,
            tolerance: 0,
            unit: "",
            hint: "Linéarité : x̄' = a·x̄ + b avec a = 1, b = 3.",
            solution: "x̄' = 1 × 14 + 3 = 17"
          },
          {
            question: "Série : 6, 7, 8, 9, 10.\nCalcule la fréquence de la valeur 8 (en %, arrondi à l'entier).",
            answer: 20,
            tolerance: 0,
            unit: "%",
            hint: "f = nᵢ / N × 100. La valeur 8 apparaît 1 fois sur 5.",
            solution: "1/5 × 100 = 20 %"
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
            question: "Dans un diagramme en boîte, la « boîte » (le rectangle central) représente…",
            options: ["Les 25 % des valeurs extrêmes basses", "Les 50 % des valeurs centrales [Q1 ; Q3]", "Toutes les valeurs de la série"],
            answer: 1,
            explanation: "La boîte s'étend de Q1 à Q3 et contient les 50 % centraux. La médiane est tracée à l'intérieur de la boîte."
          },
          {
            question: "Deux séries ont le même écart-type mais des moyennes différentes. Que peut-on dire ?",
            options: ["Elles sont identiques", "Elles ont la même dispersion absolue", "La série avec la plus grande moyenne est plus homogène"],
            answer: 1,
            explanation: "L'écart-type mesure la dispersion absolue. Même σ = même variabilité autour de la moyenne, quelle que soit la valeur de celle-ci."
          },
          {
            question: "Série : 2, 5, 7, 9, 12. On souhaite comparer médiane et moyenne. Laquelle utiliser si la série contient une valeur aberrante ?",
            options: ["La moyenne, car elle utilise toutes les valeurs", "La médiane, car elle est insensible aux valeurs extrêmes", "L'étendue, car elle mesure la dispersion"],
            answer: 1,
            explanation: "La médiane est robuste aux valeurs extrêmes (valeurs aberrantes). La moyenne, elle, est influencée par toutes les valeurs, y compris les extrêmes."
          },
          {
            question: "Une série a x̄ = 15 et σ = 4. On multiplie toutes les valeurs par 3.\nQue deviennent x̄ et σ ?",
            options: ["x̄ = 18, σ = 7  (on ajoute 3)", "x̄ = 45, σ = 12  (on multiplie par 3)", "x̄ = 45, σ = 4  (σ ne change pas)"],
            answer: 1,
            explanation: "La linéarité donne x̄' = 3 × 15 = 45 et σ' = |3| × 4 = 12. Multiplier par une constante change aussi la dispersion."
          },
          {
            question: "Série A : Q1 = 8, Q3 = 14 → écart IQ = 6.\nSérie B : Q1 = 5, Q3 = 17 → écart IQ = 12.\nLaquelle a les 50 % centraux les plus dispersés ?",
            options: ["Série A (écart IQ = 6)", "Série B (écart IQ = 12)", "Impossible à déterminer sans la moyenne"],
            answer: 1,
            explanation: "L'écart interquartile Q3 − Q1 mesure la dispersion des 50 % centraux. Plus il est grand, plus ils sont étalés. Ici Série B est plus dispersée."
          },
          {
            question: "Pour une série de 20 valeurs ordonnées, Q1 se lit à la position…",
            options: ["Rang 5 exactement", "Entre les rangs 5 et 6 (moyenne)", "Rang 4"],
            answer: 0,
            explanation: "N/4 = 20/4 = 5 (entier). Q1 = valeur de rang 5 dans la série ordonnée. Si N/4 n'est pas entier, on prend le rang entier supérieur."
          },
          {
            question: "Une série a une étendue = 0. Que peut-on conclure ?",
            options: ["Toutes les valeurs sont nulles", "La moyenne est nulle", "Toutes les valeurs sont identiques"],
            answer: 2,
            explanation: "Étendue = Max − Min = 0 ⟹ Max = Min → toutes les valeurs sont égales. L'écart-type est aussi 0 dans ce cas."
          },
          {
            question: "Les notes d'une classe : 5, 10, 10, 11, 12, 15, 15, 20.\nQuel est l'indicateur le plus adapté pour résumer la tendance si on sait que les notes 5 et 20 sont des valeurs extrêmes ?",
            options: ["La moyenne (trop influencée par 5 et 20)", "La médiane (robuste aux extrêmes)", "Le mode (valeur la plus fréquente)"],
            answer: 1,
            explanation: "La médiane est robuste : elle n'est pas influencée par les valeurs extrêmes 5 et 20. La moyenne serait tirée vers ces extrêmes."
          },
          {
            question: "Série : 3, 6, 9, 12, 15 (N = 5, x̄ = 9).\nVariance V = Σ(xᵢ − x̄)² / N. Quelle est la valeur de V ?",
            options: ["6", "18", "10"],
            answer: 1,
            explanation: "V = [(3−9)²+(6−9)²+(9−9)²+(12−9)²+(15−9)²]/5 = [36+9+0+9+36]/5 = 90/5 = 18."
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
            question: "Série : 2, 4, 6, 8, 10. On ajoute 5 à chaque valeur.\nQuelle affirmation est vraie concernant la nouvelle moyenne et le nouvel écart-type ?",
            options: [
              "La moyenne augmente de 5, l'écart-type reste inchangé",
              "La moyenne et l'écart-type augmentent tous les deux de 5",
              "Seul l'écart-type change"
            ],
            answer: 0,
            explanation: "Ajouter une constante b déplace la moyenne (x̄' = x̄ + 5) mais ne modifie pas la dispersion. L'écart-type σ reste identique car les écarts à la moyenne sont inchangés."
          },
          {
            question: "Classe A : x̄ = 12, σ = 1,5. Classe B : x̄ = 14, σ = 3.\nUn élève de A a 14 et un élève de B a 14. Qui se démarque le plus de sa classe ?",
            options: [
              "L'élève de A, car 14 est 2 écarts-types au-dessus de la moyenne de A",
              "L'élève de B, car 14 = la moyenne de B (pas de démarquage)",
              "Ils se démarquent autant tous les deux"
            ],
            answer: 0,
            explanation: "En classe A : (14 − 12)/1,5 ≈ 1,33 écarts-types au-dessus. En classe B : (14 − 14)/3 = 0. L'élève de A se démarque davantage de sa moyenne."
          },
          {
            question: "Série : 1, 3, 5, 7, 9, 11 (N = 6).\nCalcule mentalement médiane, Q1 et Q3. L'intervalle interquartile [Q1 ; Q3] est…",
            options: [
              "[3 ; 7] → contient 50 % des valeurs",
              "[3 ; 9] → contient 50 % des valeurs",
              "[1 ; 11] → contient 100 % des valeurs"
            ],
            answer: 1,
            explanation: "Médiane = (5+7)/2 = 6. Q1 : N/4 = 1,5 → rang 2 → Q1 = 3. Q3 : 3N/4 = 4,5 → rang 5 → Q3 = 9. [Q1 ; Q3] = [3 ; 9]."
          },
          {
            question: "On recueille les tailles (en cm) de 100 élèves. Le caractère 'taille' est…",
            options: [
              "Qualitatif, car on peut le décrire",
              "Quantitatif continu, car il prend ses valeurs dans un intervalle réel",
              "Quantitatif discret, car on peut le mesurer"
            ],
            answer: 1,
            explanation: "La taille est un nombre réel (peut valoir 168,4 cm par exemple) → caractère quantitatif continu. On regroupe souvent les données en classes ([160 ; 170[ etc.)."
          },
          {
            question: "x̄ = 10 et σ = 2. On transforme chaque valeur xᵢ en yᵢ = 2xᵢ − 3.\nQuelle est la nouvelle moyenne et le nouvel écart-type ?",
            options: [
              "x̄' = 17, σ' = 2  (σ inchangé)",
              "x̄' = 17, σ' = 4  (σ multiplié par 2)",
              "x̄' = 7, σ' = 4  (x̄ décalée de −3)"
            ],
            answer: 1,
            explanation: "Linéarité : x̄' = 2 × 10 − 3 = 17. Pour l'écart-type : σ' = |2| × σ = 2 × 2 = 4. La constante −3 n'affecte pas la dispersion."
          },
          {
            question: "Série A : 8, 9, 10, 11, 12 (N=5). Série B : 2, 6, 10, 14, 18 (N=5).\nCes deux séries ont la même moyenne (10). Que peut-on dire de leur dispersion ?",
            options: [
              "Elles sont aussi dispersées l'une que l'autre",
              "La série B est plus dispersée (étendue 16 vs 4, σ plus grand)",
              "La série A est plus dispersée car elle est régulière"
            ],
            answer: 1,
            explanation: "Série A : étendue = 4, σ = √2 ≈ 1,41. Série B : étendue = 16, σ = √32 ≈ 5,66. Même moyenne mais Série B est bien plus dispersée."
          },
          {
            question: "Un tableau donne les effectifs : note 8 (n=3), note 10 (n=7), note 12 (n=5), note 14 (n=5) — total N=20.\nQuelle est la moyenne pondérée ?",
            options: [
              "x̄ = 11 (moyenne simple des 4 notes)",
              "x̄ = 11 (calcul pondéré : (24+70+60+70)/20 = 224/20)",
              "x̄ = 10,8"
            ],
            answer: 1,
            explanation: "x̄ = (3×8 + 7×10 + 5×12 + 5×14)/20 = (24 + 70 + 60 + 70)/20 = 224/20 = 11,2. La moyenne simple (11) ignore les effectifs différents."
          },
        ]
      }
    ],

    // ── TEST DE POSITIONNEMENT (2 questions par niveau Bloom) ──
    positioningTest: [
      { level: 1, question: "Formule de la fréquence fᵢ ?",
        options: ["fᵢ = nᵢ × N", "fᵢ = nᵢ / N", "fᵢ = N / nᵢ"], answer: 1 },
      { level: 1, question: "Formule de la variance V ?",
        options: ["V = Σnᵢ(xᵢ − x̄) / N", "V = Σnᵢ(xᵢ − x̄)² / N", "V = √(Σnᵢxᵢ / N)"], answer: 1 },
      { level: 2, question: "L'écart-type σ mesure…",
        options: ["La valeur centrale", "La dispersion autour de la moyenne", "La valeur la plus fréquente"], answer: 1 },
      { level: 2, question: "L'intervalle interquartile [Q1 ; Q3] contient…",
        options: ["25 % des données", "50 % des données", "75 % des données"], answer: 1 },
      { level: 3, question: "Série : 4, 6, 8, 10, 12 (N=5). Quelle est la moyenne ?",
        options: ["8", "10", "7"], answer: 0 },
      { level: 3, question: "Série ordonnée : 3, 5, 7, 9 (N=4). Quelle est la médiane ?",
        options: ["7", "6", "5"], answer: 1 },
      { level: 4, question: "Série A σ=1, Série B σ=4 (même moyenne). Laquelle est plus homogène ?",
        options: ["Série A", "Série B", "Impossible à dire"], answer: 0 },
      { level: 4, question: "On ajoute 5 à chaque valeur d'une série. L'écart-type…",
        options: ["Augmente de 5", "Ne change pas", "Diminue de 5"], answer: 1 },
      { level: 5, question: "x̄ = 8, σ = 2. On multiplie par 3. Que devient σ ?",
        options: ["2", "5", "6"], answer: 2 },
      { level: 5, question: "Série : 1, 3, 5, 7, 9 (N=5, x̄=5). Quelle est la variance V ?",
        options: ["4", "8", "2"], answer: 1 },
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
