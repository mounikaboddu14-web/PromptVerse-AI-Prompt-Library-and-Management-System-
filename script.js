// script.js

// ===================== DATA =====================
const defaultPrompts = [
  {
    title: "Resume Summary Builder",
    category: "Resume",
    description: "Create a professional resume summary for freshers.",
    text: "Write a professional resume summary for a fresher in computer science with strong problem-solving skills and frontend development knowledge.",
    image: "💼",
    rating: 4.8,
    popularity: "High"
  },
  {
    title: "Cover Letter Creator",
    category: "Resume",
    description: "Generate a strong cover letter for job applications.",
    text: "Write a cover letter for a frontend developer internship highlighting HTML, CSS, JavaScript, and project experience.",
    image: "📄",
    rating: 4.7,
    popularity: "High"
  },
  {
    title: "Python Debug Helper",
    category: "Coding",
    description: "Find and fix coding errors quickly.",
    text: "Analyze this Python code, identify the error, explain why it occurs, and provide the corrected version step by step.",
    image: "🐍",
    rating: 4.9,
    popularity: "High"
  },
  {
    title: "Frontend Project Idea Generator",
    category: "Coding",
    description: "Get creative project ideas for portfolio building.",
    text: "Suggest 10 unique frontend mini project ideas using HTML, CSS, and JavaScript with modern UI features.",
    image: "💻",
    rating: 4.8,
    popularity: "High"
  },
  {
    title: "React Code Explainer",
    category: "Coding",
    description: "Understand React code in easy language.",
    text: "Explain this React component line by line in beginner-friendly language with examples and use cases.",
    image: "⚛️",
    rating: 4.6,
    popularity: "Medium"
  },
  {
    title: "Study Notes Summarizer",
    category: "Study",
    description: "Convert long notes into short revision points.",
    text: "Summarize this topic into easy exam revision points with headings, key concepts, and important definitions.",
    image: "📚",
    rating: 4.8,
    popularity: "High"
  },
  {
    title: "Quiz Generator",
    category: "Study",
    description: "Create practice questions from any topic.",
    text: "Generate 10 multiple-choice questions with answers based on the topic of machine learning basics.",
    image: "📝",
    rating: 4.7,
    popularity: "High"
  },
  {
    title: "Simple Topic Explainer",
    category: "Study",
    description: "Learn difficult topics in easy language.",
    text: "Explain React components and JSX in simple terms for a beginner with examples.",
    image: "🎓",
    rating: 4.6,
    popularity: "Medium"
  },
  {
    title: "Blog Intro Writer",
    category: "Writing",
    description: "Generate catchy introductions for blog posts.",
    text: "Write an engaging blog introduction for an article about the future of artificial intelligence in education.",
    image: "✍️",
    rating: 4.5,
    popularity: "Medium"
  },
  {
    title: "Instagram Caption Maker",
    category: "Writing",
    description: "Create stylish social media captions.",
    text: "Generate 10 short, catchy Instagram captions for a coding journey post with a confident and modern tone.",
    image: "📸",
    rating: 4.7,
    popularity: "High"
  },
  {
    title: "Story Starter Prompt",
    category: "Writing",
    description: "Get creative story opening ideas.",
    text: "Write an interesting opening paragraph for a sci-fi story set in a futuristic AI-controlled city.",
    image: "📖",
    rating: 4.4,
    popularity: "Medium"
  },
  {
    title: "Professional Email Writer",
    category: "Business",
    description: "Draft formal emails quickly.",
    text: "Write a professional email to a college coordinator requesting approval for a project submission extension.",
    image: "📧",
    rating: 4.8,
    popularity: "High"
  },
  {
    title: "Product Description Generator",
    category: "Business",
    description: "Write persuasive product descriptions.",
    text: "Create a professional product description for a smart AI-powered study planner app targeting students.",
    image: "🛍️",
    rating: 4.6,
    popularity: "Medium"
  },
  {
    title: "Marketing Strategy Prompt",
    category: "Business",
    description: "Generate promotional ideas for brands.",
    text: "Create a beginner-friendly social media marketing strategy for a new online clothing startup.",
    image: "📈",
    rating: 4.7,
    popularity: "High"
  },
  {
    title: "Interview Self-Introduction",
    category: "Resume",
    description: "Prepare a strong interview introduction.",
    text: "Write a confident self-introduction for a fresher attending a frontend developer interview.",
    image: "🎤",
    rating: 4.8,
    popularity: "High"
  },
  {
    title: "Daily Productivity Planner",
    category: "Productivity",
    description: "Plan your day efficiently using AI.",
    text: "Create a smart daily productivity schedule for a student balancing coding practice, college classes, and project work.",
    image: "⏳",
    rating: 4.5,
    popularity: "Medium"
  },
  {
    title: "YouTube Video Script Prompt",
    category: "Content",
    description: "Create engaging scripts for content creators.",
    text: "Write a YouTube video script for beginners explaining how to start learning frontend development in 2026.",
    image: "🎬",
    rating: 4.9,
    popularity: "High"
  },
  {
    title: "AI Tool Comparison Prompt",
    category: "AI Tools",
    description: "Compare AI tools clearly and quickly.",
    text: "Compare ChatGPT, Gemini, and Claude for students learning coding and content creation.",
    image: "🤖",
    rating: 4.6,
    popularity: "Medium"
  }
];

const trendingCategories = [
  { title: "Coding Prompts", icon: "💻", tag: "Hot", desc: "Debug, explain, build and learn faster with developer-focused prompts." },
  { title: "Resume & Jobs", icon: "💼", tag: "Popular", desc: "Create resumes, cover letters, self-intros and interview answers." },
  { title: "Study Smarter", icon: "📚", tag: "Exam", desc: "Summaries, quizzes, explainers and revision prompts for students." },
  { title: "Content Creation", icon: "🎬", tag: "Creator", desc: "Generate scripts, hooks, captions, reels and social media ideas." }
];

const categoryIcons = {
  "All": "✨",
  "Coding": "💻",
  "Study": "📚",
  "Resume": "💼",
  "Writing": "✍️",
  "Business": "📈",
  "Productivity": "⏳",
  "Content": "🎬",
  "AI Tools": "🤖"
};

// ===================== STORAGE =====================
let favorites = JSON.parse(localStorage.getItem("pvFavorites")) || [];
let myPrompts = JSON.parse(localStorage.getItem("pvMyPrompts")) || [];
let currentUser = JSON.parse(sessionStorage.getItem("pvCurrentUser")) || null;
let selectedCategory = "All";
let currentTab = "all";

// ===================== ELEMENTS =====================
const authSection = document.getElementById("authSection");
const appSection = document.getElementById("appSection");
const loginBox = document.getElementById("loginBox");
const signupBox = document.getElementById("signupBox");

const promptContainer = document.getElementById("promptContainer");
const myPromptsContainer = document.getElementById("myPromptsContainer");
const trendingContainer = document.getElementById("trendingContainer");

const searchInput = document.getElementById("searchInput");
const suggestionsBox = document.getElementById("suggestionsBox");
const popularityFilter = document.getElementById("popularityFilter");
const sortFilter = document.getElementById("sortFilter");
const categoryButtons = document.getElementById("categoryButtons");
const toast = document.getElementById("toast");

const totalPromptCount = document.getElementById("totalPromptCount");
const favoriteCount = document.getElementById("favoriteCount");
const customCount = document.getElementById("customCount");

// ===================== AUTH =====================
function showSignup() {
  loginBox.classList.add("hidden");
  signupBox.classList.remove("hidden");
}

function showLogin() {
  signupBox.classList.add("hidden");
  loginBox.classList.remove("hidden");
}

document.getElementById("signupForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value.trim();
  const confirmPassword = document.getElementById("signupConfirmPassword").value.trim();

  if (password !== confirmPassword) {
    showToast("Passwords do not match!");
    return;
  }

  if (!isStrongPassword(password)) {
    showToast("Password must be strong: 8+ chars, upper, lower, number, special");
    return;
  }

  try {
    const res = await fetch('http://localhost:8000/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();

    if (res.ok) {
      const user = { name, email };
      sessionStorage.setItem("pvCurrentUser", JSON.stringify(user));
      currentUser = user;
      showToast("Signup successful! Redirecting...");
      setTimeout(() => loadApp(), 900);
    } else {
      showToast(data.message || "Signup failed!");
    }
  } catch (err) {
    console.error('Signup error:', err);
    showToast('Could not register. Check server connection.');
  }
});

document.getElementById("loginForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const name = document.getElementById("loginName").value.trim();
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  try {
    const res = await fetch('http://localhost:8000/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (res.ok) {
      const user = { name, email };
      sessionStorage.setItem("pvCurrentUser", JSON.stringify(user));
      currentUser = user;
      showToast("Login successful! Redirecting...");
      setTimeout(() => loadApp(), 900);
    } else {
      showToast(data.message || "Invalid login details!");
    }
  } catch (err) {
    console.error('Login error:', err);
    showToast('Could not login. Check server connection.');
  }
});

function logoutUser() {
  // Show confirmation dialog
  if (!confirm("Are you sure you want to logout?")) {
    return;
  }

  // Clear user session
  sessionStorage.removeItem("pvCurrentUser");
  currentUser = null;

  // Hide app section and show auth section
  authSection.classList.remove("hidden");
  appSection.classList.add("hidden");

  // Reset any active states
  document.querySelectorAll(".sidebar-links button").forEach(button => button.classList.remove("active"));

  // Show success message
  showToast("Logged out successfully!");

  // Optional: Clear any form data
  document.getElementById("loginForm").reset();
  document.getElementById("signupForm").reset();
}

function loadApp() {
  authSection.classList.add("hidden");
  appSection.classList.remove("hidden");

  if (currentUser) {
    document.getElementById("profileName").textContent = currentUser.name;
    document.getElementById("profileEmail").textContent = currentUser.email;
    document.getElementById("profileAvatar").textContent = currentUser.name.charAt(0).toUpperCase();
  }

  renderTrending();
  renderCategoryButtons();
  renderPrompts();
  renderMyPrompts();
  updateStats();
  applySavedTheme();
}

// ===================== THEME =====================
function isStrongPassword(password) {
  const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
  return strongPasswordRegex.test(password);
}

function toggleTheme() {
  document.body.classList.toggle("light");
  localStorage.setItem("pvTheme", document.body.classList.contains("light") ? "light" : "dark");
  showToast(document.body.classList.contains("light") ? "Light mode enabled ☀️" : "Dark mode enabled 🌙");
}

function applySavedTheme() {
  const savedTheme = localStorage.getItem("pvTheme");
  if (savedTheme === "light") {
    document.body.classList.add("light");
  } else {
    document.body.classList.remove("light");
  }
}

// ===================== TRENDING =====================
function renderTrending() {
  trendingContainer.innerHTML = trendingCategories.map(item => `
    <div class="trend-card">
      <div class="trend-badge">${item.tag}</div>
      <div class="trend-icon">${item.icon}</div>
      <h3 style="margin-bottom: 10px;">${item.title}</h3>
      <p style="color: var(--subtext); line-height: 1.8;">${item.desc}</p>
    </div>
  `).join("");
}

// ===================== CATEGORY BUTTONS =====================
function renderCategoryButtons() {
  const categories = ["All", ...new Set(defaultPrompts.map(prompt => prompt.category))];

  categoryButtons.innerHTML = categories.map(category => `
    <button class="category-btn ${selectedCategory === category ? 'active' : ''}" onclick="setCategory('${category}')">
      ${categoryIcons[category] || "✨"} ${category}
    </button>
  `).join("");
}

function setCategory(category) {
  selectedCategory = category;
  renderCategoryButtons();
  renderPrompts();
}

// ===================== PROMPTS =====================
function getAllPrompts() {
  return [...defaultPrompts, ...myPrompts];
}

function renderPrompts() {
  let data = getAllPrompts();
  const searchValue = searchInput.value.toLowerCase().trim();
  const popularityValue = popularityFilter.value;
  const sortValue = sortFilter.value;

  if (currentTab === "favorites") {
    data = data.filter(prompt => favorites.includes(prompt.title));
  }

  if (currentTab === "mine") {
    data = data.filter(prompt => myPrompts.some(item => item.title === prompt.title));
  }

  data = data.filter(prompt => {
    const matchesCategory = selectedCategory === "All" || prompt.category === selectedCategory;
    const matchesSearch =
      prompt.title.toLowerCase().includes(searchValue) ||
      prompt.description.toLowerCase().includes(searchValue) ||
      prompt.text.toLowerCase().includes(searchValue) ||
      prompt.category.toLowerCase().includes(searchValue);

    const matchesPopularity = popularityValue === "All" || prompt.popularity === popularityValue;

    return matchesCategory && matchesSearch && matchesPopularity;
  });

  if (sortValue === "ratingHigh") {
    data.sort((a, b) => b.rating - a.rating);
  } else if (sortValue === "ratingLow") {
    data.sort((a, b) => a.rating - b.rating);
  } else if (sortValue === "az") {
    data.sort((a, b) => a.title.localeCompare(b.title));
  }

  if (data.length === 0) {
    promptContainer.innerHTML = `<p class="empty-message">No prompts found. Try another search or category.</p>`;
    return;
  }

  promptContainer.innerHTML = data.map(prompt => `
    <div class="prompt-card">
      <div class="prompt-image">${prompt.image}</div>
      <div class="prompt-content">
        <div class="prompt-top">
          <h3>${prompt.title}</h3>
          <button class="favorite-btn ${favorites.includes(prompt.title) ? 'active' : ''}" onclick="toggleFavorite('${escapeSingleQuotes(prompt.title)}')">
            ${favorites.includes(prompt.title) ? '❤️' : '🤍'}
          </button>
        </div>

        <span class="prompt-category">${categoryIcons[prompt.category] || "✨"} ${prompt.category}</span>
        <p class="prompt-desc">${prompt.description}</p>

        <div class="rating-row">
          <span class="stars">${getStars(prompt.rating)} <span style="color: var(--subtext); margin-left: 6px;">${prompt.rating}</span></span>
          <span class="popularity-badge">${prompt.popularity}</span>
        </div>

        <div class="card-buttons">
          <button class="copy-btn" onclick="copyPrompt(\`${escapeBackticks(prompt.text)}\`)">Copy</button>
          <button class="preview-btn" onclick="openModal('${escapeSingleQuotes(prompt.title)}')">Preview</button>
          <button class="save-btn" onclick="savePrompt('${escapeSingleQuotes(prompt.title)}')">Save</button>
        </div>
      </div>
    </div>
  `).join("");
}

function renderMyPrompts() {
  if (myPrompts.length === 0) {
    myPromptsContainer.innerHTML = `<p class="empty-message">You haven't created any custom prompts yet.</p>`;
    return;
  }

  myPromptsContainer.innerHTML = myPrompts.map(prompt => `
    <div class="prompt-card">
      <div class="prompt-image">${prompt.image}</div>
      <div class="prompt-content">
        <div class="prompt-top">
          <h3>${prompt.title}</h3>
          <button class="favorite-btn ${favorites.includes(prompt.title) ? 'active' : ''}" onclick="toggleFavorite('${escapeSingleQuotes(prompt.title)}')">
            ${favorites.includes(prompt.title) ? '❤️' : '🤍'}
          </button>
        </div>

        <span class="prompt-category">${categoryIcons[prompt.category] || "✨"} ${prompt.category}</span>
        <p class="prompt-desc">${prompt.description}</p>

        <div class="rating-row">
          <span class="stars">${getStars(prompt.rating)} <span style="color: var(--subtext); margin-left: 6px;">${prompt.rating}</span></span>
          <span class="popularity-badge">${prompt.popularity}</span>
        </div>

        <div class="card-buttons">
          <button class="copy-btn" onclick="copyPrompt(\`${escapeBackticks(prompt.text)}\`)">Copy</button>
          <button class="preview-btn" onclick="openModal('${escapeSingleQuotes(prompt.title)}')">Preview</button>
          <button class="save-btn" onclick="deleteMyPrompt('${escapeSingleQuotes(prompt.title)}')">Delete</button>
        </div>
      </div>
    </div>
  `).join("");
}

function savePrompt(title) {
  if (!favorites.includes(title)) {
    favorites.push(title);
    localStorage.setItem("pvFavorites", JSON.stringify(favorites));
    renderPrompts();
    renderMyPrompts();
    updateStats();
    showToast("Prompt saved to favorites ❤️");
  } else {
    showToast("Already saved in favorites!");
  }
}

function toggleFavorite(title) {
  if (favorites.includes(title)) {
    favorites = favorites.filter(item => item !== title);
    showToast("Removed from favorites");
  } else {
    favorites.push(title);
    showToast("Added to favorites ❤️");
  }

  localStorage.setItem("pvFavorites", JSON.stringify(favorites));
  renderPrompts();
  renderMyPrompts();
  updateStats();
}

function copyPrompt(text) {
  navigator.clipboard.writeText(text);
  showToast("Prompt copied successfully 📋");
}

function getStars(rating) {
  const fullStars = Math.round(rating);
  return "⭐".repeat(fullStars);
}

// ===================== MODAL =====================
function openModal(title) {
  const prompt = getAllPrompts().find(item => item.title === title);
  if (!prompt) return;

  document.getElementById("modalTitle").textContent = prompt.title;
  document.getElementById("modalCategory").textContent = `${categoryIcons[prompt.category] || "✨"} ${prompt.category}`;
  document.getElementById("modalDescription").textContent = prompt.description;
  document.getElementById("modalText").textContent = prompt.text;
  document.getElementById("modalOverlay").style.display = "flex";
}

function closeModal() {
  document.getElementById("modalOverlay").style.display = "none";
}

window.addEventListener("click", function(e) {
  if (e.target.id === "modalOverlay") {
    closeModal();
  }
});

// ===================== CUSTOM PROMPTS =====================
document.getElementById("customPromptForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const newPrompt = {
    title: document.getElementById("customTitle").value.trim(),
    image: document.getElementById("customImage").value.trim(),
    category: document.getElementById("customCategory").value,
    description: document.getElementById("customDescription").value.trim(),
    text: document.getElementById("customText").value.trim(),
    rating: 4.5,
    popularity: "Medium"
  };

  if (getAllPrompts().some(item => item.title.toLowerCase() === newPrompt.title.toLowerCase())) {
    showToast("Prompt title already exists!");
    return;
  }

  myPrompts.unshift(newPrompt);
  localStorage.setItem("pvMyPrompts", JSON.stringify(myPrompts));

  this.reset();
  renderPrompts();
  renderMyPrompts();
  updateStats();
  showToast("Custom prompt added successfully ✨");
});

function deleteMyPrompt(title) {
  myPrompts = myPrompts.filter(prompt => prompt.title !== title);
  localStorage.setItem("pvMyPrompts", JSON.stringify(myPrompts));
  favorites = favorites.filter(item => item !== title);
  localStorage.setItem("pvFavorites", JSON.stringify(favorites));

  renderPrompts();
  renderMyPrompts();
  updateStats();
  showToast("Custom prompt deleted");
}

// ===================== AI PROMPT GENERATOR =====================
document.getElementById("aiPromptForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const topic = document.getElementById("aiTopic").value.trim();
  const tone = document.getElementById("aiTone").value.trim();
  const goal = document.getElementById("aiGoal").value.trim();

  const generatedPrompt = `Act as an expert ${topic} assistant. Create a ${tone.toLowerCase()} and highly useful response that helps the user achieve this goal: "${goal}". Break the answer into clear steps, include practical examples, and make the response beginner-friendly yet impactful.`;

  document.getElementById("generatedPromptOutput").textContent = generatedPrompt;
  showToast("AI prompt generated 🤖");
});

// ===================== SEARCH SUGGESTIONS =====================
const suggestionKeywords = [
  "resume", "python", "frontend", "react", "email", "study", "business",
  "interview", "instagram", "marketing", "quiz", "notes", "coding", "prompt", "ai tools"
];

searchInput.addEventListener("input", function() {
  const value = this.value.toLowerCase().trim();

  if (!value) {
    suggestionsBox.style.display = "none";
    renderPrompts();
    return;
  }

  const filteredSuggestions = suggestionKeywords.filter(keyword => keyword.includes(value));

  if (filteredSuggestions.length > 0) {
    suggestionsBox.innerHTML = filteredSuggestions.map(item => `<div onclick="applySuggestion('${item}')">${item}</div>`).join("");
    suggestionsBox.style.display = "block";
  } else {
    suggestionsBox.style.display = "none";
  }

  renderPrompts();
});

function applySuggestion(keyword) {
  searchInput.value = keyword;
  suggestionsBox.style.display = "none";
  renderPrompts();
}

document.addEventListener("click", function(e) {
  if (!e.target.closest(".search-box")) {
    suggestionsBox.style.display = "none";
  }
});

popularityFilter.addEventListener("change", renderPrompts);
sortFilter.addEventListener("change", renderPrompts);

// ===================== TABS =====================
document.querySelectorAll(".tab-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    currentTab = button.dataset.tab;
    renderPrompts();
  });
});

// ===================== EXPORT =====================
function exportMyPrompts() {
  if (myPrompts.length === 0) {
    showToast("No custom prompts to export!");
    return;
  }

  let content = "PromptVerse AI - My Custom Prompts\n\n";

  myPrompts.forEach((prompt, index) => {
    content += `${index + 1}. ${prompt.title}\n`;
    content += `Category: ${prompt.category}\n`;
    content += `Description: ${prompt.description}\n`;
    content += `Prompt: ${prompt.text}\n`;
    content += `--------------------------------------\n\n`;
  });

  const blob = new Blob([content], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "my-prompts.txt";
  link.click();

  showToast("Prompts exported successfully 📥");
}

// ===================== STATS =====================
function updateStats() {
  totalPromptCount.textContent = `${getAllPrompts().length}+`;
  favoriteCount.textContent = favorites.length;
  customCount.textContent = myPrompts.length;
}

// ===================== HELPERS =====================
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

function escapeBackticks(text) {
  return text.replace(/`/g, "\\`");
}

function escapeSingleQuotes(text) {
  return text.replace(/'/g, "\\'");
}

function scrollToSection(id, btn) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  document.querySelectorAll(".sidebar-links button").forEach(button => button.classList.remove("active"));
  btn.classList.add("active");

  if (window.innerWidth <= 900) {
    document.getElementById("sidebar").classList.remove("show");
  }
}

function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("show");
}

// ===================== INITIAL LOAD =====================
if (currentUser) {
  loadApp();
} else {
  authSection.classList.remove("hidden");
  appSection.classList.add("hidden");
  applySavedTheme();
}