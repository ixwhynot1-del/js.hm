const toggleBtn = document.getElementById("toggle-btn");
const toggleBlock = document.getElementById("toggleBlock");

function toggleDiv() {
  toggleBlock.classList.toggle("hidden");
}

toggleBtn.addEventListener("click", toggleDiv);

const plusBtn = document.getElementById("plusBtn");
const minusBtn = document.getElementById("minusBtn");
const countEl = document.getElementById("COUNT");

let count = 0;

function updateCounter() {
  countEl.textContent = count;
}

function increase() {
  count = count + 1;
  updateCounter();
}

function decrease() {
  count = count - 1;
  updateCounter();
}

plusBtn.addEventListener("click", increase);
minusBtn.addEventListener("click", decrease);
updateCounter();

const textBtn = document.getElementById("textBtn");
const vibralText = document.getElementById("vibralText");

function changeText(text) {
    vibralText.textContent = text;
}

function onTextBtnClick(){
    changeText("Текст поменялся из-за функции");
}

textBtn.addEventListener("click",onTextBtnClick);