"use strict";
const btnsDay = document.querySelectorAll(".btn-day");
const inputName = document.querySelector(".input-name");
const exerciseForm = document.querySelector(".exercise-form");
const inputSets = document.querySelector(".input-sets");
const exerciseList = document.querySelector(".exercise-list");
const timerClock = document.querySelector(".timer-clock");
const btnTimer = document.querySelector(".btn-timer");

btnsDay.forEach(function (btn) {
  btn.addEventListener("click", function () {
    btnsDay.forEach(function (b) {
      b.classList.remove("active");
    });
    btn.classList.add("active");
  });
});

exerciseForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const exerciseName = inputName.value;
  const exerciseSets = inputSets.value;

  if (exerciseName === "" || exerciseSets === "") {
    alert("لطفاً همه کادرها را پر کنید!");
    return;
  }

const html = `
  <li class="exercise-item" style="display: flex; justify-content: space-between; align-items: center; padding: 10px 15px; background: #222; margin-bottom: 10px; border-radius: 8px; direction: rtl;">
    <span style="color: #fff; font-weight: bold;">${exerciseName}</span>
    <span style="color: #adff2f;">${exerciseSets} ست</span>
  </li>
`;
  exerciseList.insertAdjacentHTML("beforeend", html);
  inputName.value = "";
  inputSets.value = "";
});

let timeLeft = 60;
let timer;

btnTimer.addEventListener("click", function () {
  clearInterval(timer);
  timer = setInterval(function () {
    timeLeft--;

    timerClock.textContent = timeLeft + "s";

    if (timeLeft === 0) {
      clearInterval(timer);
    timeLeft = 60
    }
  }, 1000);
});
