// lement creation
let card = document.querySelector(".container");
let img = document.createElement("img");
let h1 = document.createElement("h1");
let para = document.createElement("p");
// let btn = document.createElement("button");
let checkBox=document.createElement('input')
// ading content
img.setAttribute("src", "./mouse.jpg");
img.setAttribute("alt", "no image Found");
h1.innerText = "Buy THis Product";
para.innerText = "Lorem ipsum dolor sit amet consectetur adipisicing elit";
btn.innerText = "Buy Now";

// adding style
// card.style.border = "solid";
card.style.width = "250px";
card.style.padding = "12px";
img.style.width = "100%";
card.style.background = "skyblue";

btn.style.padding = "12px";
btn.style.border = "none";
btn.style.background = "green";
btn.style.color = "white";
btn.style.borderRadius = "5px";

// adding with parent node
document.body.appendChild(card);
// card.appendChild(img);
card.appendChild(h1);
card.appendChild(para);
card.appendChild(btn);
// document.getElementsById()

fetch("https://jsonplaceholder.typicode.com/todos/")
  .then((response) => response.json())
  .then((json) => console.log(json));
