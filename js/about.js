
'use strict'

//1 задание
console.log("Growing Landing: JS подключен");
const  studentName = "АБдулла";
const profession="web разработчик";
const city="Бишкек";
let myage=18;
let isctuden=true;
const text = "Я изучаю веб-разработку и создаю современные веб-сайты. Интересуюсь фронтенд-разработкой, дизайном и новыми технологиями.";

console.log(studentName);
console.log(profession);
console.log(city);
console.log(myage);
console.log(text);
console.log(isctuden);

document.querySelector("#studentName").textContent=studentName;
document.querySelector("#professorial").textContent=profession;
document.querySelector("#mycity").textContent=city;
document.querySelector("#mysage").textContent=myage;
document.querySelector("#text").textContent=text;


//2 задание моя статистика
console.log("--- Задание 2: Статистика и вычисления ---");

let finishPrj=4;
let NopefinishPrj=3;
let StudyMouths=3;
let AllPrj=finishPrj+NopefinishPrj;
let MediumMouths = (finishPrj / StudyMouths).toFixed(1);

document.getElementById("all_prj").textContent=AllPrj;
document.getElementById("finish_prj").textContent=finishPrj;
document.getElementById("medium_prj").textContent=MediumMouths;
document.getElementById("Mouth").textContent=StudyMouths;

console.log("Всего проектов=",AllPrj);
console.log("Завершено Проектов=",finishPrj);
console.log("В среднем=",MediumMouths);
let delenia = finishPrj % 2;
console.log("Остаток при делении проектов на 2:",delenia);


console.log("-----------------------------------------");
console.log("--- Задание 3: Информация обо мне ---");

let myName = "Абдулла";
let myProfession = "веб-разработчиксс";
let myCity = "Бишкек";
let myAge = 18;
let isStudent = "Да";

let nameLength = myName.length;
console.log("Длина имени:", nameLength);

let nameUpper = myName.toUpperCase();
let profLower = myProfession.toLowerCase();

console.log("Имя (верхний регистр):", nameUpper);
console.log("Профессия (нижний регистр):", profLower);

let sentenceTemplate = `Привет! Меня зовут ${myName}. Я изучаю ${myProfession} и создаю современные сайты.`;
console.log("Шаблонная строка:", sentenceTemplate);

let oldText = document.getElementById("opisanya").textContent;
console.log("Текст до изменения:", oldText);

document.getElementById("name").textContent = myName;
document.getElementById("table_professia").textContent = profLower;
document.getElementById("city").textContent = myCity;
document.getElementById("age").textContent = myAge + " лет";
document.getElementById("ctudent").textContent = isStudent;
document.getElementById("opisanya").textContent = sentenceTemplate;


console.log("-----------------------------------------");
console.log("--- Задание 4: Проверка типов и диагностика ---");

let checkName = "Абдуллаиз";
let checkAge = 20;
let checkStatus = true;

console.log("typeof имени:", typeof checkName);
console.log("typeof возраста:", typeof checkAge);
console.log("typeof статуса:", typeof checkStatus);

console.log("'5' + 2:", "5" + 2);

console.log("Number('5') + 2:", Number("5") + 2);


console.log("Number('Привет'):", Number("Привет"));
























/*-----------------------------7 лаба--------------------------------------------------*/
//1 задача
let projectsCount = 5;
let age = 18;
let experience = 8;

let devLevel = "";
let ageStatus = "";
let juniorStatus = "";


if (projectsCount < 0) {
    devLevel = "Ошибка: отрицательное количество проектов!";
} else if (projectsCount === 0) {
    devLevel = "Нет проектов";
} else if (projectsCount <= 2) {
    devLevel = "Новичок";
} else if (projectsCount <= 5) {
    devLevel = "Начинающий разработчик";
} else if (projectsCount <= 10) {
    devLevel = "Продвинутый разработчик";
} else {
    devLevel = "Опытный разработчик";}

if (age >= 18) {
    ageStatus = "Совершеннолетний";
} else if (age <=10 && age >=17) {
    ageStatus = "Несовершеннолетний";
}else{
    ageStatus = 'Молокосос';}

if (age >= 18 && experience >= 6 && projectsCount >= 3) {
    juniorStatus = "Senior";
} else if (age >= 18 && experience  <=3&& experience>=1 && projectsCount >= 4) {
    juniorStatus = "Junior";
} else{
    juniorStatus = 'MIDL';
}


document.querySelector("#devLevel").textContent = devLevel;
document.querySelector("#ageStatus").textContent = ageStatus;
document.querySelector("#juniorStatus").textContent = juniorStatus;


//2 подзадание

let userRole = "student";  //teacher user   student
let isRegistered = true;  //false
let basePrice = 7500;

let accessMessage = "";
let ifmessage = "нищета";
let discountPercent = 0;
let discountSum = 0;
let finalPrice = 0;


if (basePrice < 0) {
    accessMessage = "немаэ такой статiс";
} else {
    if (isRegistered && age >= 18 && (userRole === "student" || userRole === "teacher" || userRole === "user    ")) {
        accessMessage = "Доступ разрешён";

        if (userRole === "student") {
            discountPercent = 30;
        } else if (userRole === "teacher") { //агай а вы любите шоколад?
            discountPercent = 50;
        }else if (userRole === "user") {
            discountPercent = 0;}


        discountSum = (basePrice * discountPercent) / 100;
        finalPrice = basePrice - discountSum;

    } else {
        accessMessage = "Доступ запрещён"; }
}
document.querySelector("#accessStatus").textContent = accessMessage;

if (basePrice >= 0) {
    document.querySelector("#priceInfo").textContent =
        `Цена: ${basePrice} сом | Скидка: ${discountPercent}% (${discountSum} сом) | Итого: ${finalPrice} сом`;
} else {
    document.querySelector("#priceInfo").textContent = ifmessage;

}


//3 подзадание

let selectedType = document.querySelector("#projectType").value;//я вот люблю двойную запеченнуб шаурму с 2 порцие сыра

let catName = "";
let catDesc = "";
let catExample = "";

switch (selectedType) {
    case "web":
        catName = "Веб-сайт";
        catDesc = "Многостраничный сайт или портал";
        catExample = "Интернет-магазин";
        break;
    case "mobile":
        catName = "Мобильное приложение";
        catDesc = "Программа для смартфонов";
        catExample = "Приложение доставки";
        break;
    case "game":
        catName = "Игра";
        catDesc = "Интерактивный 2D/3D проект";
        catExample = "2D-платформер";
        break;
    case "design":
        catName = "UX/UI дизайн";
        catDesc = "Проектирование интерфейсов";
        catExample = "Макет в Figma";
        break;
    case "other":
        catName = "Другое";
        catDesc = "Собственная разработка";
        catExample = "Свой проект";
        break;
    default:
        catName = "Категория не найдена";
        catDesc = "Неизвестный тип";
        catExample = "---";
        break;
}

document.querySelector("").textContent = catName;
document.querySelector("#categoryDesc").textContent = catDesc;
document.querySelector("#categoryExample").textContent = catExample;


let projectStatus = (projectsCount > 0) ? "Завершён" : "В разработке";

document.querySelector("#sumNameAge").textContent = `Абдулла, ${age} лет (${ageStatus})`;
document.querySelector("#sumDevLevel").textContent = `${projectsCount} проектов (${devLevel}), ${experience} мес.`;
document.querySelector("#sumCategory").textContent = catName;
document.querySelector("#sumPrice").textContent = `${finalPrice} сом`;

// Статус проекта и его цвет
let statusElement = document.querySelector("#projectStatusText");
statusElement.textContent = projectStatus;
statusElement.className = (projectsCount > 0) ? "badge-success" : "badge-error";





