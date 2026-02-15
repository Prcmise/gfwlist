const STORAGE_KEY = "academicWasteArticles";

const defaultArticles = [
  {
    title: "Nonsense Data: A Beautifully Useless Correlation",
    author: "Editorial Office",
    abstract:
      "Results without clear significance, but potentially worth sharing for future reinterpretation.",
    date: "2026-02-15",
  },
  {
    title: "Perspective: The Metrics We Pretend to Respect",
    author: "Editor-in-Chief",
    abstract:
      "Commentary on publishing culture, institutional incentives, and the performance of relevance.",
    date: "2026-02-08",
  },
];

const tabButtons = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");
const articleList = document.querySelector("#article-list");
const form = document.querySelector("#publish-form");
const yearNode = document.querySelector("#year");

function getArticles() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return defaultArticles;

  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) && parsed.length ? parsed : defaultArticles;
  } catch {
    return defaultArticles;
  }
}

function saveArticles(articles) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
}

function renderArticles(articles) {
  articleList.innerHTML = "";
  const byDateDesc = [...articles].sort((a, b) => (a.date < b.date ? 1 : -1));

  byDateDesc.forEach((article) => {
    const card = document.createElement("article");
    card.className = "article-card";

    card.innerHTML = `
      <h3>${article.title}</h3>
      <p class="meta">${article.author} · ${article.date}</p>
      <p>${article.abstract}</p>
    `;

    articleList.append(card);
  });
}

function setupTabs() {
  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      tabButtons.forEach((tab) => tab.classList.remove("is-active"));
      panels.forEach((panel) => panel.classList.remove("is-active"));

      button.classList.add("is-active");
      const target = document.getElementById(button.dataset.target);
      target?.classList.add("is-active");
    });
  });
}

function setupPublishing() {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const article = {
      title: formData.get("title")?.toString().trim() || "Untitled",
      author: formData.get("author")?.toString().trim() || "Anonymous",
      abstract: formData.get("abstract")?.toString().trim() || "",
      date: new Date().toISOString().split("T")[0],
    };

    const articles = [article, ...getArticles()];
    saveArticles(articles);
    renderArticles(articles);
    form.reset();
  });
}

function init() {
  yearNode.textContent = new Date().getFullYear().toString();
  const articles = getArticles();
  renderArticles(articles);
  setupTabs();
  setupPublishing();
}

init();
