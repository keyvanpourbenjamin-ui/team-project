"use strict";
const secEl = document.querySelector(".slider");
const leftArrow = document.querySelector(".left");
const rightArrow = document.querySelector(".right");
const imgEls=document.querySelector(".slider>img")
let currentIndex = 0;
rightArrow.addEventListener("click", () => {
imgEls[currentIndex].classList.remove("active")
  currentIndex ++;
  if (currentIndex >= images.length) {
    currentIndex = 0;
  }
imgEls[currentIndex].classList.add("active")
});
leftArrow.addEventListener("click", () => {
  currentIndex --;
  imgEls[currentIndex].classList.remove("active")
  if (currentIndex < 0) {
    currentIndex = images.length - 1;
  }
  imgEls[currentIndex].classList.add("active")  
});