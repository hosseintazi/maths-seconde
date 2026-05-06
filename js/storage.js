// ============================================================
// STORAGE.JS — Gestion de la progression en localStorage
// ============================================================

const STORAGE_KEY = 'mathapp_v1';

function getDefaultState() {
  return {
    stats: {
      currentLevel: 1,      // niveau actif (1-5)
      completedLevels: [],  // niveaux validés (score ≥ 70 %)
      testDone: false,      // test de positionnement effectué
      scores: {},           // { 1: 85, 2: 70, … } meilleur score par niveau
      testSkippedTo: null,  // niveau de départ après test de positionnement
    },
    trigo: {
      currentLevel: 1,
      completedLevels: [],
      testDone: false,
      scores: {},
      testSkippedTo: null,
    },
    badges: [],             // ids de badges débloqués
  };
}

const Storage = {

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultState();
      const saved = JSON.parse(raw);
      // Fusionne avec les valeurs par défaut pour gérer les nouvelles clés
      const def = getDefaultState();
      return {
        stats:  { ...def.stats,  ...saved.stats  },
        trigo:  { ...def.trigo,  ...saved.trigo  },
        badges: saved.badges || [],
      };
    } catch {
      return getDefaultState();
    }
  },

  save(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  },

  reset() {
    localStorage.removeItem(STORAGE_KEY);
    return getDefaultState();
  },

  // ── Helpers ──────────────────────────────────────────────

  /** Marque un niveau comme complété si score ≥ 70 % et retourne true/false */
  completeLevel(state, chapterId, levelId, score) {
    const ch = state[chapterId];
    if (score > (ch.scores[levelId] || 0)) {
      ch.scores[levelId] = score;
    }
    if (score >= 70 && !ch.completedLevels.includes(levelId)) {
      ch.completedLevels.push(levelId);
    }
    // Avance vers le niveau suivant si non déjà plus avancé
    if (score >= 70 && ch.currentLevel === levelId && levelId < 5) {
      ch.currentLevel = levelId + 1;
    }
    return score >= 70;
  },

  /** Applique le résultat du test de positionnement */
  applyPositioningResult(state, chapterId, startLevel) {
    const ch = state[chapterId];
    ch.testDone = true;
    ch.testSkippedTo = startLevel;
    ch.currentLevel = startLevel;
    // Marque automatiquement les niveaux précédents comme complétés
    for (let l = 1; l < startLevel; l++) {
      if (!ch.completedLevels.includes(l)) ch.completedLevels.push(l);
      if (!ch.scores[l]) ch.scores[l] = 100;
    }
  },

  /** Débloque un badge si pas encore obtenu */
  unlockBadge(state, badgeId) {
    if (!state.badges.includes(badgeId)) {
      state.badges.push(badgeId);
      return true; // nouveau badge !
    }
    return false;
  },

  /** Retourne le niveau max débloqué pour un chapitre */
  getMaxUnlocked(state, chapterId) {
    return state[chapterId].currentLevel;
  },

  /** Calcule le % de progression global d'un chapitre (0-100) */
  getChapterProgress(state, chapterId) {
    const completed = state[chapterId].completedLevels.length;
    return Math.round((completed / 5) * 100);
  },
};
