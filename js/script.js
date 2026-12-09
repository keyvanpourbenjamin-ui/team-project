"use strict";
const secEl = document.querySelector(".slider");
const leftArrow = document.querySelector(".left");
const rightArrow = document.querySelector(".right");
const imgEls = document.querySelectorAll(".slider > img");
let currentIndex = 0;
rightArrow.addEventListener("click", () => {
  imgEls[currentIndex].classList.remove("opacity-100", "visible");
  imgEls[currentIndex].classList.add("opacity-0", "invisible");

  currentIndex++;
  if (currentIndex >= imgEls.length) {
    currentIndex = 0;
  }
  imgEls[currentIndex].classList.remove("opacity-0", "invisible");
  imgEls[currentIndex].classList.add("opacity-100", "visible");
});
leftArrow.addEventListener("click", () => {
  imgEls[currentIndex].classList.remove("opacity-100", "visible");
  imgEls[currentIndex].classList.add("opacity-0", "invisible");
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = imgEls.length - 1;
  }
  imgEls[currentIndex].classList.remove("opacity-0", "invisible");
  imgEls[currentIndex].classList.add("opacity-100", "visible");
});
