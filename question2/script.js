const STORAGE_KEY = "productsStorage";
let productsList = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

document.getElementById("productForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const productItem = {
    name: document.getElementById("pName").value.trim(),
    price: +document.getElementById("pPrice").value,
    status: document.querySelector('input[name="status"]:checked').value,
  };

  productsList.push(productItem);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(productsList));

  alert("Saved!");
  this.reset();
  document.getElementById("newItem").checked = true;
});
