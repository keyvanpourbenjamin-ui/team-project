"use strict"
const productsEl=document.querySelector(".products")
const divEl=document.querySelector(".products>div")
(async(c)=>{
c.preventDefault()
try {
    const res=await fetch("https://fakestoreapi.com/products")
    if(!res.ok){
        throw new Error("failed to fetch")
    }
    const data=await res.json()
    data?.map((e)=>{
        divEl.innerHTML += `
        <img src=${e?.image} class="h-[50%] width-[100%] object-cover"/>
        <h1 class="text-xl font-bold text-gray-800 mb-3">${e?.id}</h1>
        <p class="text-sm text-gray-500 leading-7 line-clamp-3">${e?.description}</p>
        `
    })
} catch (error) {
    console.log(error);
}
})()