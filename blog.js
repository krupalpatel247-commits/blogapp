// Renders all posts on the Blog page and wires up search + category filters
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.querySelector("[data-post-grid]");
  const searchInput = document.querySelector("[data-search]");
  const chipRow = document.querySelector("[data-chips]");
  const noResults = document.querySelector("[data-no-results]");
  const countEl = document.querySelector("[data-count]");
  if (!grid) return;

  let activeCategory = "All";
  let query = "";

  function render() {
    const filtered = POSTS.filter((post) => {
      const matchesCategory = activeCategory === "All" || post.category === activeCategory;
      const matchesQuery =
        query === "" ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    grid.innerHTML = filtered.map(postCardHTML).join("");
    noResults.classList.toggle("show", filtered.length === 0);
    if (countEl) {
      countEl.textContent = `${filtered.length} post${filtered.length === 1 ? "" : "s"}`;
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      query = e.target.value.trim().toLowerCase();
      render();
    });
  }

  if (chipRow) {
    chipRow.addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      chipRow.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      activeCategory = chip.dataset.category;
      render();
    });
  }

  // Support links like blog.html#category=Wildlife from the home page
  const hashMatch = decodeURIComponent(window.location.hash).match(/category=([^&]+)/);
  if (hashMatch && chipRow) {
    const target = chipRow.querySelector(`.chip[data-category="${hashMatch[1]}"]`);
    if (target) {
      chipRow.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
      target.classList.add("active");
      activeCategory = hashMatch[1];
    }
  }

  render();
});
