/* ------------------------------
DARK MODE
------------------------------ */
function toggleDark() {
  document.body.classList.toggle("dark");
}

/* ------------------------------
SEARCH
------------------------------ */
function searchNews() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    let text = card.innerText.toLowerCase();
    card.style.display = text.includes(input) ? "block" : "none";
  });
}

/* ------------------------------
CATEGORY FILTER
------------------------------ */
function filterNews(category) {
  let cards = document.querySelectorAll(".card");
  let buttons = document.querySelectorAll(".categories button");

  buttons.forEach((btn) => btn.classList.remove("active"));
  event.target.classList.add("active");

  cards.forEach((card) => {
    if (category === "all" || card.dataset.category === category) {
      card.style.display = "block";
    } else card.style.display = "none";
  });
}

/* ------------------------------
HERO SLIDER
------------------------------ */
let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide(i) {
  slides.forEach((slide) => slide.classList.remove("active"));
  slides[i].classList.add("active");
}
function nextSlide() {
  index = (index + 1) % slides.length;
  showSlide(index);
}
function prevSlide() {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
}
setInterval(nextSlide, 6000);
