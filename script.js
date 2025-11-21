const text = document.querySelector(".loading-text");

let opacity = 0;
setInterval(() => {
  opacity = opacity >= 1 ? 0 : opacity + 0.1;
  text.style.opacity = opacity;
}, 200);
