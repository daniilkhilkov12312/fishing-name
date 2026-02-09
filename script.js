const planButton = document.querySelector(".nav-btn");
const demoButton = document.querySelector(".ghost");

planButton.addEventListener("click", () => {
  planButton.textContent = "План создан!";
  planButton.classList.add("secondary");
});

demoButton.addEventListener("click", () => {
  demoButton.textContent = "Демо скоро";
});
