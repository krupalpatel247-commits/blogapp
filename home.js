// Renders the featured post + recent posts grid on the Home page
document.addEventListener("DOMContentLoaded", () => {
  const featuredMount = document.querySelector("[data-featured]");
  const recentMount = document.querySelector("[data-recent]");
  if (!featuredMount || !recentMount) return;

  const [featured, ...rest] = POSTS;
  const recent = rest.slice(0, 3);

  featuredMount.innerHTML = `
    <article class="post-featured">
      <div class="thumb"><img src="${featured.image}" alt="${featured.title}" loading="lazy"></div>
      <div class="post-body">
        <span class="post-tag">${featured.category}</span>
        <h2>${featured.title}</h2>
        <p class="post-excerpt">${featured.excerpt}</p>
        <div class="post-meta">
          <span>${formatDate(featured.date)}</span>
          <span>${featured.readTime} read</span>
        </div>
        <div style="margin-top:20px;">
          <a class="btn btn-primary" href="blog.html">Read on the blog</a>
        </div>
      </div>
    </article>
  `;

  recentMount.innerHTML = recent.map(postCardHTML).join("");
});

function postCardHTML(post) {
  return `
    <article class="post-card">
      <div class="thumb"><img src="${post.image}" alt="${post.title}" loading="lazy"></div>
      <div class="post-body">
        <span class="post-tag">${post.category}</span>
        <h3>${post.title}</h3>
        <p class="post-excerpt">${post.excerpt}</p>
        <div class="post-meta">
          <span>${formatDate(post.date)}</span>
          <span>${post.readTime} read</span>
        </div>
      </div>
    </article>
  `;
}
