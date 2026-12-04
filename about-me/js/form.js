//===================================
const form = document.querySelector("#registration-form");
const nameInput = document.querySelector("#student-name");
const emaulInput = document.querySelector("#student-email");
const passwordInput = document.querySelector("#student-password");
const result = document.querySelector("#result");


const groupInput = document.querySelector("#student-group");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const email = emaulInput.value.trim();
  const password = passwordInput.value.trim();

  if (name === "") {
    result.textContent = "Введите имя";
    result.className = "error";
    return;
  }

  if (name.length < 2) {
    result.textContent = "Имя слишком короткое";
    result.className = "error";
    return;
  }

  if (name.length > 30) {
    result.textContent = "Имя слишком Длинное";
    result.className = "error";
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    result.textContent = "Неверный email";
    result.className = "error";
    return;
  }

  if (password.length < 6) {
    result.textContent = "Пароль слишком короткий";
    result.className = "error";
    return;
  }

  result.textContent = `Данные проверены. Привет ${name}`;
  result.className = "success";
});

const saveBtn = document.querySelector("#save-name");
const showBtn = document.querySelector("#show-name");
const deleteBtn = document.querySelector("#delete-name");
const savedResult = document.querySelector("#saved-result");

saveBtn.addEventListener("click", function () {
  const name = nameInput.value.trim();

  if (name === "") {
    savedResult.textContent = "Сначала введи имя";
    return;
  }

  localStorage.setItem("studentName", name);
  savedResult.textContent = "Имя Сохранено";
});

showBtn.addEventListener("click", function () {
  const name = localStorage.getItem("studentName");

  if (name === null) {
    savedResult.textContent = "имя не сохранено";
  } else {
    savedResult.textContent = "Ваше имя " + name;
  }
});

deleteBtn.addEventListener("click", function () {
  localStorage.removeItem("studentName");
  savedResult.textContent = "Имя удалено";
});


//==============================================================
//группа

const saveBtnGroup = document.querySelector("#save-group");
const showBtnGroup = document.querySelector("#show-group");
const deleteBtnGroup = document.querySelector("#delete-group");
const savedResultGroup = document.querySelector("#saved-result-group");

saveBtnGroup.addEventListener("click", function () {
  const group = groupInput.value.trim();

  if (group === "") {
    savedResultGroup.textContent = "Сначала введи группу";
    return;
  }

  localStorage.setItem("student-group", group);
  savedResultGroup.textContent = "группа Сохранено";
});

showBtnGroup.addEventListener("click", function () {
  const group = localStorage.getItem("student-group");

  if (group === null) {
    savedResultGroup.textContent = "группа не сохранено";
  } else {
    savedResultGroup.textContent = "Ваша группа " + group;
  }
});

deleteBtnGroup.addEventListener("click", function () {
  localStorage.removeItem("student-group");
  savedResultGroup.textContent = "Группа удалена";
});

//=======================================


const themeBtn = document.querySelector("#theme-btn");
const theme = localStorage.getItem("theme");
const themeSost = document.querySelector('#team');

if (theme === 'dark') {

  document.body.classList.add("dark");
}

themeBtn.addEventListener("click", function () {

  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    themeSost.textContent = 'Темная тема';
  } else {
    localStorage.setItem("theme", "light");
    themeSost.textContent = 'Светаля тема';
  }
});


//=============================================
const languageInput = document.querySelector('#language');

const saveBtnlanguage = document.querySelector("#save-language");
const showBtnlanguage = document.querySelector("#show-language");
const deleteBtnlanguage = document.querySelector("#delete-language");
const savedResultlanguage = document.querySelector("#language-result");

saveBtnlanguage.addEventListener("click", function () {
  const language = languageInput.value.trim();

  if (language === "") {
    savedResultlanguage.textContent = "Сначала введи язык";
    return;
  }

  localStorage.setItem("language", language);
  savedResultlanguage.textContent = "Язык сохранен";
});

showBtnlanguage.addEventListener("click", function () {
  const language = localStorage.getItem("language");

  if (language === null) {
    savedResultlanguage.textContent = "язык не сохранен";
  } else {
    savedResultlanguage.textContent = "Ваш язык " + language;
  }
});

deleteBtnlanguage.addEventListener("click", function () {
  localStorage.removeItem("language");
  savedResultlanguage.textContent = "Язык удален";
});