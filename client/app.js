
import { fetchPosts } from "./api.js";

const $ = id => document.getElementById(id);

const loginSection = $("login-section");
const dashboard = $("dashboard");
const username = $("username");
const password = $("password");
const loginMessage = $("login-message");

const searchInput = $("search");
const category = $("category");
const sort = $("sort");
const postList = $("post-list");

let posts = [];
let loggedIn = sessionStorage.getItem("loggedIn") === "true";

function savePosts() {
  localStorage.setItem("posts", JSON.stringify(posts));
}

function showDashboard() {
  loginSection.hidden = loggedIn;
  dashboard.hidden = !loggedIn;

  if (loggedIn) {
    loadPosts();
  }
}

$("login-btn").addEventListener("click", () => {
  if (username.value.trim() && password.value.trim()) {
    loggedIn = true;
    sessionStorage.setItem("loggedIn", "true");
    loginMessage.textContent = "Login successful!";
    showDashboard();
  } else {
    loginMessage.textContent = "Enter username and password.";
  }
});

$("logout-btn").addEventListener("click", () => {
  loggedIn = false;
  sessionStorage.removeItem("loggedIn");
  showDashboard();
});

function displayPosts(items) {
  postList.replaceChildren();

  if (!items.length) {
    postList.textContent = "No posts found.";
    return;
  }

  items.forEach(post => {
    const article = document.createElement("article");
    const heading = document.createElement("h3");
    const paragraph = document.createElement("p");
    const editButton = document.createElement("button");
    const deleteButton = document.createElement("button");

    heading.textContent = post.title;
    paragraph.textContent = post.body;

    editButton.textContent = "Edit";
    deleteButton.textContent = "Delete";

    editButton.addEventListener("click", () => {
      const newTitle = prompt("Edit title:", post.title);
      if (newTitle === null || !newTitle.trim()) return;

      const newBody = prompt("Edit description:", post.body);
      if (newBody === null) return;

      posts = posts.map(item =>
        item.id === post.id
          ? { ...item, title: newTitle.trim(), body: newBody.trim() }
          : item
      );

      savePosts();
      updateView();
    });

    deleteButton.addEventListener("click", () => {
      if (confirm("Delete this post?")) {
        posts = posts.filter(item => item.id !== post.id);
        savePosts();
        updateView();
      }
    });

    article.append(heading, paragraph, editButton, deleteButton);
    postList.appendChild(article);
  });
}

function updateView() {
  const query = searchInput.value.toLowerCase();

  let filtered = posts.filter(post =>
    post.title.toLowerCase().includes(query) &&
    (category.value === "all" ||
      String(post.userId) === category.value)
  );

  if (sort.value === "ascending") {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sort.value === "descending") {
    filtered.sort((a, b) => b.title.localeCompare(a.title));
  }

  displayPosts(filtered);
}

$("add-btn").addEventListener("click", () => {
  const title = $("new-title").value.trim();
  const body = $("new-body").value.trim();

  if (!title || !body) {
    alert("Enter both title and description.");
    return;
  }

  posts.unshift({
    id: Date.now(),
    userId: 1,
    title,
    body
  });

  savePosts();

  $("new-title").value = "";
  $("new-body").value = "";

  updateView();
});

async function loadPosts() {
  $("loading").textContent = "Loading posts...";
  $("error-message").textContent = "";

  try {
    const cached = JSON.parse(localStorage.getItem("posts") || "null");

    if (Array.isArray(cached) && cached.length) {
      posts = cached;
    } else {
      posts = await fetchPosts();
      savePosts();
    }
  } catch (error) {
    $("error-message").textContent = "Unable to load posts.";
    try {
      posts = JSON.parse(localStorage.getItem("posts") || "[]");
      if (!Array.isArray(posts)) posts = [];
    } catch {
      posts = [];
    }
  } finally {
    $("loading").textContent = "";
    updateView();
  }
}

searchInput.addEventListener("input", updateView);
category.addEventListener("change", updateView);
sort.addEventListener("change", updateView);

showDashboard();
