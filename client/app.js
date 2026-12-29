
import { fetchPosts } from "./api.js";

const searchInput = document.querySelector("#search");
const category = document.querySelector("#category");
const sort = document.querySelector("#sort");
const postList = document.querySelector("#post-list");
const errorMessage = document.querySelector("#error-message");
const loadingMessage = document.querySelector("#loading");

let posts = [];

function displayPosts(items) {
  postList.replaceChildren();

  items.forEach(post => {
    const article = document.createElement("article");
    const heading = document.createElement("h3");
    const paragraph = document.createElement("p");

    heading.textContent = post.title;
    paragraph.textContent = post.body;

    article.append(heading, paragraph);
    postList.appendChild(article);
  });

  if (!items.length) {
    postList.textContent = "No matching posts found.";
  }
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

async function loadPosts() {
  loadingMessage.textContent = "Loading posts...";
  errorMessage.textContent = "";

  try {
    posts = await fetchPosts();

    try {
      localStorage.setItem("posts", JSON.stringify(posts));
    } catch {
      console.warn("Cache unavailable");
    }
  } catch {
    errorMessage.textContent = "Unable to load live data.";
    try {
      posts = JSON.parse(localStorage.getItem("posts") || "[]");
      if (!Array.isArray(posts)) posts = [];
    } catch {
      posts = [];
    }
  } finally {
    loadingMessage.textContent = "";
    updateView();
  }
}

searchInput.addEventListener("input", updateView);
category.addEventListener("change", updateView);
sort.addEventListener("change", updateView);

loadPosts();
