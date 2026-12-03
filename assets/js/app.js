(function () {
  const books = Array.isArray(window.BOOKS) ? window.BOOKS : [];
  const grid = document.getElementById("booksGrid");
  const count = document.getElementById("resultsCount");
  const search = document.getElementById("searchInput");
  const select = document.getElementById("categorySelect");
  const chipsBox = document.getElementById("chips");
  const stack = document.getElementById("heroStack");
  const cats = [...new Set(books.map((b) => b.category))].sort();
  let current = "all";
 
  const hue = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7);
  const price = (p) => (!p || Number(p) <= 0 ? "Tarif à définir" : Number(p).toLocaleString("fr-FR") + " Ar");
  const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
 
  function cover(b) {
    return `<div class="cover" style="--h:${hue(b.category)}">
      <div class="cover-fb"><small>${b.category}</small><b>${b.title}</b></div>
      <img src="assets/covers/${b.slug}.png" alt="Jaquette de ${b.title}" loading="lazy" onerror="this.remove()" /></div>`;
  }
 
  function card(b) {
    const detail = `livre.html?slug=${encodeURIComponent(b.slug)}`;
    const ext = b.checkoutUrl && b.checkoutUrl !== "#";
    const buy = ext ? b.checkoutUrl : detail;
    return `<article class="card" style="--h:${hue(b.category)}">
      <div class="card-top">
        <a href="${detail}" aria-label="Voir ${b.title}">${cover(b)}</a>
        <div><span class="badge">${b.category}</span><h2>${b.title}</h2></div>
      </div>
      <div>
        <div class="card-foot"><span class="price">${price(b.price)}</span></div>
        <div class="card-actions">
          <a class="btn btn-primary" href="${buy}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ""}>Acheter</a>
          <a class="btn btn-secondary" href="${detail}">Détails</a>
        </div></div></article>`;
  }
 
  function render() {
    const q = norm(search.value.trim());
    const list = books.filter((b) =>
      (current === "all" || b.category === current) && (!q || norm(b.title + " " + b.category + " " + b.slug).includes(q)));
    count.textContent = `${list.length} livre${list.length > 1 ? "s" : ""} affiché${list.length > 1 ? "s" : ""} sur ${books.length}`;
    grid.innerHTML = list.length ? list.map(card).join("")
      : `<p class="empty">Aucun livre ne correspond à votre recherche. Essayez un autre mot ou une autre catégorie.</p>`;
  }
 
  function setCat(c) {
    current = c; select.value = c;
    chipsBox.querySelectorAll(".chip").forEach((el) => el.classList.toggle("on", el.dataset.c === c));
    render();
  }
 
  select.innerHTML += cats.map((c) => `<option value="${c}">${c}</option>`).join("");
  chipsBox.innerHTML = ["all", ...cats].map((c) =>
    `<button class="chip${c === "all" ? " on" : ""}" data-c="${c}">${c === "all" ? "Tous" : c}</button>`).join("");
  chipsBox.addEventListener("click", (e) => e.target.dataset.c && setCat(e.target.dataset.c));
  select.addEventListener("change", () => setCat(select.value));
  search.addEventListener("input", render);
 
  document.getElementById("statBooks").textContent = books.length;
  document.getElementById("statCats").textContent = cats.length;
  stack.innerHTML = cats.slice(0, 3).map((c) => cover(books.find((b) => b.category === c))).join("");
  render();
})();
 