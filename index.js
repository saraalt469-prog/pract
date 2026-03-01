"use srict";
// let count = 0;
// const btn = document.querySelector(".btn");

// btn.onclick = () => {
//   count++;
//   btn.textContent = count;

//   if (count % 10 === 0) {
//     btn.style.backgroundColor =
//       btn.style.backgroundColor === "red" ? "blue" : "red";
//   }
// };

let a = document.querySelector(".todoList");
let input = document.querySelector("input");
let form = document.querySelector("form");
let mas = [];
const idea = localStorage.getItem("text");

function load() {
  const save = localStorage.getItem("text");
  if (save) {
    mas = JSON.parse(save);
    render();
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  mas.push(input.value);
  let v = JSON.stringify(mas);
  localStorage.setItem("text", v);
  render();
  input.value = "";
});

function render() {
  a.innerHTML = "";
  mas.forEach((el, index) => {
    let child = document.createElement("p");
    child.classList.add("p");

    let btnChild = document.createElement("button");
    btnChild.textContent = "удалить";
    btnChild.classList.add("btn-text");

    btnChild.addEventListener("click", (e) => {
      e.stopPropagation();
      deleteItem(index);
    });

    child.appendChild(document.createTextNode(el + " "));
    child.appendChild(btnChild);
    a.appendChild(child);
    // child.textContent = el;
  });
}
function deleteItem(index) {
  mas.splice(index, 1);
  localStorage.setItem("text", JSON.stringify(mas));
  render();
}
function del() {
  mas.pop();
  localStorage.setItem("text", JSON.stringify(mas));
  render();
}
function clearAll() {
  mas = [];
  localStorage.clear();
  a.innerHTML = "";
}

let themeBtn = document.querySelector(".theme");
let head = document.querySelector(".head");

if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light-theme");
  a.classList.add("light-theme");
  head.classList.add("light-header");
  themeBtn.textContent = "темная";
}

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  a.classList.toggle("light-theme");
  head.classList.toggle("light-header");

  let isLight = document.body.classList.contains("light-theme");
  localStorage.setItem("theme", isLight ? "light" : "dark");
  themeBtn.textContent = isLight ? "темная" : "светлая";
});

console.log(mas);
load();
