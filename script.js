// For First Code
const btn = document.getElementById("click", function () {});

// For Second Code
const box = document.getElementById("box");

box.addEventListener("mouseover", () => {
  box.style.background = "yellow";
});
box.addEventListener("mouseout", () => {
  box.style.backgroundColor = "white";
});

// For Third Code
const box = document.getElementById("box");

box.addEventListener("mousemove", () => {
  console.log("Mouse Moving...Box.");
});

// For Fourth Code
const email = document.getElementById("email");

email.addEventListener("focus", () => {
  console.log("input focused");
});
// Or
email.addEventListener("blur", () => {
  console.log("input focused");
});

// Second Input
const input = document.getElementById("input");

input.addEventListener("keydown", (e) => {
  console.log(e.key);
});

// Load Event
window.addEventListener("DOMContentLoaded", () => {});

// Gives Us The Information About Scroll
window.addEventListener("scroll", () => {
  console.log(window.scrollY);
});

// Fifth Code
window.addEventListener("scroll", () => {
  console.log(window.scrollY, "page scroll");
});
