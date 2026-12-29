/**
 * Bộ điều khiển Web Ôn Toán Lớp 6 Thông Minh
 * - Đánh số rõ từng bài: Bài 1., Bài 2., Bài 3., Bài 4., Bài 5.
 * - Mọi bài tập đều có ô trống để con tự gõ các bước giải và đáp số cuối cùng
 * - Tự động chẩn đoán nguyên nhân sai cụ thể và lưu tiến độ an toàn
 */

const STORAGE_KEY = 'on_toan_lop_6_v1';

const defaultState = {
  xp: 0,
  streak: 0,
  totalAnswered: 0,
  totalCorrect: 0,
  topicStats: {},
  mistakes: []
};

let state = loadState();
let currentTopicId = 'tim_x_mu2';
let practiceSet = [];
let practiceStates = [];
let isMistakeRetryMode = false;

// Trạng thái phòng thi thử
let examState = {
  active: false,
  questions: [],
  workings: [],
  answers: [],
  currentIndex: 0,
  secondsLeft: 0,
  totalSeconds: 0,
  timerHandle: null
};

function migrateLegacyTopicIds(data) {
  if (data.topicStats && data.topicStats.hinh_hoc) {
    if (!data.topicStats.hinh_hoc_phang) {
      data.topicStats.hinh_hoc_phang = data.topicStats.hinh_hoc;
    } else {
      data.topicStats.hinh_hoc_phang.total += data.topicStats.hinh_hoc.total || 0;
      data.topicStats.hinh_hoc_phang.correct += data.topicStats.hinh_hoc.correct || 0;
    }
    delete data.topicStats.hinh_hoc;
  }
  if (Array.isArray(data.mistakes)) {
    data.mistakes = data.mistakes.map((m) =>
      m && m.topicId === 'hinh_hoc' ? { ...m, topicId: 'hinh_hoc_phang' } : m
    );
  }
  return data;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState };
    const parsed = JSON.parse(raw);
    return migrateLegacyTopicIds({
      ...defaultState,
      ...parsed,
      topicStats: parsed.topicStats && typeof parsed.topicStats === 'object' ? parsed.topicStats : {},
      mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : []
    });
  } catch {
    return { ...defaultState };
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    // Bỏ qua lỗi lưu trữ khi mở file trực tiếp ở chế độ riêng tư nghiêm ngặt
  }
  renderHeaderStats();
}

function exportProgress() {
  const payload = JSON.stringify(state, null, 2);
  const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'on-toan-lop-6-progress.json';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function importProgress(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || ''));
      if (!parsed || typeof parsed !== 'object') {
        alert('Tệp sao lưu không hợp lệ.');
        return;
      }
      state = migrateLegacyTopicIds({
        ...defaultState,
        ...parsed,
        topicStats: parsed.topicStats && typeof parsed.topicStats === 'object' ? parsed.topicStats : {},
        mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : []
      });
      saveState();
      renderDashboard();
      renderMistakes();
      alert('Đã nạp dữ liệu học tập thành công.');
    } catch {
      alert('Không thể đọc tệp sao lưu. Vui lòng chọn đúng tệp dữ liệu đã xuất trước đó.');
    }
  };
  reader.readAsText(file, 'utf-8');
}

function escapeHtml(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderHeaderStats() {
  document.getElementById('stat-xp').textContent = state.xp;
  document.getElementById('stat-streak').textContent = state.streak;
  document.getElementById('stat-correct').textContent = state.totalCorrect;
  document.getElementById('stat-total').textContent = state.totalAnswered;
  document.getElementById('mistake-count').textContent = state.mistakes.length;
}

function renderGradeBar() {
  const bar = document.getElementById('grade-bar');
  if (!bar) return;
  bar.innerHTML =
    `<span style="font-size:13px;font-weight:700;color:#64748b;">Khối lớp:</span>` +
    GRADES.map(
      (g) => `
      <button class="grade-pill ${g.active ? 'active' : 'upcoming'}" data-grade="${g.id}">
        <span>${g.label}</span>
        <span class="grade-tag">${g.badge}</span>
      </button>`
    ).join('');

  bar.querySelectorAll('.grade-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.grade);
      if (id !== 6) {
        alert(
          `Chương trình Toán ${btn.querySelector('span').textContent} đang được xây dựng và sẽ sớm cập nhật. Hiện tại hệ thống đã đầy đủ cho chương trình Lớp 6.`
        );
      }
    });
  });
}

// --- Chuyển màn hình ---
function switchView(viewName) {
  document.querySelectorAll('.view').forEach((el) => el.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });
  document.getElementById(`view-${viewName}`).classList.add('active');

  if (viewName === 'dashboard') renderDashboard();
  if (viewName === 'mistakes') renderMistakes();
}

// --- Tổng quan 9 chuyên đề ---
function renderDashboard() {
  const grid = document.getElementById('topic-grid');
  grid.innerHTML = '';

  TOPICS.forEach((topic) => {
    const st = state.topicStats[topic.id] || { total: 0, correct: 0 };
    const pct = st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0;

    const card = document.createElement('div');
    card.className = 'topic-card';
    card.innerHTML = `
      <div>
        <div class="topic-head">
          <div class="topic-icon">${topic.icon}</div>
          <span class="topic-priority">${topic.priority}</span>
        </div>
        <h4>${topic.name}</h4>
        <p>${topic.desc}</p>
      </div>
      <div>
        <div class="topic-progress-wrap">
          Đã làm đúng: <strong>${st.correct}/${st.total}</strong> (${pct}%)
          <div class="progress-track">
            <div class="progress-fill" style="width: ${pct}%; background: ${topic.color};"></div>
          </div>
        </div>
        <button class="btn btn-primary" style="width: 100%; margin-top: 12px;" data-practice-topic="${topic.id}">
          Luyện bộ 5 bài chuyên đề này
        </button>
      </div>
    `;
    grid.appendChild(card);
  });

  grid.querySelectorAll('[data-practice-topic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      startPracticeTopic(btn.dataset.practiceTopic);
    });
  });
}

// --- Chế độ Luyện tập theo bộ 5 bài ---
function initTopicSelect() {
  const select = document.getElementById('practice-topic-select');
  select.innerHTML = TOPICS.map((t) => `<option value="${t.id}">${t.icon} ${t.name}</option>`).join('');
  select.value = currentTopicId;
  select.addEventListener('change', () => {
    currentTopicId = select.value;
    loadNewPracticeSet();
  });
  document.getElementById('practice-difficulty').addEventListener('change', loadNewPracticeSet);
  document.getElementById('btn-new-set').addEventListener('click', loadNewPracticeSet);
  document.getElementById('btn-new-set-bottom').addEventListener('click', () => {
    loadNewPracticeSet();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.getElementById('btn-check-all').addEventListener('click', checkAllPracticeProblems);
}

function startPracticeTopic(topicId) {
  currentTopicId = topicId;
  document.getElementById('practice-topic-select').value = topicId;
  switchView('practice');
  loadNewPracticeSet();
}

function loadNewPracticeSet() {
  const diff = document.getElementById('practice-difficulty').value;
  isMistakeRetryMode = false;
  practiceSet = generatePracticeSet(currentTopicId, diff, 5);
  practiceStates = practiceSet.map(() => ({
    submitted: false,
    selectedMcq: null,
    workingText: '',
    answerText: ''
  }));
  renderSmartMethodCard(currentTopicId);
  renderPracticeSet();
}

function renderSmartMethodCard(topicId) {
  const box = document.getElementById('topic-smart-method');
  if (!box) return;
  const topic = getTopicMeta(topicId);
  const sm = topic.smartMethod;
  if (!sm) {
    box.classList.add('hidden');
    return;
  }
  box.classList.remove('hidden');
  box.innerHTML = `
    <div class="smart-method-header" id="smart-method-toggle">
      <h3>⚡ ${sm.title}</h3>
      <button type="button" class="btn btn-outline" style="padding:4px 10px;font-size:12px;">Ẩn / Hiện mẹo</button>
    </div>
    <ul class="smart-method-list" id="smart-method-body">
      ${sm.points.map((p) => `<li>${p}</li>`).join('')}
    </ul>
  `;
  document.getElementById('smart-method-toggle').addEventListener('click', () => {
    document.getElementById('smart-method-body').classList.toggle('hidden');
  });
}

function getTopicMeta(topicId) {
  return TOPICS.find((t) => t.id === topicId) || TOPICS[0];
}

function renderPracticeSet() {
  const listEl = document.getElementById('practice-list');
  const checkAllBtn = document.getElementById('btn-check-all');
  if (checkAllBtn) {
    checkAllBtn.textContent = isMistakeRetryMode ? '✅ Kiểm tra bài chữa lỗi' : `✅ Kiểm tra tất cả ${practiceSet.length} bài`;
  }

  listEl.innerHTML = practiceSet
    .map((q, i) => {
      const topic = getTopicMeta(q.topicId);
      const diffLabel = q.difficulty === 'basic' ? 'Mức độ: Cơ bản' : 'Mức độ: Vận dụng';
      const titleLabel = isMistakeRetryMode ? `Bài 1. (Chữa lỗi sai)` : `Bài ${i + 1}.`;

      let answerHtml = '';
      if (q.type === 'mcq') {
        answerHtml = `
          <label class="answer-label">🎯 Chọn đáp án đúng của con:</label>
          <div class="mcq-list" data-mcq-group="${i}">
            ${q.options
              .map(
                (opt, oIdx) => `
              <button type="button" class="mcq-option" data-q-idx="${i}" data-mcq-idx="${oIdx}">
                <span>${String.fromCharCode(65 + oIdx)}.</span>
                <span>${opt}</span>
              </button>`
              )
              .join('')}
          </div>
        `;
      } else {
        answerHtml = `
          <label class="answer-label" for="answer-input-${i}">🎯 Đáp số cuối cùng của con:</label>
          <input type="text" id="answer-input-${i}" class="text-answer-input" placeholder="${q.placeholder || 'Nhập đáp số...'}" autocomplete="off" />
        `;
      }

      return `
        <article class="question-card" id="practice-item-${i}">
          <div class="q-meta">
            <div>
              <span class="problem-number-title">${titleLabel}</span>
              <span class="q-topic-tag">${topic.icon} ${topic.shortName}</span>
            </div>
            <span class="q-diff-tag">${diffLabel}</span>
          </div>
          <p class="q-prompt">${q.prompt}</p>
          ${q.smartTip ? `<div class="smart-tip-inline">⚡ Cách tính nhanh: ${q.smartTip}</div>` : ''}
          ${q.svg ? q.svg : ''}

          <label class="work-area-label" for="work-input-${i}">✏️ Ô trình bày bài làm của con (con gõ các bước giải vào đây):</label>
          <textarea
            id="work-input-${i}"
            class="work-textarea"
            placeholder="${escapeHtml(topic.workPlaceholder || 'Con hãy gõ các bước làm bài vào ô này...')}"
          ></textarea>

          <div class="answer-area">${answerHtml}</div>

          <div class="q-actions">
            <button type="button" class="btn btn-primary" data-check-idx="${i}">✅ Kiểm tra Bài ${i + 1}</button>
            <button type="button" class="btn btn-outline" data-hint-idx="${i}">💡 Gợi ý cách làm</button>
          </div>
          <div id="practice-hint-${i}" class="hint-box hidden">
            <strong>💡 Gợi ý cách làm:</strong> ${q.hint}
          </div>
          <div id="practice-feedback-${i}" class="hidden"></div>
        </article>
      `;
    })
    .join('');

  // Gắn sự kiện cho từng bài
  practiceSet.forEach((q, i) => {
    const workEl = document.getElementById(`work-input-${i}`);
    if (workEl) {
      workEl.addEventListener('input', () => {
        practiceStates[i].workingText = workEl.value;
      });
    }

    if (q.type === 'mcq') {
      listEl.querySelectorAll(`[data-q-idx="${i}"]`).forEach((btn) => {
        btn.addEventListener('click', () => {
          if (practiceStates[i].submitted) return;
          const idx = Number(btn.dataset.mcqIdx);
          practiceStates[i].selectedMcq = idx;
          listEl.querySelectorAll(`[data-q-idx="${i}"]`).forEach((b) => b.classList.remove('selected'));
          btn.classList.add('selected');
        });
      });
    } else {
      const inp = document.getElementById(`answer-input-${i}`);
      if (inp) {
        inp.addEventListener('input', () => {
          practiceStates[i].answerText = inp.value;
        });
        inp.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' && !practiceStates[i].submitted) {
            checkPracticeProblem(i, false);
          }
        });
      }
    }

    const checkBtn = listEl.querySelector(`[data-check-idx="${i}"]`);
    if (checkBtn) {
      checkBtn.addEventListener('click', () => checkPracticeProblem(i, false));
    }

    const hintBtn = listEl.querySelector(`[data-hint-idx="${i}"]`);
    if (hintBtn) {
      hintBtn.addEventListener('click', () => {
        document.getElementById(`practice-hint-${i}`).classList.toggle('hidden');
      });
    }
  });
}

function evaluateQuestion(q, userAnswer) {
  if (q.type === 'mcq') {
    return userAnswer === q.correctIndex;
  }
  if (q.type === 'number') {
    const cleaned = String(userAnswer || '').trim().replace(',', '.');
    if (cleaned === '') return false;
    return Number(cleaned) === q.expectedNumber;
  }
  if (q.type === 'set_numbers') {
    return checkSetAnswer(userAnswer, q.expectedSet);
  }
  if (q.type === 'factorization') {
    return checkFactorizationAnswer(userAnswer, q.expectedFactors);
  }
  if (q.type === 'fraction') {
    return checkFractionAnswer(userAnswer, q.expectedNum, q.expectedDen, q.requireSimplified !== false);
  }
  return false;
}

function getCorrectDisplay(q) {
  if (q.type === 'mcq') return q.options[q.correctIndex];
  if (q.type === 'number') return String(q.expectedNumber);
  if (q.type === 'set_numbers') return q.expectedSet.slice().sort((a, b) => a - b).join(' ; ');
  if (q.type === 'factorization') return formatPrimeFactors(q.expectedFactors, ' × ');
  if (q.type === 'fraction') return formatFraction(q.expectedNum, q.expectedDen);
  return '';
}

function recordAttempt(q, isCorrect) {
  state.totalAnswered += 1;
  if (!state.topicStats[q.topicId]) {
    state.topicStats[q.topicId] = { total: 0, correct: 0 };
  }
  state.topicStats[q.topicId].total += 1;

  if (isCorrect) {
    state.totalCorrect += 1;
    state.topicStats[q.topicId].correct += 1;
    state.streak += 1;
    state.xp += 10 + Math.min(state.streak * 2, 20);
  } else {
    state.streak = 0;
    addMistake(q);
  }
  saveState();
}

function addMistake(q) {
  const exists = state.mistakes.some((m) => m.prompt === q.prompt);
  if (!exists) {
    state.mistakes.unshift({
      ...q,
      savedAt: new Date().toLocaleDateString('vi-VN')
    });
    if (state.mistakes.length > 30) state.mistakes.pop();
  }
}

function checkPracticeProblem(index, silentAlert) {
  const st = practiceStates[index];
  if (!st || st.submitted) return false;
  const q = practiceSet[index];
  let userAns = null;

  if (q.type === 'mcq') {
    if (st.selectedMcq === null) {
      if (!silentAlert) alert(`Bài ${index + 1}: Con hãy chọn một đáp án A, B, C hoặc D nhé.`);
      return false;
    }
    userAns = st.selectedMcq;
  } else {
    const inp = document.getElementById(`answer-input-${index}`);
    const val = inp ? inp.value : '';
    if (!val.trim()) {
      if (!silentAlert) alert(`Bài ${index + 1}: Con hãy gõ đáp số vào ô đáp số cuối cùng nhé.`);
      return false;
    }
    userAns = val;
  }

  st.submitted = true;
  const isCorrect = evaluateQuestion(q, userAns);
  recordAttempt(q, isCorrect);

  if (q.type === 'mcq') {
    const btns = document.querySelectorAll(`#practice-item-${index} .mcq-option`);
    btns.forEach((b, idx) => {
      if (idx === q.correctIndex) b.classList.add('correct');
      else if (idx === userAns && !isCorrect) b.classList.add('wrong');
    });
  }

  const fb = document.getElementById(`practice-feedback-${index}`);
  fb.className = `feedback-box ${isCorrect ? 'correct' : 'wrong'}`;
  const whyWrongHtml = !isCorrect
    ? `<div class="why-wrong-box"><strong>🔍 Vì sao con làm sai?</strong>${diagnoseMistake(q, userAns)}</div>`
    : '';
  fb.innerHTML = `
    <p class="feedback-title">
      ${isCorrect ? `🎉 Chính xác Bài ${index + 1}! Con làm tốt lắm (cộng điểm thưởng).` : `❌ Bài ${index + 1} chưa đúng rồi. Đáp án đúng là: <strong>${getCorrectDisplay(q)}</strong>`}
    </p>
    ${whyWrongHtml}
    <strong>Hướng dẫn giải từng bước:</strong>
    <ul class="solution-steps">
      ${q.solution.map((s) => `<li>${s}</li>`).join('')}
    </ul>
    <div class="note-callout">📌 Ghi nhớ: ${q.note}</div>
  `;
  return true;
}

function checkAllPracticeProblems() {
  let checkedCount = 0;
  let unanswered = [];
  for (let i = 0; i < practiceSet.length; i++) {
    if (practiceStates[i].submitted) continue;
    const ok = checkPracticeProblem(i, true);
    if (ok) checkedCount++;
    else unanswered.push(`Bài ${i + 1}`);
  }
  if (checkedCount === 0 && unanswered.length > 0) {
    alert(`Con chưa điền đáp số ở: ${unanswered.join(', ')}. Con hãy làm bài rồi bấm kiểm tra nhé.`);
  } else if (unanswered.length > 0) {
    alert(`Đã kiểm tra ${checkedCount} bài. Còn lại ${unanswered.join(', ')} con chưa điền đáp số.`);
  }
}

// --- Chế độ Thi thử bấm giờ ---
function initExamMode() {
  document.querySelectorAll('.start-exam-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.exam-option-card');
      const minutes = Number(card.dataset.minutes);
      const count = Number(card.dataset.count);
      startExam(minutes, count);
    });
  });

  document.getElementById('btn-exam-prev').addEventListener('click', () => {
    saveCurrentExamInput();
    if (examState.currentIndex > 0) {
      examState.currentIndex--;
      renderExamQuestion();
    }
  });

  document.getElementById('btn-exam-next').addEventListener('click', () => {
    saveCurrentExamInput();
    if (examState.currentIndex < examState.questions.length - 1) {
      examState.currentIndex++;
      renderExamQuestion();
    } else {
      finishExam();
    }
  });

  document.getElementById('btn-finish-exam').addEventListener('click', () => {
    saveCurrentExamInput();
    if (confirm('Con có chắc muốn nộp bài ngay bây giờ không?')) {
      finishExam();
    }
  });
}

function startExam(minutes, count) {
  if (examState.timerHandle) clearInterval(examState.timerHandle);
  examState = {
    active: true,
    questions: generateExam(count),
    workings: Array(count).fill(''),
    answers: Array(count).fill(null),
    currentIndex: 0,
    secondsLeft: minutes * 60,
    totalSeconds: minutes * 60,
    timerHandle: null
  };

  document.getElementById('exam-setup').classList.add('hidden');
  document.getElementById('exam-result').classList.add('hidden');
  document.getElementById('exam-active').classList.remove('hidden');

  updateTimerDisplay();
  examState.timerHandle = setInterval(() => {
    examState.secondsLeft--;
    updateTimerDisplay();
    if (examState.secondsLeft <= 0) {
      clearInterval(examState.timerHandle);
      alert('Đã hết thời gian làm bài. Hệ thống sẽ tự động chấm điểm.');
      finishExam();
    }
  }, 1000);

  renderExamQuestion();
}

function updateTimerDisplay() {
  const m = Math.floor(examState.secondsLeft / 60);
  const s = examState.secondsLeft % 60;
  const el = document.getElementById('exam-timer');
  el.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  el.classList.toggle('urgent', examState.secondsLeft <= 120);
}

function saveCurrentExamInput() {
  const q = examState.questions[examState.currentIndex];
  if (!q) return;
  const workInp = document.getElementById('exam-work-input');
  if (workInp) examState.workings[examState.currentIndex] = workInp.value;
  if (q.type !== 'mcq') {
    const inp = document.getElementById('exam-text-input');
    if (inp) examState.answers[examState.currentIndex] = inp.value;
  }
}

function renderExamQuestion() {
  const idx = examState.currentIndex;
  const total = examState.questions.length;
  const q = examState.questions[idx];
  const topic = getTopicMeta(q.topicId);

  document.getElementById('exam-q-index').textContent = idx + 1;
  document.getElementById('exam-q-total').textContent = total;
  document.getElementById('exam-progress-fill').style.width = `${((idx + 1) / total) * 100}%`;

  const dotsEl = document.getElementById('exam-nav-dots');
  dotsEl.innerHTML = examState.questions
    .map((_, i) => {
      const ans = examState.answers[i];
      const hasAns = ans !== null && String(ans).trim() !== '';
      return `<button class="q-dot ${i === idx ? 'current' : ''} ${hasAns ? 'answered' : ''}" data-dot="${i}">${i + 1}</button>`;
    })
    .join('');

  dotsEl.querySelectorAll('.q-dot').forEach((d) => {
    d.addEventListener('click', () => {
      saveCurrentExamInput();
      examState.currentIndex = Number(d.dataset.dot);
      renderExamQuestion();
    });
  });

  const container = document.getElementById('exam-question-container');
  const savedAns = examState.answers[idx];
  const savedWork = examState.workings[idx] || '';
  let answerHtml = '';
  if (q.type === 'mcq') {
    answerHtml = `
      <label class="answer-label">🎯 Chọn đáp án đúng:</label>
      <div class="mcq-list">
        ${q.options
          .map(
            (opt, oIdx) => `
          <button type="button" class="mcq-option ${savedAns === oIdx ? 'selected' : ''}" data-exam-mcq="${oIdx}">
            <span>${String.fromCharCode(65 + oIdx)}.</span>
            <span>${opt}</span>
          </button>`
          )
          .join('')}
      </div>
    `;
  } else {
    answerHtml = `
      <label class="answer-label" for="exam-text-input">🎯 Đáp số cuối cùng:</label>
      <input type="text" id="exam-text-input" class="text-answer-input" placeholder="${q.placeholder || 'Nhập đáp số...'}" value="${escapeHtml(savedAns || '')}" autocomplete="off" />
    `;
  }

  container.innerHTML = `
    <div class="q-meta">
      <div>
        <span class="problem-number-title">Bài ${idx + 1}.</span>
        <span class="q-topic-tag">${topic.icon} ${topic.shortName}</span>
      </div>
      <span class="q-diff-tag">Bài ${idx + 1} trên tổng số ${total} bài</span>
    </div>
    <p class="q-prompt">${q.prompt}</p>
    ${q.svg ? q.svg : ''}
    <label class="work-area-label" for="exam-work-input">✏️ Ô trình bày bài làm của con (con có thể gõ nháp hoặc các bước giải vào đây):</label>
    <textarea id="exam-work-input" class="work-textarea" placeholder="${escapeHtml(topic.workPlaceholder || 'Con gõ các bước làm bài vào đây...')}">${escapeHtml(savedWork)}</textarea>
    <div class="answer-area">${answerHtml}</div>
  `;

  if (q.type === 'mcq') {
    container.querySelectorAll('[data-exam-mcq]').forEach((btn) => {
      btn.addEventListener('click', () => {
        saveCurrentExamInput();
        examState.answers[idx] = Number(btn.dataset.examMcq);
        renderExamQuestion();
      });
    });
  }

  document.getElementById('btn-exam-prev').disabled = idx === 0;
  document.getElementById('btn-exam-next').textContent = idx === total - 1 ? 'Nộp bài ✅' : 'Bài tiếp theo →';
}

function finishExam() {
  saveCurrentExamInput();
  if (examState.timerHandle) clearInterval(examState.timerHandle);
  examState.active = false;

  const usedSeconds = examState.totalSeconds - examState.secondsLeft;
  const usedMin = Math.floor(usedSeconds / 60);
  const usedSec = usedSeconds % 60;

  let correctCount = 0;
  const reviewHtml = examState.questions
    .map((q, i) => {
      const userAns = examState.answers[i];
      const userWork = (examState.workings[i] || '').trim();
      const ok = evaluateQuestion(q, userAns);
      recordAttempt(q, ok);
      if (ok) correctCount++;

      const userDisplay =
        q.type === 'mcq'
          ? userAns !== null
            ? q.options[userAns]
            : 'Chưa chọn'
          : userAns && String(userAns).trim()
          ? escapeHtml(userAns)
          : 'Bỏ trống';

      const workPreview = userWork
        ? `<div class="student-work-preview"><strong>Bài làm con đã gõ:</strong>\n${escapeHtml(userWork)}</div>`
        : '';

      const whyWrongExam = !ok
        ? `<div class="why-wrong-box"><strong>🔍 Nguyên nhân sai:</strong>${diagnoseMistake(q, userAns)}</div>`
        : '';

      return `
        <div class="result-review-item ${ok ? 'ok' : 'fail'}">
          <strong>Bài ${i + 1}. ${q.prompt}</strong>
          ${workPreview}
          <p style="margin: 6px 0;">
            Đáp số của con: <strong>${userDisplay}</strong> •
            ${ok ? '<span style="color:#059669;font-weight:700;">Đúng</span>' : `<span style="color:#e11d48;font-weight:700;">Sai (Đáp án đúng: ${getCorrectDisplay(q)})</span>`}
          </p>
          ${whyWrongExam}
          <ul class="solution-steps">${q.solution.map((s) => `<li>${s}</li>`).join('')}</ul>
        </div>
      `;
    })
    .join('');

  const scale20 = ((correctCount / examState.questions.length) * 20).toFixed(1).replace('.', ',');

  document.getElementById('exam-active').classList.add('hidden');
  const resEl = document.getElementById('exam-result');
  resEl.classList.remove('hidden');
  resEl.innerHTML = `
    <div class="exam-result-card">
      <div class="result-score-banner">
        <p style="margin:0 0 6px;font-weight:700;">KẾT QUẢ BÀI THI THỬ</p>
        <div class="result-score-big">${correctCount} / ${examState.questions.length} bài đúng</div>
        <p style="margin:6px 0 0;font-size:16px;">Quy đổi thang điểm khảo sát 20: <strong>${scale20} / 20</strong> • Thời gian làm: <strong>${usedMin} phút ${usedSec} giây</strong></p>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:20px;">
        <button class="btn btn-primary" id="btn-retry-exam">🔄 Làm đề mới</button>
        <button class="btn btn-outline" id="btn-go-mistakes">📒 Xem các bài sai</button>
      </div>
      <h3>Chi tiết bài làm và hướng dẫn sửa</h3>
      ${reviewHtml}
    </div>
  `;

  document.getElementById('btn-retry-exam').addEventListener('click', () => {
    resEl.classList.add('hidden');
    document.getElementById('exam-setup').classList.remove('hidden');
  });
  document.getElementById('btn-go-mistakes').addEventListener('click', () => {
    switchView('mistakes');
  });
}

// --- Sổ tay lỗi sai ---
function renderMistakes() {
  const list = document.getElementById('mistakes-list');
  if (state.mistakes.length === 0) {
    list.innerHTML = `
      <div class="empty-state">
        <h3>🎉 Tuyệt vời! Sổ tay lỗi sai đang trống!</h3>
        <p>Khi làm sai bài nào, hệ thống sẽ tự động lưu lại đây để ôn tập.</p>
      </div>
    `;
    return;
  }

  list.innerHTML = state.mistakes
    .map((m, idx) => {
      const topic = getTopicMeta(m.topicId);
      return `
        <div class="mistake-item">
          <div class="q-meta">
            <div>
              <span class="problem-number-title">Bài ${idx + 1}.</span>
              <span class="q-topic-tag">${topic.icon} ${topic.shortName}</span>
            </div>
            <span class="q-diff-tag">Lưu ngày: ${m.savedAt || ''}</span>
          </div>
          <p class="q-prompt" style="font-size:16px;">${m.prompt}</p>
          ${m.svg ? m.svg : ''}
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-primary" data-retry-mistake="${idx}">✏️ Làm lại bài này</button>
            <button class="btn btn-outline" data-remove-mistake="${idx}">✅ Đã hiểu, xóa khỏi sổ</button>
          </div>
        </div>
      `;
    })
    .join('');

  list.querySelectorAll('[data-retry-mistake]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.retryMistake);
      const q = state.mistakes[idx];
      currentTopicId = q.topicId;
      document.getElementById('practice-topic-select').value = q.topicId;
      isMistakeRetryMode = true;
      practiceSet = [q];
      practiceStates = [{ submitted: false, selectedMcq: null, workingText: '', answerText: '' }];
      switchView('practice');
      renderSmartMethodCard(q.topicId);
      renderPracticeSet();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  list.querySelectorAll('[data-remove-mistake]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.removeMistake);
      state.mistakes.splice(idx, 1);
      saveState();
      renderMistakes();
    });
  });
}

// --- Khởi tạo ---
document.addEventListener('DOMContentLoaded', () => {
  renderGradeBar();
  renderHeaderStats();
  initTopicSelect();
  renderDashboard();
  initExamMode();

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const v = btn.dataset.view;
      switchView(v);
      if (v === 'practice' && practiceSet.length === 0) {
        loadNewPracticeSet();
      }
    });
  });

  document.getElementById('btn-quick-practice').addEventListener('click', () => {
    let weakest = 'tim_x_mu2';
    let minRatio = 2;
    TOPICS.forEach((t) => {
      const st = state.topicStats[t.id];
      if (st && st.total > 0) {
        const r = st.correct / st.total;
        if (r < minRatio) {
          minRatio = r;
          weakest = t.id;
        }
      }
    });
    startPracticeTopic(weakest);
  });

  document.getElementById('btn-quick-exam').addEventListener('click', () => {
    switchView('exam');
    startExam(15, 10);
  });

  document.getElementById('btn-clear-mistakes').addEventListener('click', () => {
    if (state.mistakes.length === 0) return;
    if (confirm('Xóa toàn bộ bài trong Sổ tay lỗi sai?')) {
      state.mistakes = [];
      saveState();
      renderMistakes();
    }
  });

  const btnExport = document.getElementById('btn-export-data');
  const btnImport = document.getElementById('btn-import-data');
  const importInput = document.getElementById('import-file-input');
  if (btnExport) {
    btnExport.addEventListener('click', exportProgress);
  }
  if (btnImport && importInput) {
    btnImport.addEventListener('click', () => {
      importInput.value = '';
      importInput.click();
    });
    importInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) importProgress(file);
    });
  }
});
