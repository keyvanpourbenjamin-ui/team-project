'use strict'
const btn = document.querySelector("button");
const form = document.querySelector("form");
const inppass = document.querySelector(".passInp");
const inpuser = document.querySelector(".userInp");


form.addEventListener("submit",async (e) => {
  e.preventDefault(); 
  try {
    const res = await fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: inpuser.value,
        password: inppass.value,
        expiresInMins: 30, // optional, defaults to 60
      }),
      credentials: "include", // Include cookies (e.g., accessToken) in the request
    });
  } catch (error) {
    console.log(error);
  }})
//   const data = await res.json();
//   targetText.value = data?.trans;


