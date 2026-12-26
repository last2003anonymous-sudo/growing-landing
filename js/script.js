/*
    Правила Бойцовского кода
1. между лабами расстояние 50 отступов

     2. 3 отступа между заданиями
     3. 1 отсута под комментарием под задания и кодом
     4. для частей 3 отступ под задания и 1 отсТуп вниз под задания
     5. отделять каждую лабу комментарием в консоли
     6. над каждым под заданием указать в консоли разделение (1 отступ сплошные тире,2 комментарий с номером под задания)
 */



//    ОТ вас мне нужен: А-Энтузиазм, Б-Талант и самое главное С -токены в Gemini (Gpt и Claude идут нахуй со своими лимитами)
//лаба 8





console.log("=========================================");
console.log("=== ЛАБОРАТОРНАЯ РАБОТА № 8 ===");
console.log("=========================================");



// 2. Создание объекта developer

const developer = {
    name: "Абдулла",
    age:18,
    projectCount: 3,
    monthsLearning: 3,
    isAvailable: true,
    position:'Вайб-Кодинг',
    skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"],
    services: [
        { icon: "◈", title: "Современные лендинги", description: "Современные одностраничные сайты с понятной структурой.", serviceKey: "landing" },
        { icon: "▦", title: "Адаптивная вёрстка", description: "Аккуратные интерфейсы для телефона, планшета и компьютера.", serviceKey: "adaptive" },
        { icon: "⌘", title: "Интерактивность", description: "Кнопки, формы и динамические элементы — скоро на JavaScript", serviceKey: "interactive" }
        ],
};


console.log("-----------------------------------------");
console.log("--- 3. Проверка типов данных ---");
// 3. Проверка типов данных
console.log("typeof name:", typeof developer.name);
console.log("typeof age:", typeof developer.age);
console.log("typeof projectCount:", typeof developer.projectCount);
console.log("typeof isAvailable:", typeof developer.isAvailable);



console.log("-----------------------------------------");
console.log("--- 4. Добавление вложенного объекта contacts ---");
// 4. Добавление вложенного объекта contacts
developer.contacts = {
    email: "student@example.com",
    phone: "+996 676 123 456",
    city: "Бишкек"
};

console.log("Email:", developer.contacts.email);
console.log("Телефон:", developer.contacts.phone);
console.log("Город:", developer.contacts.city);



console.log("-----------------------------------------");
console.log("--- 5. Использование квадратных скобок ---");
// 5. Использование квадратных скобок
console.log("Квадратные скобки (name):", developer["name"]);
console.log("Квадратные скобки (city):", developer["contacts"]["city"]);



// Часть II. Управление свойствами


console.log("-----------------------------------------");
console.log("--- 6. Изменение свойств ---");
// 6. Изменение свойств
console.log("Прежняя профессия:", developer.position);

developer.position = "JavaScript Developer";
developer["projectCount"] = developer["projectCount"] + 1; // 2 + 1 = 3
developer["monthsLearning"] = developer["monthsLearning"] + 2; // 4 + 2 = 6

console.log("Новая профессия:", developer.position);
console.log("Новое кол-во проектов:", developer.projectCount);
console.log("Новое кол-во месяцев:", developer.monthsLearning);



console.log("-----------------------------------------");
console.log("--- 7. Добавление новых свойств ---");
// 7. Добавление новых свойств
developer.status = "Учусь и работаю";
developer.contacts["telegram"] = "@student_demo";

console.log("Статус:", developer.status);
console.log("Telegram:", developer.contacts.telegram);



console.log("-----------------------------------------");
console.log("--- 8. Проверка существования свойств через оператор in ---");
// 8. Проверка существования свойств через оператор in
console.log("'name' in developer:", "nnn" in developer);
console.log("'portfolioUrl' in developer:", "portfolioUrl" in developer);
console.log("'contacts' in developer:", "contacts" in developer);
console.log("'email' in developer.contacts:", "email" in developer.contacts);



console.log("-----------------------------------------");
console.log("--- 9. Сравнение undefined и null ---");
// 9. Сравнение undefined и null
developer.middleName = undefined;
developer.contacts.telegram = null;

console.log("'middleName' in developer:", "middleName" in developer);
console.log("'telegram' in developer.contacts:", "telegram" in developer.contacts);

console.log("middleName === undefined:", true);
console.log("telegram === null:", true);



console.log("-----------------------------------------");
console.log("--- 10. Удаление свойства с помощью delete ---");
// 10. Удаление свойства с помощью delete
developer.tempNote = "Временная заметка";
delete developer.tempNote;

console.log("'tempNote' in developer:", "tempNote" in developer);
console.log("developer.tempNote:", developer.tempNote);



// Часть III. Изменение существующего сайта


// 11. Обновление имени в .hero
const heroNameElement = document.querySelector("#developer-name");
if (heroNameElement) {
    heroNameElement.textContent = "Привет! Я " + developer.name + " 👋";
}

// 12. Обновление профессии в .hero
const heroPositionElement = document.querySelector("#developer-position");
if (heroPositionElement) {
    heroPositionElement.textContent = developer.position;
}

// 13. Вывод города и email в #about
const aboutCityElement = document.querySelector("#developer-city");
if (aboutCityElement) {
    aboutCityElement.innerHTML = '<span class="info-icon">📍</span> Город: ' + developer.contacts.city;
}

const aboutEmailElement = document.querySelector("#developer-email");
if (aboutEmailElement) {
    aboutEmailElement.innerHTML = '<span class="info-icon">✉️</span> Email: ' + developer.contacts.email;
}

// 14. Обновление статистики в #statistics
const statProjectsElement = document.querySelector("#stat-projects");
if (statProjectsElement) {
    statProjectsElement.textContent = developer.projectCount;
}

const statExperienceElement = document.querySelector("#stat-experience");
if (statExperienceElement) {
    statExperienceElement.textContent = developer.monthsLearning;
}

// 15. Отображение статуса доступности
const availabilityElement = document.querySelector("#developer-availability");
if (availabilityElement) {
    const statusText = developer.isAvailable === true ? "Открыт к новым проектам" : "Сейчас не принимаю проекты";
    availabilityElement.innerHTML = '<span class="online-dot"></span> ' + statusText;
}








































/*
console.log("=========================================");
console.log("=== ЛАБОРАТОРНАЯ РАБОТА № 9 ===");
console.log("=========================================");



//Часть I. Массивы и индексы

//Задание 2. Массив developer.skills

//                   0       1         2          3       4
developer.skills= ["HTML", "CSS", "JavaScript", "Git", "Figma",""];
console.log(developer.skills);



//3 задание индекс массива

console.log("-----------------------------------------");
console.log("-----------------3 задание------------------------");

console.log(developer.skills[0]);
console.log(developer.skills[2]);
//console.log(developer.skills[5-1]);
//или же
let last_Skills=developer.skills.length - 1;
console.log(developer.skills[last_Skills]);



//4 задание Изменяем элемент

console.log("-----------------------------------------");
console.log("-----------------4 задание------------------------");


const old_skills = developer.skills[2];
developer.skills[2]="TypeScript"

console.log(developer.skills[2]);
console.log(old_skills);



//Задание 5. length и статистика

document.querySelector("#skills-count").textContent = developer.skills.length;
//Элементы начинаются с 1 а нумерация индексов с 0 епт



//Часть II. Методы и циклы

//Задание 6. Метод push()
console.log("-------------------------------------------------------");
console.log("-----------------6 задание------------------------");

developer.skills.push("React");
console.log(developer.skills.push())
//или же //console.log(developer.skills.push("React")



//Задание 7. Метод pop()
console.log("-------------------------------------------------------");
console.log("-----------------7 задание------------------------");


const removedSkill = developer.skills.pop();  //навыков было 6
document.querySelector("#skills-count").textContent = developer.skills.length;



//Задание 8. Цикл for

let i;
for ( i=0;i < developer.skills.length; i++) {
    console.log(i, developer.skills[i]);
    //i++ если убрать то ляжет гугл
}



//Задание 9. while и for...of
console.log("-------------------------------------------------------");
console.log("-----------------9 задание------------------------");


while(i < developer.skills.length) {
    console.log(developer.skills[i]);
}

//const skill; он не сработает потому что ,в цикле он каждый раз создается уникальным
//а при рождении  мы должны сразу дать значение ,ну или let skill;
for (const skill of developer.skills){
    console.log(skill);
}



//Задание 10. Вывод навыков в DOM

const skill_list= document.querySelector("#skills-list");

if (skill_list) {
    for ( i = 0; i < developer.skills.length; i++) {

  const span = document.createElement("span");
        span.textContent = developer.skills[i];
        span.classList.add("skill");
        skill_list.appendChild(span);
    } }



//Часть III. Массив объектов и карточки

//Задание 11. Массив developer.services
console.log("-------------------------------------------------------");
console.log("-----------------11 задание------------------------");


developer.services = [
    { icon:"◈", title:"Лендинги", description:"Современные одностраничные сайты с понятной структурой."},
    { icon:"▦", title:"Адаптивная вёрстка", description:"Аккуратные интерфейсы для телефона, планшета и компьютера."},
    { icon:"⌘", title:"Интерактивность", description:"Кнопки, формы и динамические элементы — скоро на JavaScript"}
];
//console.log(developer.services[2]['title']) или
console.log(developer.services[2].title)



//Задание 12: Подготовка контейнера сделаоно бла блая

//Задание 14. Четвёртая карточка через push()
developer.services.push({
    icon: "⚙",
    title: "Веб-приложения",
    description: "Разрабатываю интерактивные веб-приложения под ваши задачи."
});
//Задание 13. Создание трёх карточек циклом

const servicesListContainer = document.querySelector("#services-list");

for ( i=0; i < developer.services.length; i++){
    const service = developer.services[i];
    //элемент арктикл
    const card = document.createElement("article");
    card.classList.add("service-card");
    //икона божья
    const iconSpan = document.createElement("span");
    iconSpan.classList.add("service-icon");
    iconSpan.textContent = service.icon;
    //номера
    const numberSpan = document.createElement("span");
    numberSpan.classList.add("card-number");
    numberSpan.textContent = String(i + 1).padStart(2, "0");
    //заголовок
    const titleEl = document.createElement("h3");
    titleEl.textContent = service.title;
    //опис
    const descEl = document.createElement("p");
    descEl.textContent = service.decription;
    //стрела
    const arrowSpan = document.createElement("span");
    arrowSpan.classList.add("card-arrow");
    arrowSpan.textContent = "↗";
    //
    card.appendChild(iconSpan);
    card.appendChild(numberSpan);
    card.appendChild(titleEl);
    card.appendChild(descEl);
    card.appendChild(arrowSpan);
    //
    servicesListContainer.appendChild(card);
}




*/





/*const developer = {
    name: "Абдулла",
    projectCount: 4,
    monthsLearning: 3,
    position:'Вайб-Кодинг',
    skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"],
    services: [
        { icon: "◈", title: "Лендинги", description: "Современные одностраничные сайты с понятной структурой." },
        { icon: "▦", title: "Адаптивная вёрстка", description: "Аккуратные интерфейсы для телефона, планшета и компьютера." },
        { icon: "⌘", title: "Интерактивность", description: "Кнопки, формы и динамические элементы — скоро на JavaScript" }
    ]
};
*/





// =========================================================================
// === ЛАБОРАТОРНАЯ РАБОТА № 10 ===
// =========================================================================
console.log("=========================================");
console.log("=== ЛАБОРАТОРНАЯ РАБОТА № 10 ===");
console.log("=========================================");



// 01. Function Declaration: sayHello()
function carrier_Chickasaw() {
    console.log("Привет, Growing Landing!");}

carrier_Chickasaw();
carrier_Chickasaw();

// 02. Параметр и аргумент: greet(name)
function greet(name) {
    console.log(`Привет, ${name}!`);
}
greet("Абдулла");
greet("Федя");

console.log("-------------------------------------------------------");
console.log("-----------------3 задание------------------------");

// 03. Несколько параметров: calculateTotal()
function calculateTotal(price, quantity) {
    return price * quantity;
}
const total = calculateTotal(500, 3);
console.log(total); // 1500


console.log("-------------------------------------------------------");
console.log("-----------------4 задание------------------------");

// 04. Возврат значения: calculateDiscount()
function calculateDiscount(price, percent) {
    const discount = price * (percent / 100);
    return price - discount;
}
const finalPrice = calculateDiscount(1000, 15);
console.log(finalPrice); // 850

// 05. console.log() против return
console.log("-------------------------------------------------------");
console.log("-----------------5 задание------------------------");

function printNumber() {
    console.log(10);
}

function returnNumber() {
    return 10;
}

const a = printNumber;
const b = returnNumber();
console.log(a); // undefined
console.log(b); // 10



// 06. Область видимости: getDeveloperInfo()
console.log("-------------------------------------------------------");
console.log("-----------------6 задание------------------------");

function getDeveloperInfo() {
    return `Разработчик ${developer.name}`;
}
console.log(getDeveloperInfo());
// console.log(info); // ReferenceError: info is not defined



// 07. Function Expression: getProjectCount
const getProjectCount = function () {
    return developer.projectCount;
};
console.log(getProjectCount());

// 08. Arrow Function: getExperience
const getExperience = () => developer.monthsLearning;
console.log(getExperience());

// 09. Сравнение трёх способов
function first() {
    return "JavaScript";
}

const second = function () {
    return "JavaScript";
};

const third = () => "JavaScript";

console.log(first(), second(), third());
// Function Declaration поднимается (hoisting) и доступна до строки объявления,
// а функции в const нельзя вызвать до инициализации (будет ReferenceError).

// 10. showSkills(skills): массив как аргумент
function showSkills(skills) {
    for (let i = 0; i < skills.length; i++) {
        console.log(skills[i]);
    }
}
showSkills(developer.skills);

// 11. createSkillTag(skill): один HTML-элемент
function createSkillTag(skill) {
    const span = document.createElement("span");
    span.classList.add("skill");
    span.textContent = skill;
    return span;
}

// 12. renderSkills(skills): вывод навыков
function renderSkills(skills) {
    const skillsContainer = document.querySelector("#skills-list");
    if (!skillsContainer) return;

    skillsContainer.replaceChildren();

    for (let i = 0; i   < skills.length; i++) {
        const span = createSkillTag(skills[i]);
        skillsContainer.appendChild(span);
    }
}

// 13.createServiceCard(service, index)

function createServiceCard(service, index) {
    const card = document.createElement("article");
    card.classList.add("service-card");

    const iconSpan = document.createElement("span");
    iconSpan.classList.add("service-icon");
    iconSpan.textContent = service.icon;

    const numberSpan = document.createElement("span");
    numberSpan.classList.add("card-number");
    numberSpan.textContent = String(index + 1).padStart(2, "0");

    const titleEl = document.createElement("h3");
    titleEl.textContent = service.title;

    const descEl = document.createElement("p");
    descEl.textContent = service.description;

    // Задание 14 (Лаба 13): кнопка «Заказать» с data-service
    const orderBtn = document.createElement("button");
    orderBtn.type = "button";
    orderBtn.classList.add("service-order-btn");
    orderBtn.textContent = "Заказать ↗";
    orderBtn.dataset.service = service.serviceKey || "landing";

    card.appendChild(iconSpan);
    card.appendChild(numberSpan);
    card.appendChild(titleEl);
    card.appendChild(descEl);
    card.appendChild(orderBtn);

    return card;
}
// 14. renderServices(services): список карточек
function renderServices(services) {
    const servicesContainer = document.querySelector("#services-list");
    if (!servicesContainer) return;

    servicesContainer.replaceChildren();

    for (let i = 0; i < services.length; i++) {
        const card = createServiceCard(services[i], i);
        servicesContainer.appendChild(card);
    }
}

// 15. Добавляем услугу и проверяем проект
if (developer.services.length === 3) {
    developer.services.push({
        icon: "⚙️",
        title: "Веб-приложения",
        description: "Разрабатываю интерактивные веб-приложения под ваши задачи."
    });
}

renderSkills(developer.skills);
renderServices(developer.services);

renderSkills(developer.skills);
renderServices(developer.services);

if (developer.services.length === 4) {
    developer.services.push({
        icon:' ❤',
        title:'ЛЮБОВЬ',
        description:"шаурму в тандыре"
    });
}

renderSkills(developer.skills);
renderServices(developer.services);


// Проверка повторного вызова без дублей:
developer.services[0].title = "Современные лендинги";
renderServices(developer.services);




document.querySelector("#skills-count").textContent = developer.skills.length;






console.log("=========================================");
console.log("=== ЛАБОРАТОРНАЯ РАБОТА № 11 ===");
console.log("=========================================");
/////////////////////////////////
const blablabla = document.querySelector('#developer-name')
const lyrics = [
    "Ветер с моря дул, ветер с моря дул,",
    "Нагонял беду, нагонял беду",
    "И сказал ты мне, и сказал ты мне,",
    "Что я не приду, что я не приду"
];
let index = 0;

blablabla.addEventListener("click", () => {
    alert(lyrics[index]);
    index = (index + 1) % lyrics.length;
});
/////////////////////////////////





//карим если читаешь, удали папку /system32 она сжирает много оперативки



//задача 2

const theme = document.querySelector('.theme-toggle')
console.log(theme);


//3 задача

/*
theme.addEventListener("click", (ev) => {
    console.log('Тип события :', ev.type);
    console.log('Элемент кнопки :',ev.target);
})
*/


//Задание 04. Переключаем тему

/*

theme.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");

})

*/

//Задание 05. Иконка и aria-атрибуты
//classList.contains("...") задает вопрос и возвращает бугинговове значение.
//Элемент.setAttribute('имяАтрибута', 'значение');

/*
function UpdateTheme () {
    const isdark = document.body.classList.contains("dark-theme");
    theme.textContent = isdark ?"☀" :"☾";
    theme.setAttribute('aria-label',isdark ? "переключить на светлый экран"
                                                              : "переключить на темную тему");
    theme.setAttribute('aria-pressed',String(isdark));}
*/


theme.addEventListener("click",() =>{
    UpdateTheme();
});


//Задание 06. Исследуем FAQ --Задание 07. HTML FAQ и доступность


const questions = document.querySelectorAll(".faq-question")
console.log(questions);

for (const question of questions) {
    console.log(question.textContent.trim()) ;}



//Задание 08. Открываем и закрываем ответ Задание 09. Только один открытый вопрос Задание 10. Значки и aria-expanded

for (const question of questions) {
    //комм скрвается и показывается
    question.addEventListener("click", () => {
        const item = question.closest(".faq-item");
        if(!item) return;
    //запомнили, он отркыт или нэт
    const ISopen = item.classList.contains('active');

    // если открыт – то меняем состояние для слепышар и +
        for (const otherFAQ of questions){
            const otheritem = otherFAQ.closest(".faq-item");
            if(otheritem){
                otheritem.classList.remove('active');
            }
            otherFAQ.setAttribute('aria-expanded','false');
            const othericon = otherFAQ.querySelector('.pluss');
            if(othericon){
                othericon.textContent = '+';
            } }

    //если же он закрыт – то 1 активируем,2 меняем значения для слепых,
    //3 меняем + на, -нужно сначала обратиться к ним, а потом заменить значение на -
            if(!ISopen){
                item.classList.add('active');
                question.setAttribute("aria-expanded", "true");
                const icon = question.querySelector(".pluss");
                if (icon) {
                    icon.textContent = "−";
                }}
})}

//Задание 11. Массив отзывов
const reviews = [
    {text:"Страница ровно собирается на разных экранах, отступы и сетка не разваливаются. Видно, что автор аккуратно работает со структурой и стилями", author:"Даниил Волков", rating:3},
    {text: '«Нравится подход шаг за шагом: база уже собрана чисто, а блоки подготовлены так, чтобы дальше удобно навешивать интерактив на JavaScript»', author:"Алина Ким", rating:4},
    {text:"«Спокойная цветовая гамма, понятная типографика и читаемые карточки. Выглядит как живой черновик будущего портфолио, а не случайный набор блоков»", author:"Тимур Мамытов", rating:5}
]
let firstRating = 0;

//Задание 12. Функция renderSlide()

const review_text = document.querySelector('#review-text');
const review_author = document.querySelector('#review-author');
const review_stars = document.querySelector('.review-stars');
const review_counter = document.querySelector('#review-counter');

function renderSlide(){
    const review = reviews[firstRating]
    review_text.textContent = review.text;
    review_author.textContent = review.author;

    review_stars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);

    const currentNum = String(firstRating + 1).padStart(2, "0");
    const totalNum = String(reviews.length).padStart(2, "0");
    review_counter.textContent = `${currentNum} / ${totalNum}`;
}

renderSlide()

//Задание 13. Функция nextSlide()
function nextSlide(){
    firstRating = (firstRating+1 )%reviews.length;
    renderSlide();
}
const nextslides = document.querySelector('#next-review');
nextslides.addEventListener('click',() =>{nextSlide()})


//Задание 14. Функция prevSlide()

function prevSlide(){
    firstRating = (firstRating - 1 + reviews.length)
    %reviews.length;
    renderSlide();
}
const prevSlides = document.querySelector('#prev-review');
prevSlides.addEventListener('click',() =>{ prevSlide()})




//12 лаба


console.log("=========================================");
console.log("=== ЛАБОРАТОРНАЯ РАБОТА № 12 ===");
console.log("=========================================");

//Задание 01. Массив проектов
const projects = [

    {
        id: 1,
        title: "Pulse Fitness",
        description: "Лендинг фитнес-клуба с расписанием и записью.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 4,
        year: 2024,
        image: " img/Fitness.jpg"
    },
    {
        id: 2,
        title: "Nordic Roasters",
        description: "Промо-страница кофейни и подписки на зерно.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2025,
        image: "img/Roasters.jpg"
    },
    {
        id: 3,
        title: " EcoTrail Map",
        description: "Лендинг пеших маршрутов с интерактивной схемой.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2025,
        image: "img/eco.jpg"
    },
    {
        id: 4,
        title: "SoundWave Fest",
        description: "Сайт музыкального фестиваля с лайнапом и билетами.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 3,
        year: 2023,
        image: "img/fest.jpg"
    },

    // Магазины (4)
    {
        id: 5,
        title: "Keto Pantry",
        description: "Магазин полезных продуктов с фильтрами по составу.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2024,
        image: "img/Keto .jpg "
    },
    {
        id: 6,
        title: "Craft Ceramic",
        description: "Каталог авторской посуды ручной работы.",
        category: "shop",
        technologies: ["HTML", "CSS"],
        rating: 5,
        year: 2024,
        image: "img/Craft.jpg "
    },
    {
        id: 7,
        title: "Urban Gear",
        description: "Интернет-магазин рюкзаков и аксессуаров.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2025,
        image: "img/Gear.jpg "
    },
    {
        id: 8,
        title: "BookShelf Store",
        description: "Книжный магазин с подборками и корзиной.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 3,
        year: 2023,
        image: "img/Store.jpg "
    },

    // Приложения (4)
    {
        id: 9,
        title: "Focus Timer",
        description: "Веб-приложение помидора для учёбы и задач.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript" ],
        rating: 5,
        year: 2025,
        image: "img/Timer.jpg"
    },
    {
        id: 10,
        title: "Budget Note",
        description: "Учёт личных расходов и категорий бюджета.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", ],
        rating: 4,
        year: 2025,
        image: "img/Note.jpg"
    },
    {
        id: 11,
        title: "Habit Tracker",
        description: "Трекер ежедневных привычек со статистикой.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2024,
        image: "img/Tracker.jpg"
    },
    {
        id: 12,
        title: "Quick Notes",
        description: "Приложение быстрых заметок с тегами.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React" ],
        rating: 5,
        year: 2026,
        image: "img/Notes.jpg"
    }
];

//массив из 11 индексов, 12 обектов

//Задание 04. Названия проектов

const PRJCT = projects.map((project) => {
    return project.title;
});

console.log(PRJCT);



//Задание 05. Проект по ID

const Find = projects.find(p => p.id === 3);

console.log(Find);

const nofind = projects.find(p => p.id === -1);

console.log(nofind);

//Задание 06. Проверка технологии

const someReact = projects.some(p => p.technologies.includes("React"))

console.log(someReact);


const project6 = projects.find(p => p.id === 6);

 console.log(project6.technologies.includes("React")); // false



//Задание 07. Создание карточки


function createProjectCard(project) {
    // 1. Внешний контейнер карточки
    const card = document.createElement("article");
    card.classList.add("project-card");

    // 2. Картинка проекта
    const img = document.createElement("img");
    img.src = project.image;
    img.alt = project.title;
    img.classList.add("project-card_image");

    // 3. Тело карточки
    const body = document.createElement("div");
    body.classList.add("project-card_body");

    // 4. Заголовок и описание
    const title = document.createElement("h3");
    title.classList.add("project-card_title");
    title.textContent = project.title;

    const desc = document.createElement("p");
    desc.classList.add("project-card_desc");
    desc.textContent = project.description;

    // 5. Теги технологий из массива project.technologies
    const techList = document.createElement("div");
    techList.classList.add("project-card_techs");

    project.technologies.forEach((tech) => {
        const tag = document.createElement("span");
        tag.classList.add("tech-tag");
        tag.textContent = tech;
        techList.appendChild(tag);
    });

    // 6. Нижняя строка: рейтинг и год
    const footer = document.createElement("div");
    footer.classList.add("project-card_footer");

    const rating = document.createElement("span");
    rating.classList.add("project-card_rating");
    rating.textContent = `★ ${project.rating}`;

    const year = document.createElement("span");
    year.classList.add("project-card_year");
    year.textContent = project.year;

    footer.appendChild(rating);
    footer.appendChild(year);

    // 7. Собираем всё вместе и возвращаем готовую карточку
    body.appendChild(title);
    body.appendChild(desc);
    body.appendChild(techList);
    body.appendChild(footer);

    card.appendChild(img);
    card.appendChild(body);

    return card;
}



 
// Задание 08. Динамический вывод проектов
 function renderProjects(items, cardLimit = 4) {
    const listContainer = document.getElementById("projects-list");

    // Очищаем контейнер перед рендером, чтобы карточки не дублировались
    listContainer.textContent = "";

    // Берём первые cardLimit элементов без изменения исходного массива
    const visibleItems = items.slice(0, cardLimit);

    // Создаём карточку для каждого видимого проекта и добавляем в DOM
    visibleItems.forEach((project) => {
        const card = createProjectCard(project);
        listContainer.appendChild(card);
    });
}


// Задание 09. Фильтрация по категориям

function filterProjects(items, selectedCategory = "all") {
    // Для "all" возвращаем все переданные проекты без фильтрации
    if (selectedCategory === "all") {
        return items;
    }

    // Отбираем только проекты с совпадающей категорией
    return items.filter((project) => project.category === selectedCategory);
}

 // Задание 10. Фильтрация по технологиям

function filterByTechnology(items, selectedTech = "all") {
    // Для "all" не ограничиваем список по технологии
    if (selectedTech === "all") {
        return items;
    }

    // Оставляем проекты, у которых в массиве technologies есть точное совпадение
    return items.filter((project) => project.technologies.includes(selectedTech));
}


// Задание 11. Сортировка проектов

function sortProjects(items, sortMode = "default") {
    // Копируем массив через spread, чтобы не менять порядок в исходном массиве
    const sorted = [...items];

    switch (sortMode) {
        case "name-asc":
            // Сортировка названий от А до Я
            sorted.sort((a, b) => a.title.localeCompare(b.title, "ru"));
            break;

        case "name-desc":
            // Сортировка названий от Я до А
            sorted.sort((a, b) => b.title.localeCompare(a.title, "ru"));
            break;

        case "rating-desc":
            // Сортировка по рейтингу от большего к меньшему
            sorted.sort((a, b) => b.rating - a.rating);
            break;

        case "year-desc":
            // Сортировка по году от новых к старым
            sorted.sort((a, b) => b.year - a.year);
            break;

        case "default":
        default:
            // Сохраняем исходный порядок элементов
            break;
    }

    return sorted;
}
let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;

// Задание 12. Счётчик проектов

function updateCounter(foundCount) {
    const shownCountEl = document.getElementById("shown-count");
    const totalFoundEl = document.getElementById("count");

    // Отображаем не больше найденных проектов и не больше текущего лимита
    const visibleCount = Math.min(foundCount, limit);

    if (shownCountEl) {
        shownCountEl.textContent = visibleCount;
    }
    if (totalFoundEl) {
        totalFoundEl.textContent = foundCount;
    }
}


// Ссылки на элементы управления в DOM
const categoryButtons = document.querySelectorAll(".category");
const techSelect = document.getElementById("tech");
const sortSelect = document.getElementById("sort");
const showMoreBtn = document.getElementById("show-more");


// Задание 13. Кнопка «Показать ещё»

function showMore() {
     limit += 4;
    updateProjects();
}


// Задание 14. Пустое состояние (Empty State)

function updateEmptyState(filteredItems) {
    const emptyStateEl = document.getElementById("empty-state");
    const isEmpty = filteredItems.length === 0;

    // Показываем заглушку только если подходящих проектов не найдено
    if (emptyStateEl) {
        emptyStateEl.classList.toggle("hidden", !isEmpty);
    }

    // Скрываем кнопку «Показать ещё», когда показаны все найденные проекты или их 0
    if (showMoreBtn) {
        const allShown = limit >= filteredItems.length;
        showMoreBtn.classList.toggle("hidden", allShown);
    }
}


// Задание 15. Единое обновление интерфейса

function updateProjects() {
    // 1. Последовательно применяем фильтры и сортировку — каждый этап берёт результат прошлого
    const byCategory = filterProjects(projects, category);
    const byTech = filterByTechnology(byCategory, technology);
    const preparedProjects = sortProjects(byTech, sortBy);

    // 2. Рендерим карточки с учётом limit, обновляем счётчик и Empty State
    renderProjects(preparedProjects, limit);
    updateCounter(preparedProjects.length);
    updateEmptyState(preparedProjects);
}

// Подключаем обработчики событий один раз
categoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        category = btn.dataset.category;
        limit = 4;

        categoryButtons.forEach((item) => {
            item.classList.remove("active", "is-selected");
        });
        btn.classList.add("active", "is-selected");

        updateProjects();
    });
});

if (techSelect) {
    techSelect.addEventListener("change", () => {
        technology = techSelect.value;
        limit = 4;
        updateProjects();
    });
}

if (sortSelect) {
    sortSelect.addEventListener("change", () => {
        sortBy = sortSelect.value;
        limit = 4;
        updateProjects();
    });
}

if (showMoreBtn) {
    showMoreBtn.addEventListener("click", showMore);
}

























// =========================================================================
// === ЛАБОРАТОРНАЯ РАБОТА № 13 ===
// =========================================================================
console.log("=========================================");
console.log("=== ЛАБОРАТОРНАЯ РАБОТА № 13 ===");
console.log("=========================================");


console.log("-----------------------------------------");
console.log("--- 02–05. Поиск по проектам и интеграция ---");

// Состояние поискового запроса
let query = "";

const searchInput = document.getElementById("project-search");
const clearSearchBtn = document.getElementById("clear-search");

// Задание 03 и 04. Поиск по названию, описанию и технологиям
function searchProjects(items, searchQuery = "") {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    if (!normalizedQuery) {
        return items;
    }

    return items.filter((project) =>
        project.title.toLowerCase().includes(normalizedQuery) ||
        project.description.toLowerCase().includes(normalizedQuery) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(normalizedQuery))
    );
}

// Задание 05. Единое обновление проектов (поиск -> категория -> технология -> сортировка)
function updateProjects() {
    const bySearch = searchProjects(projects, query);
    const byCategory = filterProjects(bySearch, category);
    const byTech = filterByTechnology(byCategory, technology);
    const preparedProjects = sortProjects(byTech, sortBy);

    renderProjects(preparedProjects, limit);
    updateCounter(preparedProjects.length);
    updateEmptyState(preparedProjects);
}

// Обработчики поля поиска и кнопки очистки (Задание 02)
if (searchInput) {
    searchInput.addEventListener("input", () => {
        query = searchInput.value;
        limit = 4;

        if (clearSearchBtn) {
            clearSearchBtn.classList.toggle("hidden", query.length === 0);
        }

        updateProjects();
    });
}

if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
        searchInput.value = "";
        query = "";
        limit = 4;
        clearSearchBtn.classList.add("hidden");
        searchInput.focus();
        updateProjects();
    });
}

// Первичный рендер с учётом поиска
updateProjects();


console.log("-----------------------------------------");
console.log("--- 06–13. Форма, маска телефона и валидация ---");

const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("contact-name");
const emailInput = document.getElementById("contact-email");
const phoneInput = document.getElementById("contact-phone");
const serviceSelect = document.getElementById("contact-service");
const messageInput = document.getElementById("contact-message");
const agreementCheckbox = document.getElementById("contact-agreement");

const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const phoneError = document.getElementById("phone-error");
const serviceError = document.getElementById("service-error");
const messageError = document.getElementById("message-error");
const agreementError = document.getElementById("agreement-error");

const messageCounter = document.getElementById("message-counter");
const formFeedback = document.getElementById("form-feedback");

// Регулярные выражения из теории (поддержка кириллицы, латиницы, кыргызских букв ң, ө, ү)
const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

// Вспомогательная функция отображения результата проверки
function showResult(input, errorEl, message) {
    if (errorEl) {
        errorEl.textContent = message;
    }
    if (input) {
        input.classList.toggle("invalid", message !== "");
        input.classList.toggle("valid", message === "");
        input.setAttribute("aria-invalid", String(message !== ""));
    }
    return message === "";
}

// Задание 08. Валидация имени (2–50 символов + nameRe)
function validateName() {
    const value = nameInput.value.trim();

    if (value.length < 2 || value.length > 50) {
        return showResult(nameInput, nameError, "Имя должно содержать от 2 до 50 символов");
    }
    if (!nameRe.test(value)) {
        return showResult(nameInput, nameError, "Допустимы только буквы, пробел и дефис");
    }
    return showResult(nameInput, nameError, "");
}

// Задание 09. Валидация email
function validateEmail() {
    const value = emailInput.value.trim();
    const valid = emailRe.test(value);
    return showResult(emailInput, emailError, valid ? "" : "Введите корректный email (например, name@mail.com)");
}

// Задание 10. Валидация телефона (+996 и 9 цифр)
function validatePhone() {
    const cleanedPhone = phoneInput.value.trim().replace(/[\s()-]/g, "");
    const valid = phoneRe.test(cleanedPhone);
    return showResult(phoneInput, phoneError, valid ? "" : "Введите номер в формате +996 (XXX) XXX-XXX");
}

// Задание 11. Маска ввода телефона (+996 (XXX) XXX-XXX)
if (phoneInput) {
    phoneInput.addEventListener("input", (event) => {
        const raw = phoneInput.value;

        // Если поле полностью очистили — оставляем пустым
        if (raw.trim() === "") {
            phoneInput.value = "";
            return;
        }

        // Оставляем только цифры
        let digits = raw.replace(/\D/g, "");

        // Если пользователь вставил или начал вводить с 996 — отрезаем код страны
        if (digits.startsWith("996")) {
            digits = digits.slice(3);
        }

        // Ограничиваем национальную часть 9 цифрами
        digits = digits.slice(0, 9);

        // Пошагово собираем формат +996 (XXX) XXX-XXX
        let result = digits ? `+996 (${digits.slice(0, 3)}` : "";
        if (digits.length > 3) {
            result += `) ${digits.slice(3, 6)}`;
        }
        if (digits.length > 6) {
            result += `-${digits.slice(6, 9)}`;
        }

        phoneInput.value = result;
    });
}

// Задание 12. Валидация услуги, сообщения, согласия и счётчик символов
function validateService() {
    const valid = serviceSelect.value !== "";
    return showResult(serviceSelect, serviceError, valid ? "" : "Выберите интересующую услугу");
}

function validateMessage() {
    const value = messageInput.value.trim();
    const valid = value.length >= 10 && value.length <= 500;
    return showResult(
        messageInput,
        messageError,
        valid ? "" : "Сообщение должно содержать от 10 до 500 символов"
    );
}

function validateAgreement() {
    const valid = agreementCheckbox.checked;
    return showResult(
        agreementCheckbox,
        agreementError,
        valid ? "" : "Необходимо подтвердить согласие на обработку данных"
    );
}

// Счётчик символов сообщения в реальном времени
if (messageInput && messageCounter) {
    messageInput.addEventListener("input", () => {
        messageCounter.textContent = messageInput.value.length;
    });
}

// Вспомогательная функция сброса стилей валидации после успешной отправки
function clearValidationStyles() {
    const fields = [nameInput, emailInput, phoneInput, serviceSelect, messageInput, agreementCheckbox];
    const errors = [nameError, emailError, phoneError, serviceError, messageError, agreementError];

    fields.forEach((field) => {
        if (field) {
            field.classList.remove("valid", "invalid");
            field.removeAttribute("aria-invalid");
        }
    });

    errors.forEach((err) => {
        if (err) {
            err.textContent = "";
        }
    });
}

// Задание 07 и 13. Обработчик отправки формы
/*
if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        // Вызываем все 6 проверок отдельно, чтобы показать все ошибки сразу
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isPhoneValid = validatePhone();
        const isServiceValid = validateService();
        const isMessageValid = validateMessage();
        const isAgreementValid = validateAgreement();

        const isFormValid =
            isNameValid &&
            isEmailValid &&
            isPhoneValid &&
            isServiceValid &&
            isMessageValid &&
            isAgreementValid;

        if (!isFormValid) {
            if (formFeedback) {
                formFeedback.textContent = "Исправьте ошибки в форме перед отправкой.";
                formFeedback.className = "form-feedback error";
            }
            return;
        }

        // Собираем данные через FormData и Object.fromEntries (Задание 07)
        const formData = new FormData(contactForm);
        const submittedData = Object.fromEntries(formData);
        console.log("Данные формы отправлены (локально):", submittedData);

        if (formFeedback) {
            formFeedback.textContent = `Спасибо, ${submittedData.name}! Заявка принята.`;
            formFeedback.className = "form-feedback success";
        }

        // Очищаем форму, стили и счётчик
        contactForm.reset();
        clearValidationStyles();
        if (messageCounter) {
            messageCounter.textContent = "0";
        }
    });
}
*/

searchProjects()
console.log("-----------------------------------------");
console.log("--- 14. Связь карточек услуг с формой ---");

const servicesContainer = document.getElementById("services-list");

if (servicesContainer) {
    servicesContainer.addEventListener("click", (event) => {
        const orderBtn = event.target.closest(".service-order-btn");
        if (!orderBtn) return;

        const selectedServiceKey = orderBtn.dataset.service;

        if (serviceSelect && selectedServiceKey) {
            serviceSelect.value = selectedServiceKey;
            validateService();
        }

        if (contactForm) {
            contactForm.scrollIntoView({ behavior: "smooth" });
        }

        if (nameInput) {
            nameInput.focus({ preventScroll: true });
        }
    });
}






























// =========================================================================
// === ЛАБОРАТОРНАЯ РАБОТА № 14 ===
// =========================================================================
console.log("=========================================");
console.log("=== ЛАБОРАТОРНАЯ РАБОТА № 14 ===");
console.log("=========================================");

function safeParseJSON(raw, fallback) {
    if (raw === null) return fallback;
    try {
        return JSON.parse(raw);
    } catch {
        return fallback;
    }
}

console.log("-----------------------------------------");
console.log("--- 01. Работа с JSON ---");
const jsonProjects = JSON.stringify(projects);
const restoredProjects = JSON.parse(jsonProjects);
console.log(typeof jsonProjects, restoredProjects.length);

console.log("-----------------------------------------");
console.log("--- 03. Сохранение темы ---");
const themeBtn = document.querySelector(".theme-toggle");
const THEME_KEY = "theme";

function applyTheme(dark) {
    document.body.classList.toggle("dark-theme", dark);
    if (!themeBtn) return;
    themeBtn.textContent = dark ? "☀" : "☾";
    themeBtn.setAttribute("aria-pressed", String(dark));
    themeBtn.setAttribute("aria-label", dark ? "Переключить на светлую тему" : "Переключить на тёмную тему");
}

applyTheme(localStorage.getItem(THEME_KEY) === "dark");

if (themeBtn) {
    themeBtn.addEventListener("click", () => {
        const dark = !document.body.classList.contains("dark-theme");
        applyTheme(dark);
        localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
    });
}

console.log("-----------------------------------------");
console.log("--- 04. Сохранение фильтров ---");
const FILTERS_KEY = "filters";
const savedFilters = safeParseJSON(localStorage.getItem(FILTERS_KEY), {});
const validCategories = ["all", "landing", "shop", "app"];
const validTechs = ["all", "HTML", "CSS", "JavaScript", "React"];
const validSorts = ["default", "name-asc", "name-desc", "rating-desc", "year-desc"];

if (validCategories.includes(savedFilters.category)) category = savedFilters.category;
if (validTechs.includes(savedFilters.technology)) technology = savedFilters.technology;
if (validSorts.includes(savedFilters.sortBy)) sortBy = savedFilters.sortBy;

function saveFilters() {
    localStorage.setItem(FILTERS_KEY, JSON.stringify({ category, technology, sortBy }));
}

function syncFilterControls() {
    categoryButtons.forEach((btn) => {
        const active = btn.dataset.category === category;
        btn.classList.toggle("active", active);
        btn.classList.toggle("is-selected", active);
    });
    if (techSelect) techSelect.value = technology;
    if (sortSelect) sortSelect.value = sortBy;
}

syncFilterControls();

categoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        saveFilters();
    });
});
techSelect?.addEventListener("change", saveFilters);
sortSelect?.addEventListener("change", saveFilters);

console.log("-----------------------------------------");
console.log("--- 05. Сохранение черновика ---");
const DRAFT_KEY = "draft";

function updateMessageCounter() {
    if (messageInput && messageCounter) {
        messageCounter.textContent = String(messageInput.value.length);
    }
}

if (messageInput) {
    messageInput.value = localStorage.getItem(DRAFT_KEY) ?? "";
    updateMessageCounter();
    messageInput.addEventListener("input", () => {
        localStorage.setItem(DRAFT_KEY, messageInput.value);
        updateMessageCounter();
    });
}

console.log("-----------------------------------------");
console.log("--- 06. SessionStorage ---");
const visits = Number(sessionStorage.getItem("visits") ?? 0) + 1;
sessionStorage.setItem("visits", String(visits));
const visitsEl = document.querySelector("#session-visits");
if (visitsEl) visitsEl.textContent = `Визитов во вкладке: ${visits}`;
console.log("Visits in sessionStorage:", visits);

console.log("-----------------------------------------");
console.log("--- 07–08. Избранное и фильтрация ---");
const FAVORITES_KEY = "favorites";
let favorites = safeParseJSON(localStorage.getItem(FAVORITES_KEY), []);
if (!Array.isArray(favorites)) favorites = [];
let onlyFavorites = false;

const favFilterBtn = document.querySelector("#favorites-filter");
const favCountEl = document.querySelector("#favorites-count");

function updateFavoritesCounter() {
    if (favCountEl) favCountEl.textContent = String(favorites.length);
}

function toggleFavorite(id) {
    favorites = favorites.includes(id)
        ? favorites.filter((item) => item !== id)
        : [...favorites, id];
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    updateFavoritesCounter();
    updateProjects();
}

function filterFavorites(items) {
    return onlyFavorites ? items.filter((p) => favorites.includes(p.id)) : items;
}

const baseCreateProjectCard = createProjectCard;
createProjectCard = function (project) {
    const card = baseCreateProjectCard(project);
    const footer = card.querySelector(".project-card_footer") || card;
    const isFav = favorites.includes(project.id);

    const heart = document.createElement("button");
    heart.type = "button";
    heart.className = "fav-btn";
    heart.textContent = isFav ? "♥" : "♡";
    heart.setAttribute("aria-pressed", String(isFav));
    heart.setAttribute("aria-label", "Избранное");
    heart.addEventListener("click", () => toggleFavorite(project.id));

    footer.appendChild(heart);
    return card;
};

// Переопределяем единый рендер с учётом избранного (до счётчиков и renderProjects)
updateProjects = function () {
    const bySearch = searchProjects(projects, query);
    const byCategory = filterProjects(bySearch, category);
    const byTech = filterByTechnology(byCategory, technology);
    const byFav = filterFavorites(byTech);
    const preparedProjects = sortProjects(byFav, sortBy);

    renderProjects(preparedProjects, limit);
    updateCounter(preparedProjects.length);
    updateEmptyState(preparedProjects);
};

if (favFilterBtn) {
    favFilterBtn.addEventListener("click", () => {
        onlyFavorites = !onlyFavorites;
        limit = 4;
        favFilterBtn.setAttribute("aria-pressed", String(onlyFavorites));
        favFilterBtn.classList.toggle("active", onlyFavorites);
        favFilterBtn.classList.toggle("is-selected", onlyFavorites);
        updateProjects();
    });
}

updateFavoritesCounter();
updateProjects();

console.log("-----------------------------------------");
console.log("--- 09–10. Автослайдер и таймер ---");
const slider = document.querySelector("#reviews .review-card") || document.querySelector(".reviews-slider");
let intervalId = null;

function startSlider() {
    if (intervalId !== null) return;
    intervalId = setInterval(nextSlide, 5000);
}

function stopSlider() {
    clearInterval(intervalId);
    intervalId = null;
}

if (slider) {
    slider.addEventListener("mouseenter", stopSlider);
    slider.addEventListener("mouseleave", startSlider);
}
startSlider();

console.log("-----------------------------------------");
console.log("--- 11. Debounce для поиска ---");
function debounce(fn, delay = 300) {
    let timerId;
    return (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
}

const delayedUpdate = debounce(updateProjects, 300);

if (searchInput) {
    // Клонируем узел, чтобы снять старый обработчик из 13-й лабы без дублей
    const freshSearchInput = searchInput.cloneNode(true);
    searchInput.replaceWith(freshSearchInput);

    freshSearchInput.addEventListener("input", () => {
        query = freshSearchInput.value;
        limit = 4;
        if (clearSearchBtn) {
            clearSearchBtn.classList.toggle("hidden", query.length === 0);
        }
        if (query.trim() === "") {
            updateProjects();
        } else {
            delayedUpdate();
        }
    });

    clearSearchBtn?.addEventListener("click", () => {
        freshSearchInput.value = "";
        query = "";
        limit = 4;
        clearSearchBtn.classList.add("hidden");
        freshSearchInput.focus();
        updateProjects();
    });
}

console.log("-----------------------------------------");
console.log("--- 12–14. Promise, async/await и состояния формы ---");
function sendForm(success = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (success) resolve("Заявка принята!");
            else reject(new Error("Ошибка отправки. Попробуйте снова."));
        }, 1500);
    });
}

// Быстрая проверка цепочки then/catch/finally (Задание 12)
sendForm(true)
    .then((msg) => console.log("Promise OK:", msg))
    .catch((err) => console.log("Promise ERR:", err.message))
    .finally(() => console.log("Promise finally (true)"));

const statusEl = document.querySelector("#form-status");
const spinnerEl = statusEl?.querySelector(".spinner");
const statusTextEl = document.querySelector("#status-text");
const sendBtn = document.querySelector("#send-btn");

function setState(type, message = "") {
    if (!statusEl || !statusTextEl || !sendBtn) return;
    statusEl.classList.remove("loading", "success", "error");
    statusEl.classList.add(type);
    statusEl.hidden = false;
                        if (spinnerEl) spinnerEl.hidden = type !== "loading";
                        statusTextEl.textContent = message;
    sendBtn.disabled = type === "loading";
}

function clearValidation() {
    clearValidationStyles();
}

let sending = false;

if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (sending) return;

        const checks = [
            validateName(),
            validateEmail(),
            validatePhone(),
            validateService(),
            validateMessage(),
            validateAgreement()
        ];
        if (!checks.every(Boolean)) return;

        const data = Object.fromEntries(new FormData(contactForm));
        console.log("Payload (локально):", data);

        sending = true;
        setState("loading", "Отправляем...");

        try {
            const result = await sendForm(Math.random() > 0.3);
            contactForm.reset();
            clearValidation();
            updateMessageCounter();
            localStorage.removeItem(DRAFT_KEY);
            setState("success", result);
        } catch (err) {
            setState("error", err.message);
        } finally {
            sending = false;
            if (sendBtn) sendBtn.disabled = false;
        }
    });
}