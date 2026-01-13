const links = document.querySelectorAll("#links a");

links.forEach((a) => {
  a.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelector("#links a.active")?.classList.remove("active");
    a.classList.add("active");
  });
});
