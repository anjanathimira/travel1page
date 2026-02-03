const testimonials = [
  {
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    text: "Working in conjunction with humanitarian aid agencies, we have supported programmes to help alleviate human suffering.",
    author: "Jerry Mouse",
  },
  {
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    text: "This organization has made a real impact by delivering aid efficiently and compassionately.",
    author: "Michael Stone",
  },
  {
    img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    text: "Their commitment to helping communities in crisis is truly inspiring.",
    author: "Sarah Johnson",
  },
];

let index = 0;
let interval;

const slider = document.getElementById("slider");
const img = document.getElementById("img");
const text = document.getElementById("text");
const author = document.getElementById("author");
const dotsContainer = document.getElementById("dots");

/* Create dots */
testimonials.forEach((_, i) => {
  const dot = document.createElement("span");
  dot.classList.add("dot");
  if (i === 0) dot.classList.add("active");

  dot.addEventListener("click", () => {
    index = i;
    showTestimonial(index);
    resetInterval();
  });

  dotsContainer.appendChild(dot);
});

/* Show testimonial with fade */
function showTestimonial(i) {
  slider.classList.remove("active");

  setTimeout(() => {
    img.src = testimonials[i].img;
    text.textContent = testimonials[i].text;
    author.textContent = "– " + testimonials[i].author;

    document.querySelectorAll(".dot").forEach((dot, idx) => {
      dot.classList.toggle("active", idx === i);
    });

    slider.classList.add("active");
  }, 300);
}

/* Auto slide */
function startInterval() {
  interval = setInterval(() => {
    index = (index + 1) % testimonials.length;
    showTestimonial(index);
  }, 4000);
}

function resetInterval() {
  clearInterval(interval);
  startInterval();
}

/* Init */
showTestimonial(index);
startInterval();
