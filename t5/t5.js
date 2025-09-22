document.querySelectorAll(".avaa-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const content = btn.closest(".item-content");
    content.classList.toggle("expanded");

    if (content.classList.contains("expanded")) {
      btn.textContent = "Näytä vähemmän";
    } else {
      btn.textContent = "Näytä lisää";
    }
  });
});
