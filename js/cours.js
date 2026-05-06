// ============================================================
// COURS.JS — Contenu théorique des deux chapitres
// Types de blocs : 'titre', 'def', 'formule', 'exemple',
//                  'attention', 'propriete', 'methode', 'texte'
// ============================================================

const COURS = {

  // ──────────────────────────────────────────────────────────
  // CHAPITRE 9 : Statistiques
  // ──────────────────────────────────────────────────────────
  stats: [

    // ── I. VOCABULAIRE ────────────────────────────────────────
    { type: 'titre', niveau: 1, texte: 'I. Vocabulaire' },

    { type: 'titre', niveau: 2, texte: 'A. Premières définitions' },

    { type: 'def', titre: 'Vocabulaire de base',
      texte: '<ul><li><strong>Population</strong> : l\'ensemble sur lequel on travaille en statistique.</li><li><strong>Échantillon</strong> : partie de la population étudiée lorsque celle-ci est trop vaste.</li><li><strong>Individu</strong> : un élément de la population.</li><li><strong>Caractère (ou variable)</strong> : la particularité commune que l\'on étudie.</li><li><strong>Modalités</strong> : les valeurs prises par le caractère.</li></ul>' },

    { type: 'titre', niveau: 2, texte: 'B. Qualitatif vs Quantitatif' },

    { type: 'def', titre: 'Caractère qualitatif',
      texte: 'Si la particularité étudiée <strong>ne s\'exprime pas par un nombre</strong>, il s\'agit d\'un caractère <strong>qualitatif</strong>.<br><br>Exemple : dans une fratrie, être un frère ou une sœur est un caractère qualitatif.' },

    { type: 'def', titre: 'Caractère quantitatif',
      texte: 'Si la particularité <strong>s\'exprime par un nombre</strong> (que l\'on peut ordonner), il s\'agit d\'un caractère <strong>quantitatif</strong>. La modalité se note x<sub>i</sub>.<br><br>➔ Si les valeurs sont <strong>isolées</strong> → caractère <strong>discret</strong>. (ex : nombre de frères ou sœurs)<br>➔ Si les valeurs couvrent <strong>tout un intervalle réel</strong> → caractère <strong>continu</strong>. (ex : moyenne trimestrielle)' },

    { type: 'def', titre: 'Classes (pour un caractère continu)',
      texte: 'Les valeurs d\'un caractère continu sont regroupées en <strong>classes</strong>.<br><br>Remarques :<br>• L\'amplitude des classes n\'est pas toujours la même.<br>• On fait en général l\'hypothèse d\'une <strong>répartition uniforme</strong> à l\'intérieur de chaque classe.' },

    { type: 'exemple', titre: 'Exemples de types de caractères',
      texte: '<ul><li>Couleur des yeux → <strong>qualitatif</strong></li><li>Nombre de frères et sœurs → <strong>quantitatif discret</strong></li><li>Moyenne trimestrielle → <strong>quantitatif continu</strong></li><li>Taille en cm → <strong>quantitatif continu</strong></li></ul>' },

    { type: 'titre', niveau: 2, texte: 'C. Effectifs et fréquence' },

    { type: 'def', titre: 'Effectif et fréquence',
      texte: '• L\'<strong>effectif</strong> n<sub>i</sub> d\'une modalité : nombre d\'individus ayant cette modalité.<br>• L\'<strong>effectif total</strong> N : nombre total d\'individus. <span class="math">N = Σn<sub>i</sub></span><br>• La <strong>fréquence</strong> f<sub>i</sub> : rapport de l\'effectif au total. <span class="math">f<sub>i</sub> = n<sub>i</sub> / N</span><br><br>Remarques : f<sub>i</sub> ∈ [0 ; 1] (souvent exprimé en %) et Σf<sub>i</sub> = 1.' },

    { type: 'def', titre: 'Série statistique et effectifs cumulés',
      texte: 'Une <strong>série statistique</strong> est l\'ensemble des résultats d\'une étude : valeurs du caractère et effectifs correspondants. On la représente souvent sous forme d\'un tableau.<br><br>Pour une variable quantitative, on peut calculer les <strong>effectifs cumulés croissants</strong> (somme des effectifs jusqu\'à cette valeur) et les <strong>fréquences cumulées croissantes</strong>.' },

    // ── II. REPRÉSENTATION GRAPHIQUE ─────────────────────────
    { type: 'titre', niveau: 1, texte: 'II. Représentation graphique' },

    { type: 'def', titre: 'Types de représentations',
      texte: '<ul><li><strong>Diagramme en bâtons</strong> : pour les séries quantitatives discrètes</li><li><strong>Histogramme</strong> : pour les séries continues (classes)</li><li><strong>Diagramme circulaire</strong> : plutôt pour les séries qualitatives</li></ul>' },

    { type: 'exemple', titre: 'Tableau de distribution (notes sur 10)',
      texte: 'Voici les notes d\'une classe de 28 élèves :<br><table class="cours-table"><tr><th>Valeur x<sub>i</sub></th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>Total</th></tr><tr><th>Effectif n<sub>i</sub></th><td>3</td><td>4</td><td>6</td><td>6</td><td>6</td><td>2</td><td>1</td><td>28</td></tr><tr><th>Fréquence f<sub>i</sub></th><td>3/28</td><td>4/28</td><td>6/28</td><td>6/28</td><td>6/28</td><td>2/28</td><td>1/28</td><td>1</td></tr><tr><th>Eff. cum. croiss.</th><td>3</td><td>7</td><td>13</td><td>19</td><td>25</td><td>27</td><td>28</td><td>—</td></tr></table>' },

    // ── III. PARAMÈTRES DE TENDANCE CENTRALE ──────────────────
    { type: 'titre', niveau: 1, texte: 'III. Les paramètres de tendance centrale' },

    { type: 'def', titre: 'Mode',
      texte: 'Le <strong>mode</strong> d\'une série statistique est une valeur du caractère dont l\'effectif associé est le plus grand.<br><br>Une série peut avoir <strong>plusieurs modes</strong> si plusieurs valeurs partagent le même effectif maximal.' },

    { type: 'formule', titre: 'Moyenne',
      texte: 'La <strong>moyenne</strong> x̄ de la série est :<br><br><span class="math">x̄ = (Σ n<sub>i</sub> · x<sub>i</sub>) / N</span><br><br>3 méthodes équivalentes :<br>• Somme directe des valeurs / N<br>• Moyenne pondérée par les effectifs : <span class="math">x̄ = (n₁x₁ + n₂x₂ + … + nₖxₖ) / N</span><br>• Moyenne pondérée par les fréquences : <span class="math">x̄ = f₁x₁ + f₂x₂ + … + fₖxₖ</span>' },

    { type: 'exemple', titre: 'Calcul de la moyenne (exemple des notes)',
      texte: 'Avec l\'exemple précédent (N = 28) :<br><br>x̄ = (3×4 + 4×5 + 6×6 + 6×7 + 6×8 + 2×9 + 1×10) / 28<br>= (12 + 20 + 36 + 42 + 48 + 18 + 10) / 28<br>= <strong>186 / 28 ≈ 6,64</strong>' },

    { type: 'attention', titre: 'Moyenne élaguée',
      texte: 'Si une valeur apparaît de manière exceptionnelle (un 0 par exemple), on peut calculer la moyenne de la série privée de cette valeur. On dit qu\'il s\'agit d\'une <strong>moyenne élaguée</strong>.' },

    { type: 'propriete', titre: 'Linéarité de la moyenne',
      texte: 'Soient a et b deux réels.<br>Si la série (x<sub>i</sub>) a pour moyenne x̄, alors la série (ax<sub>i</sub> + b) a pour moyenne :<br><br><span class="math">x̄\' = a · x̄ + b</span><br><br>Exemple : si les notes moyennes sont x̄ = 6,64, et que l\'on ajoute 2 points à chacun :<br>x̄\' = 1 × 6,64 + 2 = <strong>8,64</strong>' },

    // ── IV. PARAMÈTRES DE DISPERSION ─────────────────────────
    { type: 'titre', niveau: 1, texte: 'IV. Les paramètres de dispersion' },

    { type: 'titre', niveau: 2, texte: 'A. Étendue et quartiles' },

    { type: 'def', titre: 'Étendue',
      texte: 'L\'<strong>étendue</strong> e d\'une série statistique est la différence entre la plus grande valeur (Max) et la plus petite (Min) :<br><br><span class="math">e = Max − Min</span>' },

    { type: 'def', titre: 'Médiane',
      texte: 'La <strong>médiane</strong> M<sub>e</sub> est une valeur qui partage la population en <strong>deux sous-ensembles de même effectif</strong>.<br><br>En pratique :<br>• Si N est <strong>impair</strong> → valeur de rang (N+1)/2<br>• Si N est <strong>pair</strong> → demi-somme des valeurs de rang N/2 et N/2 + 1' },

    { type: 'def', titre: 'Quartiles Q₁ et Q₃',
      texte: '<strong>Q₁</strong> (premier quartile) : la plus petite valeur telle qu\'au moins <strong>25 %</strong> des valeurs lui soient inférieures ou égales.<br><strong>Q₃</strong> (troisième quartile) : la plus petite valeur telle qu\'au moins <strong>75 %</strong> des valeurs lui soient inférieures ou égales.<br><br>En pratique :<br>• Si N/4 est entier → Q₁ est la valeur de rang N/4, Q₃ de rang 3N/4<br>• Sinon → valeur de rang <strong>immédiatement supérieur</strong>' },

    { type: 'def', titre: 'Intervalle interquartile et écart interquartile',
      texte: '• L\'<strong>intervalle interquartile</strong> [Q₁ ; Q₃] contient au moins <strong>50 % des valeurs</strong>.<br>• L\'<strong>écart interquartile</strong> = Q₃ − Q₁<br><br>Remarques :<br>• L\'écart interquartile mesure la dispersion autour de la médiane.<br>• Contrairement à l\'étendue, il <strong>élimine les valeurs extrêmes</strong>.<br>• On résume bien une série par le couple (médiane ; intervalle interquartile).' },

    { type: 'exemple', titre: 'Calcul de la médiane et des quartiles',
      texte: 'Reprenons les notes (N = 28) :<br><br><strong>Médiane</strong> : N = 28 (pair) → rangs 14 et 15.<br>Les effectifs cumulés : à 7 on est à 7, à 13 on est à 13, à 19 on est à 19.<br>Les rangs 14 et 15 correspondent à la valeur 7 → <strong>M<sub>e</sub> = 7</strong><br><br><strong>Q₁</strong> : rang N/4 = 7 (entier) → valeur de rang 7 = <strong>5</strong> (eff. cum. : 7 ≥ 7 ✓)<br><strong>Q₃</strong> : rang 3N/4 = 21 → valeur de rang 21 = <strong>8</strong> (eff. cum. : 25 ≥ 21 ✓)<br><br>Écart interquartile = 8 − 5 = <strong>3</strong>' },

    { type: 'titre', niveau: 2, texte: 'B. Écart-type' },

    { type: 'formule', titre: 'Variance et écart-type',
      texte: 'La <strong>variance</strong> V est la moyenne des carrés des écarts des valeurs x<sub>i</sub> à la moyenne :<br><br><span class="math">V = (Σ n<sub>i</sub>(x<sub>i</sub> − x̄)²) / N</span><br><br>L\'<strong>écart-type</strong> σ est la racine carrée de la variance :<br><br><span class="math">σ = √V</span>' },

    { type: 'propriete', titre: 'Interprétation de l\'écart-type',
      texte: '• L\'écart-type a la <strong>même unité</strong> que les valeurs de la série.<br>• Plus σ est <strong>petit</strong> → données concentrées autour de la moyenne → série <strong>homogène</strong>.<br>• Plus σ est <strong>grand</strong> → données dispersées → série <strong>hétérogène</strong>.<br>• Lorsque le diagramme est symétrique (forme de cloche), environ <strong>68 % des valeurs</strong> sont dans [x̄ − σ ; x̄ + σ].<br>• On résume bien une série par le couple (<strong>moyenne ; écart-type</strong>).' },

    { type: 'attention', titre: 'Étendue vs Écart-type',
      texte: '• L\'<strong>étendue</strong> tient compte uniquement des valeurs extrêmes → sensible aux valeurs aberrantes.<br>• L\'<strong>écart-type</strong> tient compte de <strong>toute la répartition</strong> → plus fin et plus fiable.<br><br>L\'écart interquartile est un bon compromis : il élimine les extrêmes mais ne tient compte que de 50 % de l\'effectif.' },

    { type: 'exemple', titre: 'Comparaison de deux classes par l\'écart-type',
      texte: 'Classe A : x̄ = 12, σ = 1,5 → classe <strong>homogène</strong><br>Classe B : x̄ = 12, σ = 4,2 → classe <strong>hétérogène</strong><br><br>Même moyenne, mais les élèves de A ont des niveaux beaucoup plus proches.' },
  ],


  // ──────────────────────────────────────────────────────────
  // CHAPITRE 10 : Trigonométrie dans le cercle
  // ──────────────────────────────────────────────────────────
  trigo: [

    // ── I. ANGLES DANS LE CERCLE ─────────────────────────────
    { type: 'titre', niveau: 1, texte: 'I. Angles dans le cercle' },

    { type: 'def', titre: 'Cercle trigonométrique',
      texte: 'Le <strong>cercle trigonométrique</strong> est le cercle de centre O et de <strong>rayon 1</strong>, dans un repère orthonormal direct (O, i⃗, j⃗).<br>Le point de départ est A(1 ; 0). Un angle θ correspond à l\'arc orienté AM.' },

    { type: 'titre', niveau: 2, texte: '1. Le radian' },

    { type: 'def', titre: 'Définition du radian',
      texte: '<strong>1 radian</strong> est l\'angle qui correspond à un arc de longueur 1 sur le cercle de rayon 1.<br>1 rad ≈ 57°' },

    { type: 'formule', titre: 'Conversions degrés ↔ radians',
      texte: '<span class="math">180° = π rad</span><br><br>Degrés → radians : <span class="math">x° = x × π / 180</span><br>Radians → degrés : <span class="math">y rad = y × 180 / π</span>' },

    { type: 'formule', titre: 'Table des angles remarquables',
      texte: '<table class="cours-table"><tr><th>Degrés</th><th>0°</th><th>30°</th><th>45°</th><th>60°</th><th>90°</th><th>180°</th></tr><tr><th>Radians</th><td>0</td><td>π/6</td><td>π/4</td><td>π/3</td><td>π/2</td><td>π</td></tr></table>' },

    { type: 'titre', niveau: 2, texte: '2. Mesure principale d\'un angle' },

    { type: 'def', titre: 'Mesure principale',
      texte: 'Tout angle θ peut s\'écrire sous la forme <span class="math">θ = α + 2kπ</span> où k ∈ ℤ.<br>La <strong>mesure principale</strong> est l\'unique mesure α appartenant à ]−π ; π].<br>Pour la trouver : ajouter ou soustraire des multiples de 2π jusqu\'à rentrer dans ]−π ; π].' },

    { type: 'exemple', titre: 'Trouver la mesure principale',
      texte: 'Mesure principale de 17π/4 :<br>17π/4 = 4π + π/4 = 2×(2π) + π/4<br>→ Mesure principale = <strong>π/4</strong> ✓ (car π/4 ∈ ]−π ; π])<br><br>Mesure principale de −31π/6 :<br>−31π/6 + 6π = −31π/6 + 36π/6 = 5π/6<br>→ Mesure principale = <strong>5π/6</strong> ✓' },

    // ── II. LIGNES TRIGONOMÉTRIQUES ───────────────────────────
    { type: 'titre', niveau: 1, texte: 'II. Lignes trigonométriques' },

    { type: 'def', titre: 'Cosinus, sinus et tangente',
      texte: 'Pour un angle θ et son point M sur le cercle trigonométrique :<br><br>• <span class="math">cos(θ)</span> = <strong>abscisse</strong> de M (projection sur l\'axe des x)<br>• <span class="math">sin(θ)</span> = <strong>ordonnée</strong> de M (projection sur l\'axe des y)<br>• <span class="math">tan(θ) = sin(θ) / cos(θ)</span> (si cos(θ) ≠ 0)<br><br>On a donc : <span class="math">−1 ≤ cos(θ) ≤ 1</span> et <span class="math">−1 ≤ sin(θ) ≤ 1</span>' },

    { type: 'formule', titre: 'Identité fondamentale',
      texte: 'Pour tout réel x : <span class="math">cos²(x) + sin²(x) = 1</span><br><br>Aussi : <span class="math">1 + tan²(x) = 1 / cos²(x)</span> (si cos(x) ≠ 0)' },

    { type: 'formule', titre: 'Tableau des valeurs remarquables (à connaître par cœur)',
      texte: '<table class="cours-table valeurs"><tr><th>Angle</th><th>0</th><th>π/6</th><th>π/4</th><th>π/3</th><th>π/2</th></tr><tr><th>sin</th><td>0</td><td>1/2</td><td>√2/2</td><td>√3/2</td><td>1</td></tr><tr><th>cos</th><td>1</td><td>√3/2</td><td>√2/2</td><td>1/2</td><td>0</td></tr><tr><th>tan</th><td>0</td><td>√3/3</td><td>1</td><td>√3</td><td>∄</td></tr></table>' },

    { type: 'attention', titre: 'Moyen mémo-technique pour sin',
      texte: 'sin(0) = √0/2, sin(π/6) = √1/2, sin(π/4) = √2/2, sin(π/3) = √3/2, sin(π/2) = √4/2<br>→ Les numérateurs sont √0, √1, √2, √3, √4 (dans l\'ordre croissant).<br>Pour cos, c\'est l\'ordre inverse : √4, √3, √2, √1, √0.' },

    { type: 'titre', niveau: 2, texte: 'Relations de symétrie' },

    { type: 'formule', titre: 'Angles opposés (symétrie axe des x)',
      texte: '<span class="math">sin(−θ) = −sin(θ)</span> &nbsp;&nbsp;&nbsp; (sinus = fonction <strong>impaire</strong>)<br><span class="math">cos(−θ) = cos(θ)</span> &nbsp;&nbsp;&nbsp;&nbsp; (cosinus = fonction <strong>paire</strong>)' },

    { type: 'formule', titre: 'Angles supplémentaires (symétrie axe des y)',
      texte: '<span class="math">sin(π − θ) = sin(θ)</span><br><span class="math">cos(π − θ) = −cos(θ)</span><br><br>Exemple : sin(5π/6) = sin(π − π/6) = sin(π/6) = <strong>1/2</strong>' },

    { type: 'formule', titre: 'Angles de différence π (symétrie centrale en O)',
      texte: '<span class="math">sin(π + θ) = −sin(θ)</span><br><span class="math">cos(π + θ) = −cos(θ)</span><br><br>Exemple : cos(4π/3) = cos(π + π/3) = −cos(π/3) = <strong>−1/2</strong>' },

    { type: 'formule', titre: 'Angles complémentaires (symétrie 1ère bissectrice)',
      texte: '<span class="math">sin(π/2 − θ) = cos(θ)</span><br><span class="math">cos(π/2 − θ) = sin(θ)</span>' },

    { type: 'formule', titre: 'Décalage de π/2',
      texte: '<span class="math">sin(π/2 + θ) = cos(θ)</span><br><span class="math">cos(π/2 + θ) = −sin(θ)</span>' },

    { type: 'methode', titre: 'Méthode pour calculer sin ou cos d\'un angle quelconque',
      texte: '<ol><li>Écrire l\'angle sous la forme ±θ, π±θ ou 2π±θ avec θ un angle remarquable.</li><li>Appliquer la relation de symétrie correspondante.</li><li>Lire la valeur dans le tableau des angles remarquables.</li></ol><br>Exemple : sin(7π/4)<br>7π/4 = 2π − π/4<br>→ sin(2π − π/4) = sin(−π/4) = −sin(π/4) = <strong>−√2/2</strong>' },

    // ── III. FONCTIONS SIN ET COS ─────────────────────────────
    { type: 'titre', niveau: 1, texte: 'III. Fonctions sinus et cosinus' },

    { type: 'def', titre: 'Propriétés générales',
      texte: 'Les fonctions <strong>sin</strong> et <strong>cos</strong> sont définies sur ℝ.<br><br>• <strong>Périodicité</strong> : sin(x + 2π) = sin(x) et cos(x + 2π) = cos(x)<br>&nbsp;&nbsp;→ Période <strong>2π</strong><br>• <strong>Parité</strong> : cos est <em>paire</em>, sin est <em>impaire</em><br>• <strong>Amplitude</strong> : les deux sont comprises entre −1 et 1<br>• Les courbes sont des <strong>sinusoïdes</strong>' },

    { type: 'propriete', titre: 'Signe sur les quadrants',
      texte: '<table class="cours-table"><tr><th>Quadrant</th><th>Angle dans</th><th>sin</th><th>cos</th></tr><tr><td>1er (I)</td><td>[0 ; π/2]</td><td>≥ 0</td><td>≥ 0</td></tr><tr><td>2e (II)</td><td>[π/2 ; π]</td><td>≥ 0</td><td>≤ 0</td></tr><tr><td>3e (III)</td><td>[π ; 3π/2]</td><td>≤ 0</td><td>≤ 0</td></tr><tr><td>4e (IV)</td><td>[3π/2 ; 2π]</td><td>≤ 0</td><td>≥ 0</td></tr></table>' },

    { type: 'attention', titre: 'Résoudre cos(x) = a ou sin(x) = a',
      texte: 'Si |a| > 1 → <strong>aucune solution</strong>.<br><br>Si |a| ≤ 1 :<br>• <strong>cos(x) = a</strong> dans [0 ; 2π] → deux solutions x₀ et 2π − x₀ (symétrie axe des x)<br>• <strong>sin(x) = a</strong> dans [0 ; 2π] → deux solutions x₀ et π − x₀ (symétrie axe des y)<br>(sauf quand sin ou cos vaut ±1 : solution unique)' },

    { type: 'exemple', titre: 'Résoudre cos(x) = 1/2 dans [0 ; 2π]',
      texte: 'cos(π/3) = 1/2 → première solution : <strong>x₁ = π/3</strong><br>Symétrie : 2π − π/3 = 5π/3 → deuxième solution : <strong>x₂ = 5π/3</strong><br><br>Vérification : cos(5π/3) = cos(2π − π/3) = cos(−π/3) = cos(π/3) = 1/2 ✓' },
  ],
};
