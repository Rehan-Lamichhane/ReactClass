const container = document.getElementsByClassName("content");
console.log(container);
const card = document.getElementsByClassName("card");
console.log(card);
const title = document.getElementsByTagName("p");
title[0].innerHTML = "<strong> This is a new title added from JavaScript using DOM </strong>";
console.log(title);
const box = document.querySelectorAll(".box");
console.log(box);
const btn = document.querySelector(".btn");
btn.addEventListener("click", () => {
    title[0].style.color = "red";
})