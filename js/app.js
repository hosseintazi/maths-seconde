// ============================================================
// APP.JS — Contrôleur principal de l'application
// ============================================================

// ── État global ───────────────────────────────────────────
let STATE = Storage.load();
let currentChapterId = null;
let currentLevelId   = null;
let activityState    = {};   // état de l'activité en cours
let newBadgeQueue    = [];   // badges à annoncer en séquence

// ── Utilitaires DOM ───────────────────────────────────────
const $ = id => document.getElementById(id);
const show = id => $(id) && ($(id).style.display = '');
const hide = id => $(id) && ($(id).style.display = 'none');

function showView(viewId) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const v = $(viewId);
  if (v) {
    v.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// ── Initialisation ────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderDashboard();
  showView('view-dashboard');

  // Boutons navigation globaux
  document.querySelectorAll('[data-back]').forEach(btn => {
    btn.addEventListener('click', () => goBack(btn.dataset.back));
  });
  $('btn-badges').addEventListener('click', showBadgesPage);
  $('btn-reset').addEventListener('click', confirmReset);
});

function goBack(target) {
  if (target === 'dashboard') { renderDashboard(); showView('view-dashboard'); }
  else if (target === 'chapter') { renderChapter(currentChapterId); showView('view-chapter'); }
}

// ══════════════════════════════════════════════════════════
// DASHBOARD
// ══════════════════════════════════════════════════════════
function renderDashboard() {
  Object.values(CHAPTERS).forEach(ch => {
    const progress = Storage.getChapterProgress(STATE, ch.id);
    const current  = STATE[ch.id].currentLevel;

    // Carte chapitre
    const card = $(`card-${ch.id}`);
    if (!card) return;
    card.onclick = () => { currentChapterId = ch.id; renderChapter(ch.id); showView('view-chapter'); };

    // Barre de progression
    const bar = card.querySelector('.progress-fill');
    if (bar) { bar.style.width = progress + '%'; bar.style.background = ch.color; }
    const pct = card.querySelector('.progress-pct');
    if (pct) pct.textContent = progress + ' %';

    // Niveau actif
    const lvlBadge = card.querySelector('.current-level');
    if (lvlBadge) {
      lvlBadge.textContent = `Niveau ${current} — ${CHAPTERS[ch.id].levels[current - 1].bloom}`;
      lvlBadge.style.background = ch.colorLight;
      lvlBadge.style.color = ch.colorDark;
    }

    // Étoiles
    const stars = card.querySelector('.stars');
    if (stars) {
      stars.innerHTML = '';
      for (let i = 1; i <= 5; i++) {
        const s = document.createElement('span');
        s.className = 'star' + (STATE[ch.id].completedLevels.includes(i) ? ' earned' : '');
        s.textContent = '★';
        s.style.color = STATE[ch.id].completedLevels.includes(i) ? ch.color : '#cbd5e1';
        stars.appendChild(s);
      }
    }
  });

  // Compteur badges
  $('badge-count').textContent = STATE.badges.length + ' / ' + BADGES.length;
}

// ══════════════════════════════════════════════════════════
// PAGE CHAPITRE
// ══════════════════════════════════════════════════════════
function renderChapter(chapterId) {
  const ch    = CHAPTERS[chapterId];
  const chSt  = STATE[chapterId];

  $('chapter-title').textContent  = ch.title;
  $('chapter-subtitle').textContent = ch.subtitle;
  $('chapter-icon').textContent   = ch.icon;
  $('chapter-title').style.color  = ch.color;

  // Bouton test de positionnement
  const testBtn = $('btn-positioning-test');
  testBtn.style.display = chSt.testDone ? 'none' : '';
  testBtn.style.background = ch.color;
  testBtn.onclick = () => startPositioningTest(chapterId);

  // Bouton cours
  $('btn-cours').style.background = ch.colorLight;
  $('btn-cours').style.color      = ch.colorDark;
  $('btn-cours').onclick = () => openCours(chapterId);

  // Bouton mindmap
  $('btn-mindmap').style.background = ch.color;
  $('btn-mindmap').onclick = () => openMindmap(chapterId);

  // Rendu des niveaux
  const container = $('levels-container');
  container.innerHTML = '';

  ch.levels.forEach(level => {
    const completed = chSt.completedLevels.includes(level.id);
    const isActive  = level.id === chSt.currentLevel;
    const locked    = level.id > chSt.currentLevel && !completed;
    const score     = chSt.scores[level.id] || null;

    const card = document.createElement('div');
    card.className = 'level-card' + (locked ? ' locked' : '') + (isActive ? ' active-level' : '') + (completed ? ' completed' : '');

    card.innerHTML = `
      <div class="level-header">
        <div class="level-icon" style="background:${locked ? '#e2e8f0' : ch.colorLight}; color:${locked ? '#94a3b8' : ch.color}">
          ${locked ? '🔒' : level.icon}
        </div>
        <div class="level-info">
          <div class="level-name" style="color:${locked ? '#94a3b8' : '#1e293b'}">
            Niveau ${level.id} — ${level.bloom}
          </div>
          <div class="level-desc">${level.bloomDesc}</div>
        </div>
        <div class="level-status">
          ${completed ? `<span class="badge-score" style="background:${ch.colorLight};color:${ch.colorDark}">✓ ${score}%</span>` :
            isActive  ? `<span class="badge-active" style="background:${ch.color};color:white">En cours</span>` :
            locked    ? `<span class="badge-locked">Verrouillé</span>` : ''}
        </div>
      </div>
      <div class="level-type-tag">
        ${getTypeLabel(level.type)} · ${getItemCount(level)} éléments
      </div>
    `;

    if (!locked) {
      card.style.cursor = 'pointer';
      card.addEventListener('click', () => startActivity(chapterId, level.id));
      if (isActive && !completed) {
        card.style.borderColor = ch.color;
        card.style.borderWidth = '2px';
      }
    }

    container.appendChild(card);
  });
}

function getTypeLabel(type) {
  return { flashcards: '🃏 Flashcards', qcm: '🔘 QCM', exercise: '✏️ Exercices' }[type] || type;
}

function getItemCount(level) {
  return level.content ? level.content.length : 0;
}

// ══════════════════════════════════════════════════════════
// TEST DE POSITIONNEMENT
// ══════════════════════════════════════════════════════════
function startPositioningTest(chapterId) {
  currentChapterId = chapterId;
  const ch = CHAPTERS[chapterId];

  $('pos-title').textContent = `Test de positionnement — ${ch.title}`;
  $('pos-title').style.color = ch.color;
  $('pos-subtitle').textContent = '10 questions pour détecter ton niveau de départ.';

  activityState = {
    type: 'positioning',
    chapterId,
    questions: ch.positioningTest,
    answers: [],
    current: 0,
  };

  renderPositioningQuestion();
  showView('view-positioning');
}

function renderPositioningQuestion() {
  const { questions, current, chapterId } = activityState;
  const ch = CHAPTERS[chapterId];
  const q  = questions[current];

  $('pos-progress-text').textContent = `Question ${current + 1} / ${questions.length}`;
  const fill = $('pos-progress-fill');
  fill.style.width = ((current / questions.length) * 100) + '%';
  fill.style.background = ch.color;

  $('pos-question-text').textContent = q.question;
  $('pos-level-badge').textContent = `Bloom niveau ${q.level}`;
  $('pos-level-badge').style.background = ch.colorLight;
  $('pos-level-badge').style.color = ch.colorDark;

  const opts = $('pos-options');
  opts.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.style.setProperty('--ch-color', ch.color);
    btn.addEventListener('click', () => answerPositioning(i));
    opts.appendChild(btn);
  });

  $('pos-feedback').style.display = 'none';
}

function answerPositioning(choiceIdx) {
  const { questions, current, answers } = activityState;
  const correct = choiceIdx === questions[current].answer;
  answers.push({ correct, level: questions[current].level });

  // Feedback visuel rapide
  const btns = $('pos-options').querySelectorAll('.option-btn');
  btns.forEach((btn, i) => {
    btn.disabled = true;
    if (i === questions[current].answer) btn.classList.add('correct');
    else if (i === choiceIdx && !correct) btn.classList.add('wrong');
  });

  setTimeout(() => {
    activityState.current++;
    if (activityState.current >= questions.length) {
      finishPositioningTest();
    } else {
      renderPositioningQuestion();
    }
  }, 700);
}

function finishPositioningTest() {
  const { answers, chapterId } = activityState;
  const ch = CHAPTERS[chapterId];

  // Calcule par niveau : 2 bonnes / 2 → skip
  const byLevel = {};
  answers.forEach(a => {
    if (!byLevel[a.level]) byLevel[a.level] = { correct: 0, total: 0 };
    byLevel[a.level].total++;
    if (a.correct) byLevel[a.level].correct++;
  });

  let startLevel = 1;
  for (let l = 1; l <= 5; l++) {
    const r = byLevel[l];
    if (r && r.correct >= r.total) { // 100 % → skip
      startLevel = l + 1;
    } else {
      break;
    }
  }
  startLevel = Math.min(startLevel, 5);

  Storage.applyPositioningResult(STATE, chapterId, startLevel);
  Storage.save(STATE);

  // Affiche résultat
  $('pos-result-title').textContent = startLevel === 1
    ? 'Tu commences depuis le début !'
    : `Tu commences au niveau ${startLevel} — ${ch.levels[startLevel - 1].bloom} !`;
  $('pos-result-title').style.color = ch.color;

  const correct = answers.filter(a => a.correct).length;
  $('pos-result-detail').textContent =
    `${correct} / ${answers.length} bonnes réponses. ` +
    (startLevel > 1 ? `Les niveaux 1 à ${startLevel - 1} sont considérés acquis.` : 'Travaille les bases d\'abord.');

  $('btn-pos-start').style.background = ch.color;
  $('btn-pos-start').textContent = `Commencer au niveau ${startLevel}`;
  $('btn-pos-start').onclick = () => {
    renderChapter(chapterId);
    showView('view-chapter');
  };

  $('pos-questions-area').style.display = 'none';
  $('pos-result-area').style.display    = '';
}

// ══════════════════════════════════════════════════════════
// ACTIVITÉS
// ══════════════════════════════════════════════════════════
function startActivity(chapterId, levelId) {
  currentChapterId = chapterId;
  currentLevelId   = levelId;
  const ch    = CHAPTERS[chapterId];
  const level = ch.levels[levelId - 1];

  $('activity-chapter-name').textContent = ch.title;
  $('activity-chapter-name').style.color = ch.color;
  $('activity-level-name').textContent = `Niveau ${levelId} — ${level.bloom}`;

  if (level.type === 'flashcards') startFlashcards(ch, level);
  else if (level.type === 'qcm')   startQCM(ch, level);
  else if (level.type === 'exercise') startExercises(ch, level);

  showView('view-activity');
}

// ── FLASHCARDS ────────────────────────────────────────────
function startFlashcards(ch, level) {
  activityState = {
    type: 'flashcards',
    cards: [...level.content],
    current: 0,
    known: 0,
    unknown: 0,
    flipped: false,
    total: level.content.length,
  };

  $('activity-type-label').textContent = '🃏 Flashcards';
  $('area-flashcards').style.display   = '';
  $('area-qcm').style.display          = 'none';
  $('area-exercise').style.display     = 'none';

  renderFlashcard(ch);
}

function renderFlashcard(ch) {
  const { cards, current, known, unknown, total } = activityState;
  const card = cards[current];

  $('fc-progress-text').textContent = `${current + 1} / ${total}`;
  const fill = $('fc-progress-fill');
  fill.style.width = ((current / total) * 100) + '%';
  fill.style.background = ch.color;

  $('fc-known-count').textContent   = known;
  $('fc-unknown-count').textContent = unknown;

  // Reset flip
  const cardEl = $('flashcard');
  cardEl.classList.remove('flipped');
  activityState.flipped = false;

  $('fc-front-text').textContent = card.front;
  $('fc-back-text').textContent  = card.back;

  $('btn-fc-flip').style.background = ch.color;
  $('btn-fc-known').style.display   = 'none';
  $('btn-fc-unknown').style.display = 'none';
  $('btn-fc-flip').style.display    = '';

  $('btn-fc-flip').onclick = () => doFlipCard(ch);
  cardEl.onclick = () => { if (!activityState.flipped) doFlipCard(ch); };
}

function doFlipCard(ch) {
  $('flashcard').classList.add('flipped');
  activityState.flipped = true;
  $('btn-fc-flip').style.display    = 'none';
  $('btn-fc-known').style.display   = '';
  $('btn-fc-unknown').style.display = '';
  $('btn-fc-known').style.borderColor   = ch.color;
  $('btn-fc-known').style.color         = ch.color;
}

function rateFlashcard(known) {
  if (known) activityState.known++;
  else       activityState.unknown++;
  activityState.current++;

  const ch = CHAPTERS[currentChapterId];
  if (activityState.current >= activityState.total) {
    const score = Math.round((activityState.known / activityState.total) * 100);
    finishActivity(score);
  } else {
    renderFlashcard(ch);
  }
}

// Expose pour HTML inline (bouton onclick="flipCard()")
window.flipCard = () => doFlipCard(CHAPTERS[currentChapterId]);
window.rateFlashcard = rateFlashcard;

// ── QCM ───────────────────────────────────────────────────
function startQCM(ch, level) {
  activityState = {
    type: 'qcm',
    questions: level.content,
    current: 0,
    correct: 0,
    answered: false,
    total: level.content.length,
  };

  $('activity-type-label').textContent = '🔘 QCM';
  $('area-flashcards').style.display   = 'none';
  $('area-qcm').style.display          = '';
  $('area-exercise').style.display     = 'none';

  renderQCMQuestion(ch);
}

function renderQCMQuestion(ch) {
  const { questions, current, correct, total } = activityState;
  const q = questions[current];

  $('qcm-progress-text').textContent = `${current + 1} / ${total}`;
  const fill = $('qcm-progress-fill');
  fill.style.width = ((current / total) * 100) + '%';
  fill.style.background = ch.color;

  $('qcm-score-text').textContent = `${correct} juste${correct > 1 ? 's' : ''}`;

  $('qcm-question').textContent = q.question;
  $('qcm-feedback').style.display = 'none';

  const opts = $('qcm-options');
  opts.innerHTML = '';
  activityState.answered = false;

  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.style.setProperty('--ch-color', ch.color);
    btn.addEventListener('click', () => answerQCM(i, ch));
    opts.appendChild(btn);
  });

  $('btn-qcm-next').style.display = 'none';
  $('btn-qcm-next').style.background = ch.color;
}

function answerQCM(choiceIdx, ch) {
  if (activityState.answered) return;
  activityState.answered = true;

  const { questions, current } = activityState;
  const q = questions[current];
  const correct = choiceIdx === q.answer;

  if (correct) activityState.correct++;

  const btns = $('qcm-options').querySelectorAll('.option-btn');
  btns.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) btn.classList.add('correct');
    else if (i === choiceIdx && !correct) btn.classList.add('wrong');
  });

  const fb = $('qcm-feedback');
  fb.style.display = '';
  fb.className = 'qcm-feedback ' + (correct ? 'fb-correct' : 'fb-wrong');
  fb.innerHTML = `<strong>${correct ? '✓ Bravo !' : '✗ Pas tout à fait…'}</strong><br>${q.explanation}`;

  $('btn-qcm-next').style.display = '';
  $('btn-qcm-next').textContent = current + 1 >= activityState.total ? 'Voir les résultats' : 'Question suivante →';
  $('btn-qcm-next').onclick = () => nextQCM(ch);
}

function nextQCM(ch) {
  activityState.current++;
  if (activityState.current >= activityState.total) {
    const score = Math.round((activityState.correct / activityState.total) * 100);
    finishActivity(score);
  } else {
    renderQCMQuestion(ch);
  }
}

// ── EXERCICES NUMÉRIQUES ──────────────────────────────────
function startExercises(ch, level) {
  activityState = {
    type: 'exercise',
    exercises: level.content,
    current: 0,
    correct: 0,
    answered: false,
    total: level.content.length,
  };

  $('activity-type-label').textContent = '✏️ Exercices';
  $('area-flashcards').style.display   = 'none';
  $('area-qcm').style.display          = 'none';
  $('area-exercise').style.display     = '';

  renderExercise(ch);
}

function renderExercise(ch) {
  const { exercises, current, correct, total } = activityState;
  const ex = exercises[current];

  $('ex-progress-text').textContent = `${current + 1} / ${total}`;
  const fill = $('ex-progress-fill');
  fill.style.width = ((current / total) * 100) + '%';
  fill.style.background = ch.color;

  $('ex-score-text').textContent = `${correct} juste${correct > 1 ? 's' : ''}`;
  $('ex-question').textContent = ex.question;

  const input = $('ex-input');
  input.value = '';
  input.placeholder = ex.unit ? `Réponse (${ex.unit})` : 'Réponse numérique';
  input.style.borderColor = ch.color;
  input.style.setProperty('--ch-color', ch.color);
  input.disabled = false;
  input.focus();

  $('ex-hint-text').style.display = 'none';
  $('ex-feedback').style.display  = 'none';
  $('btn-ex-hint').style.background   = ch.colorLight;
  $('btn-ex-hint').style.color        = ch.colorDark;
  $('btn-ex-validate').style.background = ch.color;
  $('btn-ex-next').style.display      = 'none';
  $('btn-ex-next').style.background   = ch.color;
  activityState.answered = false;

  $('btn-ex-hint').onclick = () => {
    $('ex-hint-text').textContent = '💡 ' + ex.hint;
    $('ex-hint-text').style.display = '';
  };

  $('btn-ex-validate').onclick = () => validateExercise(ch);
  $('btn-ex-next').onclick = () => nextExercise(ch);

  // Valider avec Entrée
  input.onkeydown = (e) => { if (e.key === 'Enter') validateExercise(ch); };
}

function validateExercise(ch) {
  if (activityState.answered) return;
  const { exercises, current } = activityState;
  const ex = exercises[current];
  const raw = $('ex-input').value.trim().replace(',', '.');
  const val = parseFloat(raw);

  const correct = !isNaN(val) && Math.abs(val - ex.answer) <= ex.tolerance;
  if (correct) activityState.correct++;
  activityState.answered = true;

  $('ex-input').disabled = true;
  $('ex-input').style.borderColor = correct ? '#22c55e' : '#ef4444';

  const fb = $('ex-feedback');
  fb.style.display = '';
  fb.className = 'qcm-feedback ' + (correct ? 'fb-correct' : 'fb-wrong');
  fb.innerHTML = correct
    ? `<strong>✓ Correct !</strong><br>Solution : ${ex.solution}`
    : `<strong>✗ Pas tout à fait.</strong> Ta réponse : ${raw || '—'}<br><strong>Solution :</strong> ${ex.solution}`;

  $('btn-ex-validate').style.display = 'none';
  $('btn-ex-next').style.display = '';
  $('btn-ex-next').textContent = current + 1 >= activityState.total ? 'Voir les résultats' : 'Exercice suivant →';
}

function nextExercise(ch) {
  activityState.current++;
  if (activityState.current >= activityState.total) {
    const score = Math.round((activityState.correct / activityState.total) * 100);
    finishActivity(score);
  } else {
    renderExercise(ch);
  }
}

// ══════════════════════════════════════════════════════════
// FIN D'ACTIVITÉ & RÉSULTATS
// ══════════════════════════════════════════════════════════
function finishActivity(score) {
  const chapterId = currentChapterId;
  const levelId   = currentLevelId;
  const ch        = CHAPTERS[chapterId];
  const level     = ch.levels[levelId - 1];
  const passed    = score >= 70;

  // Sauvegarde
  Storage.completeLevel(STATE, chapterId, levelId, score);

  // Vérifie badges
  newBadgeQueue = [];
  const badgeId = `${chapterId}_${levelId}`;
  if (passed && Storage.unlockBadge(STATE, badgeId)) {
    newBadgeQueue.push(BADGES.find(b => b.id === badgeId));
  }
  // Badge "les deux chapitres"
  if (STATE.stats.completedLevels.length === 5 && STATE.trigo.completedLevels.length === 5) {
    if (Storage.unlockBadge(STATE, 'both')) {
      newBadgeQueue.push(BADGES.find(b => b.id === 'both'));
    }
  }
  Storage.save(STATE);

  // Affiche résultat
  $('res-chapter').textContent = ch.title;
  $('res-chapter').style.color = ch.color;
  $('res-level').textContent = `Niveau ${levelId} — ${level.bloom}`;

  $('res-score-circle').style.background =
    `conic-gradient(${ch.color} 0% ${score}%, #e2e8f0 ${score}% 100%)`;
  $('res-score-number').textContent = score + '%';
  $('res-score-number').style.color = ch.color;

  $('res-status').textContent = passed
    ? (levelId < 5 ? `🎉 Niveau ${levelId + 1} débloqué !` : '🎓 Chapitre maîtrisé !')
    : `Il faut 70 % pour passer. Encore un peu d'entraînement !`;
  $('res-status').style.color = passed ? ch.color : '#ef4444';

  $('res-feedback').textContent = passed
    ? getFeedbackMessage(score)
    : 'Continue de t\'entraîner. Tu peux relancer l\'activité !';

  // Boutons
  const retryBtn = $('btn-res-retry');
  retryBtn.style.display = passed ? 'none' : '';
  retryBtn.style.background = ch.colorLight;
  retryBtn.style.color = ch.colorDark;
  retryBtn.onclick = () => startActivity(chapterId, levelId);

  const nextBtn = $('btn-res-next');
  if (passed && levelId < 5) {
    nextBtn.textContent = `Niveau ${levelId + 1} →`;
    nextBtn.style.background = ch.color;
    nextBtn.onclick = () => startActivity(chapterId, levelId + 1);
  } else {
    nextBtn.textContent = 'Retour au chapitre';
    nextBtn.style.background = ch.color;
    nextBtn.onclick = () => { renderChapter(chapterId); showView('view-chapter'); };
  }

  const mindmapBtn = $('btn-res-mindmap');
  mindmapBtn.style.background = ch.colorLight;
  mindmapBtn.style.color = ch.colorDark;
  mindmapBtn.onclick = () => openMindmap(chapterId);

  showView('view-results');

  // Annonce les badges après un court délai
  if (newBadgeQueue.length > 0) {
    setTimeout(showNextBadge, 600);
  }
}

function getFeedbackMessage(score) {
  if (score === 100) return '🌟 Score parfait ! Tu maîtrises totalement ce niveau.';
  if (score >= 90)   return '🔥 Excellent ! Très solide.';
  if (score >= 80)   return '👍 Très bien ! Continue sur cette lancée.';
  return '✓ Validé ! Encore quelques révisions pour consolider.';
}

// ══════════════════════════════════════════════════════════
// BADGES — Notification d'obtention
// ══════════════════════════════════════════════════════════
function showNextBadge() {
  if (newBadgeQueue.length === 0) return;
  const badge = newBadgeQueue.shift();
  if (!badge) return;

  const modal = $('badge-modal');
  $('badge-modal-icon').textContent  = badge.icon;
  $('badge-modal-name').textContent  = badge.name;
  $('badge-modal-desc').textContent  = badge.desc;
  $('btn-badge-close').onclick = () => {
    modal.classList.remove('visible');
    setTimeout(showNextBadge, 300);
  };

  modal.classList.add('visible');
}

// ══════════════════════════════════════════════════════════
// PAGE BADGES
// ══════════════════════════════════════════════════════════
function showBadgesPage() {
  const container = $('badges-grid');
  container.innerHTML = '';

  BADGES.forEach(badge => {
    const earned = STATE.badges.includes(badge.id);
    const ch = badge.chapter ? CHAPTERS[badge.chapter] : null;

    const card = document.createElement('div');
    card.className = 'badge-card' + (earned ? ' earned' : ' locked');
    if (ch && earned) card.style.borderColor = ch.color;

    card.innerHTML = `
      <div class="badge-icon" style="${earned && ch ? `background:${ch.colorLight}` : ''}">${earned ? badge.icon : '🔒'}</div>
      <div class="badge-name" style="${earned && ch ? `color:${ch.color}` : ''}">${earned ? badge.name : '???'}</div>
      <div class="badge-desc">${earned ? badge.desc : (ch ? ch.title : 'Complète tout !')}</div>
      ${earned ? '<div class="badge-earned-tag">Obtenu !</div>' : ''}
    `;
    container.appendChild(card);
  });

  $('badges-total').textContent = `${STATE.badges.length} / ${BADGES.length} badges obtenus`;
  showView('view-badges');
}

// ══════════════════════════════════════════════════════════
// COURS
// ══════════════════════════════════════════════════════════
function openCours(chapterId) {
  currentChapterId = chapterId;
  const ch      = CHAPTERS[chapterId];
  const blocs   = COURS[chapterId];

  $('cours-title').textContent    = `📖 ${ch.title}`;
  $('cours-title').style.color    = ch.color;
  $('cours-subtitle').textContent = ch.subtitle;

  // Bouton "commencer les exercices"
  const startBtn = $('btn-cours-start-level');
  startBtn.style.background = ch.color;
  startBtn.onclick = () => { renderChapter(chapterId); showView('view-chapter'); };

  // Rend le TOC + le contenu
  renderCoursContent(blocs, ch.color, ch.colorDark);

  $('cours-toc').style.display = 'none';
  showView('view-cours');
  window.scrollTo({ top: 0 });
}

function renderCoursContent(blocs, color, colorDark) {
  const content = $('cours-content');
  const toc     = $('cours-toc');
  content.innerHTML = '';

  // Construit le sommaire + le contenu
  let tocHTML = '<h3>Sommaire</h3><ul>';
  let sectionIdx = 0;

  blocs.forEach((bloc, i) => {
    const el = document.createElement('div');

    switch (bloc.type) {

      case 'titre': {
        const id = `section-${i}`;
        if (bloc.niveau === 1) {
          sectionIdx++;
          el.className  = 'cours-titre-1';
          el.id         = id;
          el.textContent = bloc.texte;
          el.style.borderColor = color;
          el.style.color       = colorDark;
          tocHTML += `<li><a href="#${id}">${bloc.texte}</a></li>`;
        } else {
          el.className  = 'cours-titre-2';
          el.id         = id;
          el.textContent = bloc.texte;
          el.style.color = colorDark;
          tocHTML += `<li><a class="sub" href="#${id}">${bloc.texte}</a></li>`;
        }
        break;
      }

      default: {
        const cfg = {
          def:        { cls: 'cours-def',        icon: '📘', label: 'Définition' },
          formule:    { cls: 'cours-formule',    icon: '📐', label: 'Formule' },
          propriete:  { cls: 'cours-propriete',  icon: '📏', label: 'Propriété' },
          exemple:    { cls: 'cours-exemple',    icon: '✏️',  label: 'Exemple' },
          methode:    { cls: 'cours-methode',    icon: '🔧', label: 'Méthode' },
          attention:  { cls: 'cours-attention',  icon: '⚠️',  label: 'Attention !' },
          texte:      { cls: 'cours-texte',      icon: '',   label: '' },
        }[bloc.type] || { cls: 'cours-texte', icon: '', label: '' };

        el.className = `cours-bloc ${cfg.cls}`;
        el.innerHTML = `
          ${cfg.label ? `<div class="cours-bloc-title">${cfg.icon} ${cfg.label}${bloc.titre ? ` — ${bloc.titre}` : ''}</div>` : ''}
          <div class="cours-bloc-body">${bloc.texte}</div>
        `;
        break;
      }
    }

    content.appendChild(el);
  });

  tocHTML += '</ul>';
  toc.innerHTML = tocHTML;

  // Liens du TOC : scroll fluide
  toc.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const target = document.getElementById(a.getAttribute('href').slice(1));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      toc.style.display = 'none';
    });
  });
}

function toggleTOC() {
  const toc = $('cours-toc');
  toc.style.display = toc.style.display === 'none' ? '' : 'none';
}
window.toggleTOC = toggleTOC;

// ══════════════════════════════════════════════════════════
// MINDMAP
// ══════════════════════════════════════════════════════════
function openMindmap(chapterId) {
  currentChapterId = chapterId;
  const ch = CHAPTERS[chapterId];

  $('mindmap-title').textContent = `Carte mentale — ${ch.title}`;
  $('mindmap-title').style.color = ch.color;
  $('btn-mindmap-back').style.background = ch.colorLight;
  $('btn-mindmap-back').style.color      = ch.colorDark;

  // Rend la mindmap après que la vue soit visible
  showView('view-mindmap');
  setTimeout(() => {
    MindMap.render('mindmap-svg', ch.mindmap, ch.color);
  }, 100);
}

// ══════════════════════════════════════════════════════════
// RESET
// ══════════════════════════════════════════════════════════
function confirmReset() {
  const modal = $('reset-modal');
  modal.classList.add('visible');
  $('btn-reset-confirm').onclick = () => {
    STATE = Storage.reset();
    modal.classList.remove('visible');
    renderDashboard();
    showView('view-dashboard');
  };
  $('btn-reset-cancel').onclick = () => modal.classList.remove('visible');
}
