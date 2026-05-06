// ============================================================
// COURS.JS — Contenu théorique des deux chapitres
// Types de blocs : 'titre', 'def', 'formule', 'exemple',
//                  'attention', 'propriete', 'methode', 'texte'
// ============================================================

const COURS = {

  // ──────────────────────────────────────────────────────────
  // CHAPITRE 9 : Statistiques, Pourcentages, Probabilités
  // ──────────────────────────────────────────────────────────
  stats: [

    // ── I. STATISTIQUES ──────────────────────────────────────
    { type: 'titre', niveau: 1, texte: 'I. Statistiques' },

    { type: 'def', titre: 'Série statistique',
      texte: 'Une série statistique étudie un ou plusieurs <strong>caractères</strong> (variables) sur une <strong>population</strong>. À chaque individu <em>i</em> est associée une valeur <em>x<sub>i</sub></em> avec un effectif <em>n<sub>i</sub></em>. L\'<strong>effectif total</strong> est N = Σn<sub>i</sub>.' },

    { type: 'def', titre: 'Types de variables',
      texte: '<ul><li><strong>Qualitative</strong> : catégories sans ordre (ex : couleur) → diagramme circulaire</li><li><strong>Quantitative discrète</strong> : valeurs isolées (ex : nombre d\'enfants) → diagramme en bâtons</li><li><strong>Quantitative continue</strong> : valeurs regroupées en classes (ex : tailles) → histogramme</li></ul>' },

    { type: 'titre', niveau: 2, texte: '1. Paramètres de position' },

    { type: 'formule', titre: 'Moyenne',
      texte: 'Moyenne simple : <span class="math">x̄ = (x₁ + x₂ + … + xₙ) / N</span><br>Moyenne pondérée : <span class="math">x̄ = (n₁x₁ + n₂x₂ + … + nₖxₖ) / N</span><br>Séries combinées : <span class="math">x̄_T = (n₁x̄₁ + n₂x̄₂) / (n₁ + n₂)</span>' },

    { type: 'def', titre: 'Médiane',
      texte: 'La <strong>médiane M<sub>e</sub></strong> est la valeur qui partage la série ordonnée en deux groupes de même effectif.<br>• Si N est impair : valeur de rang (N+1)/2<br>• Si N est pair : moyenne des valeurs de rang N/2 et N/2 + 1' },

    { type: 'exemple', titre: 'Trouver la médiane',
      texte: 'Série : 3, 5, 7, 9, 11, 13 (N = 6, pair)<br>→ M<sub>e</sub> = (valeur rang 3 + valeur rang 4) / 2 = (7 + 9) / 2 = <strong>8</strong>' },

    { type: 'def', titre: 'Quartiles',
      texte: '<strong>Q₁</strong> (premier quartile) : la plus petite valeur telle qu\'au moins <strong>25 %</strong> des données sont ≤ Q₁.<br><strong>Q₃</strong> (troisième quartile) : la plus petite valeur telle qu\'au moins <strong>75 %</strong> des données sont ≤ Q₃.<br>L\'<strong>intervalle interquartile</strong> [Q₁ ; Q₃] contient les 50 % des données centrales.<br>L\'<strong>écart interquartile</strong> e = Q₃ − Q₁.' },

    { type: 'def', titre: 'Diagramme en boîte (box plot)',
      texte: 'Il représente graphiquement : x<sub>min</sub>, Q₁, M<sub>e</sub>, Q₃, x<sub>max</sub>.<br>La boîte s\'étend de Q₁ à Q₃. La médiane est tracée à l\'intérieur. Les "moustaches" s\'étendent jusqu\'aux valeurs extrêmes.' },

    { type: 'titre', niveau: 2, texte: '2. Paramètres de dispersion' },

    { type: 'formule', titre: 'Variance et écart-type',
      texte: '<strong>Variance</strong> : <span class="math">V = Σnᵢ(xᵢ − x̄)² / N</span><br><strong>Écart-type</strong> : <span class="math">σ = √V</span><br><br>Plus σ est petit → données regroupées → série <strong>homogène</strong>.<br>Plus σ est grand → données dispersées → série <strong>hétérogène</strong>.' },

    { type: 'exemple', titre: 'Comparaison par l\'écart-type',
      texte: 'Classe A : x̄ = 12, σ = 1,5 (homogène)<br>Classe B : x̄ = 12, σ = 4,2 (hétérogène)<br>→ Même moyenne, mais la classe A est plus régulière.' },

    // ── II. POURCENTAGES ─────────────────────────────────────
    { type: 'titre', niveau: 1, texte: 'II. Pourcentages' },

    { type: 'titre', niveau: 2, texte: '1. Pourcentages simples' },

    { type: 'formule', titre: 'Calculs de base',
      texte: '<span class="math">a % = a / 100</span><br><br>• Trouver le <strong>pourcentage</strong> : <span class="math">t % = (Partie / Total) × 100</span><br>• Trouver la <strong>partie</strong> : <span class="math">Partie = (t / 100) × Total</span><br>• Trouver le <strong>total</strong> : <span class="math">Total = (Partie × 100) / t</span>' },

    { type: 'titre', niveau: 2, texte: '2. Coefficient multiplicateur (CM)' },

    { type: 'def', titre: 'Définition du CM',
      texte: 'On appelle <strong>coefficient multiplicateur</strong> le rapport : <span class="math">CM = V<sub>f</sub> / V<sub>i</sub></span><br>Ainsi <span class="math">V<sub>f</sub> = CM × V<sub>i</sub></span> et <span class="math">V<sub>i</sub> = V<sub>f</sub> / CM</span>' },

    { type: 'formule', titre: 'CM selon le type d\'évolution',
      texte: '• <strong>Augmentation de a %</strong> : <span class="math">CM = 1 + a/100</span><br>&nbsp;&nbsp;Ex : +20 % → CM = 1,20<br><br>• <strong>Réduction de r %</strong> : <span class="math">CM = 1 − r/100</span><br>&nbsp;&nbsp;Ex : −15 % → CM = 0,85<br><br>• <strong>Retrouver le % depuis le CM</strong> :<br>&nbsp;&nbsp;CM > 1 → augmentation de (CM − 1) × 100 %<br>&nbsp;&nbsp;CM < 1 → réduction de (1 − CM) × 100 %' },

    { type: 'formule', titre: 'Évolutions successives',
      texte: '<span class="math">CM<sub>total</sub> = CM₁ × CM₂ × … × CM<sub>n</sub></span><br><br>⚠️ On <strong>multiplie</strong> les CM, on <strong>n\'additionne jamais</strong> les pourcentages !' },

    { type: 'attention', titre: 'Piège classique',
      texte: '+10 % puis −10 % ≠ 0 % de variation !<br>CM = 1,10 × 0,90 = 0,99 → c\'est une <strong>baisse de 1 %</strong>.<br><br>De même : −25 % puis +25 % → CM = 0,75 × 1,25 = 0,9375 → <strong>baisse de 6,25 %</strong>.' },

    { type: 'exemple', titre: 'Application TVA',
      texte: 'Prix HT = 80 €, TVA = 20 %<br>CM = 1 + 20/100 = 1,20<br>Prix TTC = 80 × 1,20 = <strong>96 €</strong><br><br>Inversement : TTC = 120 €, retrouver HT<br>HT = 120 / 1,20 = <strong>100 €</strong>' },

    // ── III. PROBABILITÉS ────────────────────────────────────
    { type: 'titre', niveau: 1, texte: 'III. Probabilités' },

    { type: 'titre', niveau: 2, texte: '1. Vocabulaire' },

    { type: 'def', titre: 'Expérience aléatoire',
      texte: 'Expérience <strong>reproductible</strong> dont on ne peut pas prédire le résultat à l\'avance.<br>Exemples : lancer un dé, tirer une carte, tirer une boule dans une urne.' },

    { type: 'def', titre: 'Univers et événements',
      texte: '<strong>Univers Ω</strong> : ensemble de tous les résultats possibles de l\'expérience.<br><strong>Événement</strong> : toute partie de Ω (sous-ensemble).<br><strong>Card(A)</strong> : nombre d\'éléments de A (cardinal).<br><br>• Événement <strong>certain</strong> : Ω (se réalise toujours)<br>• Événement <strong>impossible</strong> : ∅ (ne se réalise jamais)' },

    { type: 'titre', niveau: 2, texte: '2. Probabilité' },

    { type: 'formule', titre: 'Loi de probabilité et équiprobabilité',
      texte: '<strong>Loi de probabilité</strong> : on associe à chaque issue e<sub>i</sub> une probabilité p(e<sub>i</sub>) ≥ 0 avec Σp(e<sub>i</sub>) = 1.<br><br><strong>Équiprobabilité</strong> : toutes les issues ont la même probabilité.<br><span class="math">p(A) = Card(A) / Card(Ω)</span>' },

    { type: 'titre', niveau: 2, texte: '3. Opérations sur les événements' },

    { type: 'formule', titre: 'Événements complémentaires, union, intersection',
      texte: '<table class="cours-table"><tr><th>Notation</th><th>Signification</th><th>Propriété</th></tr><tr><td>Ā (complément)</td><td>A ne se réalise pas</td><td>p(Ā) = 1 − p(A)</td></tr><tr><td>A ∩ B</td><td>A ET B se réalisent</td><td>—</td></tr><tr><td>A ∪ B</td><td>A OU B se réalise</td><td>p(A∪B) = p(A)+p(B)−p(A∩B)</td></tr></table>' },

    { type: 'def', titre: 'Événements incompatibles',
      texte: 'A et B sont <strong>incompatibles</strong> si A ∩ B = ∅ (ils ne peuvent pas se réaliser simultanément).<br>Dans ce cas : <span class="math">p(A ∪ B) = p(A) + p(B)</span>' },

    { type: 'exemple', titre: 'Calcul de probabilité',
      texte: 'On lance un dé équilibré. Ω = {1, 2, 3, 4, 5, 6}.<br>A = "obtenir un nombre pair" = {2, 4, 6}<br>B = "obtenir un multiple de 3" = {3, 6}<br><br>p(A) = 3/6 = 1/2<br>p(B) = 2/6 = 1/3<br>A ∩ B = {6} → p(A∩B) = 1/6<br>p(A∪B) = 1/2 + 1/3 − 1/6 = 3/6 + 2/6 − 1/6 = <strong>4/6 = 2/3</strong>' },

    // ── IV. INTERVALLE DE FLUCTUATION ────────────────────────
    { type: 'titre', niveau: 1, texte: 'IV. Intervalle de fluctuation' },

    { type: 'def', titre: 'Loi des grands nombres',
      texte: 'Lorsque le nombre de répétitions d\'une expérience tend vers l\'infini, la <strong>fréquence observée</strong> tend vers la <strong>probabilité théorique</strong>.<br>Plus n est grand, plus la fréquence est proche de p.' },

    { type: 'formule', titre: 'Intervalle de fluctuation à 95 %',
      texte: 'Si n ≥ 25 et p ∈ [0,2 ; 0,8], alors avec une probabilité d\'au moins 95 %, la fréquence f observée vérifie :<br><br><span class="math">f ∈ [p − 1/√n ; p + 1/√n]</span><br><br>Autrement dit : si f est en dehors de cet intervalle, le résultat est <strong>statistiquement anormal</strong>.' },

    { type: 'attention', titre: 'Conditions d\'application',
      texte: 'L\'intervalle de fluctuation ne s\'applique que si :<br>• n ≥ 25 (effectif suffisant)<br>• p ∈ [0,2 ; 0,8] (probabilité ni trop proche de 0 ni de 1)' },

    { type: 'exemple', titre: 'Utilisation de l\'intervalle',
      texte: 'On répète 100 fois un lancer de pièce équilibrée (p = 0,5).<br>Intervalle de fluctuation : [0,5 − 1/√100 ; 0,5 + 1/√100] = [0,4 ; 0,6]<br><br>On observe 38 "Face" → fréquence = 0,38.<br>0,38 ∉ [0,4 ; 0,6] → <strong>résultat anormal</strong>, la pièce est peut-être truquée.' },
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
