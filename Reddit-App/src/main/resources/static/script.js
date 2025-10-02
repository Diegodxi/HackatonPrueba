/* ---------- Inicialización y utilidades ---------- */
let posts = [];

function escapeHtml(text) {
  if (text === null || text === undefined) return "";
  return String(text).replace(/[&<>"']/g, (m) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[m]);
}

/* ---------- Renderizar posts ---------- */
function renderPosts() {
  const container = document.getElementById("posts");
  container.innerHTML = "";

  let filteredPosts = posts.filter(post => {
    const matchCategory = currentCategory ? post.category === currentCategory : true;
    const matchSearch = searchQuery
      ? (post.title && post.title.toLowerCase().includes(searchQuery)) ||
        (post.content && post.content.toLowerCase().includes(searchQuery))
      : true;
    return matchCategory && matchSearch;
  });

  filteredPosts.sort((a, b) => (b.votes || 0) - (a.votes || 0));

  filteredPosts.forEach(post => {
    container.innerHTML += `
      <div class="card post-card mb-3">
        <div class="card-body">
          <div class="d-flex justify-content-between">
            <h5>${escapeHtml(post.title)}</h5>
            <span class="badge bg-warning text-dark">${escapeHtml(post.category)}</span>
          </div>
          <p>${escapeHtml(post.content)}</p>
          ${
            post.media
              ? `<div class='mt-2'>
                  <${post.mediaType} src='${post.media}' ${post.mediaType === "video" ? "controls" : ""} style='max-width:100%; border-radius:10px;'></${post.mediaType}>
                 </div>`
              : ""
          }
          <div class="mt-2">
            <button onclick='vote("${post.id}",1)' class="btn btn-sm btn-outline-success">⬆️</button>
            <span id="vote-${post.id}">${post.votes || 0}</span>
            <button onclick='vote("${post.id}",-1)' class="btn btn-sm btn-outline-danger">⬇️</button>
          </div>
        </div>
      </div>
    `;
  });
}

/* ---------- Crear post ---------- */
function createPost() {
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;
  const category = document.getElementById("category").value;
  const file = document.getElementById("media").files[0];

  if (!title || !content || !category) {
    alert("Debes completar título, contenido y categoría");
    return;
  }

  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      sendPost(title, content, category, e.target.result, file.type.startsWith("video") ? "video" : "img");
    };
    reader.readAsDataURL(file);
  } else {
    sendPost(title, content, category, null, null);
  }
}

/* ---------- Enviar post ---------- */
function sendPost(title, content, category, media, mediaType) {
  fetch("/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, content, category, media, mediaType })
  })
  .then(res => res.json())
  .then(post => {
    posts.push(post);
    renderPosts();

    document.getElementById("title").value = "";
    document.getElementById("content").value = "";
    document.getElementById("category").value = "";
    document.getElementById("media").value = "";
  })
  .catch(err => alert("Error al crear post: " + err));
}

/* ---------- Votaciones ---------- */
function vote(postId, value) {
  const idx = posts.findIndex(p => p.id === postId);
  if (idx === -1) return;

  posts[idx].votes = (posts[idx].votes || 0) + value;
  renderPosts();

  const voteSpan = document.getElementById(`vote-${postId}`);
  if (voteSpan) {
    voteSpan.classList.add("vote-animate");
    setTimeout(() => voteSpan.classList.remove("vote-animate"), 400);
  }
}

/* ---------- Modo oscuro ---------- */
function toggleMode() {
  document.body.classList.toggle("dark-mode");
  document.body.classList.toggle("light-mode");
}

/* ---------- Filtros ---------- */
let currentCategory = "";
let searchQuery = "";

document.querySelectorAll(".category-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    currentCategory = btn.dataset.category;
    renderPosts();
    const navModal = bootstrap.Modal.getInstance(document.getElementById("navModal"));
    if (navModal) navModal.hide();
  });
});

document.querySelector("header input").addEventListener("input", (e) => {
  searchQuery = e.target.value.toLowerCase();
  renderPosts();
});

/* ---------- Registro ---------- */
document.getElementById("registerForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const username = document.getElementById("regUser").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPass").value;

  try {
    const response = await fetch("/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password })
    });

    const msg = await response.text();
    alert(msg);

    if (response.ok) {
      this.reset();
      const registerModal = bootstrap.Modal.getInstance(document.getElementById("registerModal"));
      if (registerModal) registerModal.hide();
    }
  } catch (err) {
    alert("Error de conexión con el servidor");
  }
});

/* ---------- Login ---------- */
document.getElementById("loginForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const usernameOrEmail = document.getElementById("user").value;
  const password = document.getElementById("pass").value;

  try {
    const response = await fetch("/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ usernameOrEmail, password })
    });

    const msg = await response.text();
    alert(msg);

    if (response.ok) {
      this.reset();
      const loginModal = bootstrap.Modal.getInstance(document.getElementById("loginModal"));
      if (loginModal) loginModal.hide();
    }
  } catch (err) {
    alert("Error de conexión con el servidor");
  }
});

/* ---------- Cargar posts ---------- */
window.addEventListener("load", () => {
  fetch("/posts")
    .then(res => res.json())
    .then(data => {
      posts = data;
      renderPosts();
    })
    .catch(err => console.error("Error al cargar posts:", err));
});

/* Inicializar posts */
renderPosts();
