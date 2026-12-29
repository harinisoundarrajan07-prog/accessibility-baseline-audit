
import { fetchPosts } from "./api.js";

const searchInput = document.querySelector("#search");
const postList = document.querySelector("#post-list");
const errorMessage = document.querySelector("#error-message");
const loadingMessage = document.querySelector("#loading");

let posts = [];

async function loadPosts() {
  loadingMessage.textContent = "Loading...";
  errorMessage.textContent = "";

  try {
    posts = await fetchPosts();
    localStorage.setItem("posts", JSON.stringify(posts));
    displayPosts(posts);
  } catch (error) {
    errorMessage.textContent = "Unable to load data. Please try again.";

    const savedPosts = localStorage.getItem("posts");
    posts = savedPosts ? JSON.parse(savedPosts) : [];

    displayPosts(posts);
  } finally {
    loadingMessage.textContent = "";
  }
}

function displayPosts(items) {
  postList.innerHTML = "";

  items.forEach(post => {
    const article = document.createElement("article");
    const heading = document.createElement("h3");
    const paragraph = document.createElement("p");

    heading.textContent = post.title;
    paragraph.textContent = post.body;

    article.append(heading, paragraph);
    postList.appendChild(article);
  });
}

searchInput.addEventListener("input", event => {
  const query = event.target.value.toLowerCase();

  const filtered = posts.filter(post =>
    post.title.toLowerCase().includes(query)
  );

  displayPosts(filtered);
});

loadPosts();
