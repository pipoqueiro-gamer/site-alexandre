// ============================================================
// CONFIGURAÇÃO DA API
// ============================================================
const FANDOM_API = "https://lordofthemysteries.fandom.com/api.php";

async function fetchFromFandom(params) {
  const url = new URL(FANDOM_API);
  Object.entries({ ...params, format: "json", origin: "*" }).forEach(([k, v]) => url.searchParams.set(k, v));
  const res = await fetch(url);
  if (!res.ok) throw new Error("Erro na API");
  return res.json();
}

// ============================================================
// NAVEGAÇÃO
// ============================================================
const navButtons = document.querySelectorAll(".nav-btn");
const sections = document.querySelectorAll(".section");

navButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    navButtons.forEach(b => b.classList.remove("active"));
    sections.forEach(s => s.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.section).classList.add("active");

    const sec = btn.dataset.section;
    if (sec === "characters") loadCharacters("protagonists");
    if (sec === "pathways") renderPathways();
    if (sec === "deities") renderDeities();
    if (sec === "outer") renderOuterDeities();
    if (sec === "organizations") renderOrganizations();
    if (sec === "glossary") renderGlossary();
    if (sec === "theories") renderFanTheories();
    if (sec === "manhua") renderManhuaHistory();
    if (sec === "quiz") startQuiz();
  });
});

// ============================================================
// ESTATÍSTICAS
// ============================================================
document.getElementById("stat-paths").textContent = wikiData.pathways.length;
document.getElementById("stat-deities").textContent = wikiData.deities.length;
document.getElementById("stat-outer").textContent = wikiData.outerDeities.length;
document.getElementById("stat-quiz").textContent = wikiData.quizBank.length;

// ============================================================
// PERSONAGENS
// ============================================================
const characterList = document.getElementById("character-list");
const characterDetail = document.getElementById("character-detail");
const loading = document.getElementById("loading");
const searchInput = document.getElementById("search-input");

let activeTab = "protagonists";

document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeTab = btn.dataset.tab;
    loadCharacters(activeTab);
  });
});

function loadCharacters(tab) {
  characterList.innerHTML = "";
  characterDetail.classList.add("hidden");
  const list = wikiData[tab] || [];
  list.forEach(char => {
    const card = document.createElement("div");
    card.className = "character-card";
    card.innerHTML = `
      <h3>${char.image} ${char.name}</h3>
      <span class="codename">${char.codename} | ${char.path}</span>
      <p>${char.short}</p>
    `;
    card.addEventListener("click", () => showDetail(char));
    characterList.appendChild(card);
  });
}

function showDetail(char) {
  characterDetail.innerHTML = `
    <button class="close-detail">✕ Fechar</button>
    <h2>${char.image} ${char.name}</h2>
    <span class="codename">${char.codename} | ${char.path} | ${char.sequence}</span>
    <p>${char.history}</p>
    <h4>Habilidades</h4>
    <div>${(char.abilities || []).map(a => `<span class="tag">${a}</span>`).join("")}</div>
    <h4>Afiliações</h4>
    <div>${(char.affiliations || []).map(a => `<span class="tag">${a}</span>`).join("")}</div>
  `;
  characterDetail.classList.remove("hidden");
  characterDetail.querySelector(".close-detail").addEventListener("click", () => characterDetail.classList.add("hidden"));
  characterDetail.scrollIntoView({ behavior: "smooth" });
}

async function searchAPI(term) {
  if (!term) { loadCharacters(activeTab); return; }
  characterDetail.classList.add("hidden");
  characterList.innerHTML = "";
  loading.classList.remove("hidden");
  try {
    const data = await fetchFromFandom({ action: "query", list: "search", srsearch: term, srlimit: "20" });
    const results = data.query?.search || [];
    if (!results.length) {
      characterList.innerHTML = "<p style='color:#a898b8;'>Nenhum resultado na API.</p>";
      return;
    }
    results.forEach(item => {
      const card = document.createElement("div");
      card.className = "character-card";
      const pageUrl = `https://lordofthemysteries.fandom.com/wiki/${encodeURIComponent(item.title.replace(/ /g, "_"))}`;
      card.innerHTML = `
        <h3><a href="${pageUrl}" target="_blank" rel="noopener">${item.title}</a></h3>
        <p>${item.snippet.replace(/<[^>]+>/g, "")}...</p>
      `;
      characterList.appendChild(card);
    });
  } catch (err) {
    characterList.innerHTML = "<p style='color:#e57373;'>Erro ao buscar na API.</p>";
  } finally {
    loading.classList.add("hidden");
  }
}

document.getElementById("search-btn").addEventListener("click", () => searchAPI(searchInput.value.trim()));
searchInput.addEventListener("keydown", e => { if (e.key === "Enter") searchAPI(searchInput.value.trim()); });
document.getElementById("clear-btn").addEventListener("click", () => { searchInput.value = ""; loadCharacters(activeTab); });

// ============================================================
// TRILHAS (22 com sequências 9→0)
// ============================================================
function renderPathways() {
  const list = document.getElementById("pathway-list");
  list.innerHTML = "";
  wikiData.pathways.forEach(p => {
    const card = document.createElement("div");
    card.className = "pathway-card";
    const seqHtml = p.sequences.map((s, i) =>
      `<div class="seq-row"><span class="seq-num">Seq. ${9 - i}</span> <strong>${s}</strong></div>`
    ).join("");
    card.innerHTML = `
      <h3>${p.name}</h3>
      <span class="codename">${p.en}</span>
      <p><strong>Divindade:</strong> ${p.deity}</p>
      <p><strong>Atuação:</strong> ${p.acting}</p>
      <div class="sequences-list">${seqHtml}</div>
      <a href="${p.wiki}" target="_blank" rel="noopener" class="wiki-link">Ver na wiki oficial →</a>
    `;
    list.appendChild(card);
  });
}

// ============================================================
// DIVINDADES
// ============================================================
function renderDeities() {
  const list = document.getElementById("deity-list");
  list.innerHTML = "";
  wikiData.deities.forEach(d => {
    const card = document.createElement("div");
    card.className = "deity-card";
    card.innerHTML = `
      <h3>${d.name}</h3>
      <span class="codename">${d.trueName} | ${d.domain}</span>
      <p><strong>Trilha:</strong> ${d.pathway}</p>
      <p><strong>Igreja:</strong> ${d.church}</p>
      <p>${d.description}</p>
      <a href="${d.wiki}" target="_blank" rel="noopener" class="wiki-link">Ver na wiki oficial →</a>
    `;
    list.appendChild(card);
  });
}

// ============================================================
// ANJOS EXTERIORES
// ============================================================
function renderOuterDeities() {
  const list = document.getElementById("outer-list");
  list.innerHTML = "";
  wikiData.outerDeities.forEach(d => {
    const card = document.createElement("div");
    card.className = "deity-card";
    card.innerHTML = `
      <h3>${d.name}</h3>
      <span class="codename">${d.domain}</span>
      <p>${d.description}</p>
      <a href="${d.wiki}" target="_blank" rel="noopener" class="wiki-link">Ver na wiki oficial →</a>
    `;
    list.appendChild(card);
  });
}

// ============================================================
// ORGANIZAÇÕES
// ============================================================
function renderOrganizations() {
  const list = document.getElementById("org-list");
  list.innerHTML = "";
  wikiData.organizations.forEach(o => {
    const card = document.createElement("div");
    card.className = "org-card";
    card.innerHTML = `
      <h3>${o.name}</h3>
      <p>${o.description}</p>
      <div class="members">${o.members.map(m => `<span class="member-tag">${m}</span>`).join("")}</div>
    `;
    list.appendChild(card);
  });
}

// ============================================================
// GLOSSÁRIO
// ============================================================
function renderGlossary(filter = "") {
  const list = document.getElementById("glossary-list");
  list.innerHTML = "";
  const items = wikiData.glossary.filter(g =>
    g.term.toLowerCase().includes(filter.toLowerCase()) ||
    g.definition.toLowerCase().includes(filter.toLowerCase())
  );
  items.forEach(g => {
    const item = document.createElement("div");
    item.className = "glossary-item";
    item.innerHTML = `<dt>${g.term}</dt><dd>${g.definition}</dd>`;
    list.appendChild(item);
  });
}
document.getElementById("glossary-search").addEventListener("input", e => renderGlossary(e.target.value));

// ============================================================
// TEORIAS DOS FÃS
// ============================================================
function renderFanTheories() {
  const container = document.getElementById("fan-theories");
  let html = "";
  wikiData.fanTheories.forEach(t => {
    html += `
      <div class="theory-card">
        <h3>${t.character}</h3>
        <h4>${t.title}</h4>
        <span class="theory-source">Fonte: ${t.source}</span>
        <p>${t.summary}</p>
      </div>
    `;
  });
  container.innerHTML = html;
}

// ============================================================
// HISTÓRIA DO MANGÁ
// ============================================================
function renderManhuaHistory() {
  const container = document.getElementById("manhua-history");
  const d = wikiData.manhuaHistory;
  let html = `<div class="warning-box">⚠️ ${d.warning}</div>`;
  html += `<div class="facts-list">`;
  d.facts.forEach(f => {
    html += `<div class="fact-item"><strong>${f.label}:</strong> ${f.value}</div>`;
  });
  html += `</div>`;
  html += `<h3>Volumes da Novel e Status de Adaptação</h3>`;
  html += `<table class="manhua-table"><thead><tr><th>Volume</th><th>Capítulos</th><th>Nota</th></tr></thead><tbody>`;
  d.volumes.forEach(v => {
    html += `<tr><td>${v.volume}</td><td>${v.chapters}</td><td>${v.note}</td></tr>`;
  });
  html += `</tbody></table>`;
  container.innerHTML = html;
}

// ============================================================
// QUIZ ALEATÓRIO
// ============================================================
const QUIZ_SIZE = 8;
let quizQuestions = [];
let currentQuestion = 0;
let score = 0;
let answered = false;

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const currentQSpan = document.getElementById("current-q");
const totalQSpan = document.getElementById("total-q");
const quizFeedback = document.getElementById("quiz-feedback");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function startQuiz() {
  quizQuestions = shuffle(wikiData.quizBank)
    .slice(0, QUIZ_SIZE)
    .map(q => ({ ...q, options: shuffle(q.options) }));
  currentQuestion = 0;
  score = 0;
  answered = false;
  nextBtn.classList.add("hidden");
  restartBtn.classList.add("hidden");
  quizFeedback.classList.add("hidden");
  document.getElementById("quiz-progress").classList.remove("hidden");
  totalQSpan.textContent = quizQuestions.length;
  showQuestion();
}

function showQuestion() {
  answered = false;
  const q = quizQuestions[currentQuestion];
  currentQSpan.textContent = currentQuestion + 1;
  questionText.innerHTML = `<span class="quiz-category">${q.category}</span><br>${q.q}`;
  quizFeedback.classList.add("hidden");
  nextBtn.classList.add("hidden");
  optionsContainer.innerHTML = "";
  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.addEventListener("click", () => selectAnswer(opt, btn));
    optionsContainer.appendChild(btn);
  });
}

function selectAnswer(opt, btn) {
  if (answered) return;
  answered = true;
  const q = quizQuestions[currentQuestion];
  const btns = optionsContainer.querySelectorAll(".option-btn");
  btns.forEach(b => {
    b.disabled = true;
    if (b.textContent === q.answer) b.classList.add("correct");
    if (b === btn && opt !== q.answer) b.classList.add("wrong");
  });
  if (opt === q.answer) {
    score++;
    quizFeedback.textContent = "✅ Correto!";
    quizFeedback.className = "success";
  } else {
    quizFeedback.textContent = `❌ Errado. Resposta certa: "${q.answer}"`;
    quizFeedback.className = "error";
  }
  quizFeedback.classList.remove("hidden");
  if (currentQuestion < quizQuestions.length - 1) nextBtn.classList.remove("hidden");
  else showResult();
}

nextBtn.addEventListener("click", () => { currentQuestion++; showQuestion(); });

function showResult() {
  quizFeedback.classList.add("hidden");
  nextBtn.classList.add("hidden");
  questionText.textContent = `🏆 Quiz concluído! Você acertou ${score} de ${quizQuestions.length}.`;
  optionsContainer.innerHTML = "";
  restartBtn.classList.remove("hidden");
  document.getElementById("quiz-progress").classList.add("hidden");
}

restartBtn.addEventListener("click", startQuiz);
