(function () {
  const books = Array.isArray(window.BOOKS) ? window.BOOKS : [];
  const grid = document.getElementById("booksGrid");
  const searchInput = document.getElementById("searchInput");
  const categorySelect = document.getElementById("categorySelect");
  const resultsCount = document.getElementById("resultsCount");

  if (!grid) return;

  function formatPrice(price) {
    if (!price || Number(price) <= 0) return "Tarif à définir";
    return `${Number(price).toLocaleString("fr-FR")} Ar`;
  }

  function populateCategories() {
    if (!categorySelect) return;
    const categories = [...new Set(books.map((b) => b.category).filter(Boolean))].sort();
    categories.forEach((cat) => {
      const option = document.createElement("option");
      option.value = cat;
      option.textContent = cat;
      categorySelect.appendChild(option);
    });
  }

  function renderBooks() {
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const selectedCategory = categorySelect ? categorySelect.value : "all";

    const filtered = books.filter((book) => {
      const matchesCategory = selectedCategory === "all" || book.category === selectedCategory;
      const matchesQuery =
        !query ||
        book.title.toLowerCase().includes(query) ||
        book.category.toLowerCase().includes(query) ||
        book.slug.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    if (resultsCount) {
      resultsCount.textContent = `${filtered.length} formation(s) affichée(s) sur ${books.length}`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `<p>Aucune formation ne correspond à votre recherche.</p>`;
      return;
    }

    grid.innerHTML = filtered
      .map((book) => {
        const coverPath = `assets/covers/${book.slug}.jpg`;
        const detailUrl = `livre.html?slug=${encodeURIComponent(book.slug)}`;
        const buyUrl = book.checkoutUrl && book.checkoutUrl !== "#" ? book.checkoutUrl : detailUrl;

        return `
          <article class="card">
            <div>
              <img
                src="${coverPath}"
                alt="${book.title}"
                class="card-cover"
                onerror="this.style.display='none'"
              />
              <span class="badge">${book.category}</span>
              <h2>${book.title}</h2>
              <p class="price">${formatPrice(book.price)}</p>
            </div>
            <div class="card-actions">
              <a href="${buyUrl}" class="btn btn-primary">Acheter</a>
              <a href="${detailUrl}" class="btn btn-secondary">Détails</a>
            </div>
          </article>
        `;
      })
      .join("");
  }

  populateCategories();
  renderBooks();

  if (searchInput) searchInput.addEventListener("input", renderBooks);
  if (categorySelect) categorySelect.addEventListener("change", renderBooks);
})();
