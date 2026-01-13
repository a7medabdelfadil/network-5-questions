const search = document.getElementById("search");
const rows = Array.from(document.querySelectorAll("#tbody tr"));

search.addEventListener("input", () => {
  const q = search.value.trim().toLowerCase();

  rows.forEach((row) => {
    const name = row.children[1].textContent.toLowerCase();
    const cat = row.children[2].textContent.toLowerCase();
    row.style.display = name.includes(q) || cat.includes(q) ? "" : "none";
  });
});
