"use strict";
const productsEl = document.querySelector(".products");
(async () => {
  try {
    const res = await fetch("https://fakestoreapi.com/products");
    if (!res.ok) {
      throw new Error("Failed to fetch");
    }
    const data = await res.json();
    data.map((e) => {
      productsEl.innerHTML += `
                <div class="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden p-4">
                    <img 
                        src="${e?.image}" 
                        class="h-52 w-full object-contain mb-4"
                    />
                    <h1 class="text-xl font-bold text-gray-800 mb-3">
                        ${e?.id}
                    </h1>
                    <p class="text-sm text-gray-500 leading-7 line-clamp-3">
                        ${e?.description}
                    </p>
                </div>
            `;
    });
  } catch (error) {
    console.log(error);
  }
})();
