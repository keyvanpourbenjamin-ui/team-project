"use strict";
const wishForm = document.querySelector("#wishForm");
const wishInput = document.querySelector("#wishForm>input");
const wishBtn = document.querySelector("#wishForm>button");
const wishList = document.querySelector("#wishList");
let wishes = [];
const renderWishes = () => {
  wishList.innerHTML = wishes.map((wish, index) => {
      return `
            <li class="bg-green-500 p-4 rounded-2xl flex justify-between items-center gap-4 shadow-lg border-4 border-black">
                    <i class="bx bxs-heart text-3xl text-red-600"></i>

                <span class="text-lg font-extrabold text-black break-all">
                    ${wish}
                </span>
            </li>
        `;
    })
    .join("");
};

wishForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const inputValue = wishInput.value.trim();

  if (inputValue === "") {
    return;
  }

  wishes.push(inputValue);

  renderWishes();

  wishInput.value = "";
});
