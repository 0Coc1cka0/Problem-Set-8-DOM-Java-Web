// 1. Переменные и типы данных
let userName = "Данил";
const courseName = "Computer Science";
let userAge = 16;
let isStudent = true;

console.log(typeof userName);   // string
console.log(typeof courseName); // string
console.log(typeof userAge);    // number
console.log(typeof isStudent);  // boolean

// 2. Условия
if (userAge >= 18) {
    console.log("You are an adult student.");
} else {
    console.log("You are under 18.");
}

// 3. Циклы
const topics = ["HTML", "CSS", "JavaScript", "Python", "C"];
for (const topic of topics) {
    console.log(topic);
}

// 4. Функции
function greetUser(name) {
    return "Привет, " + name + "!";
}

function calculateProgress(completed, total) {
    return Math.round((completed / total) * 100);
}

const getCourseStatus = (progress) => {
    if (progress === 100) {
        return "Completed";
    } else {
        return "Progress";
    }
};

// 5. Объект пользователя
const user = {
    name: "Данил",
    surname: "Аникин",
    age: 16,
    course: "Computer Science"
};

// 6. Работа с DOM
const welcomeMessage = document.getElementById("welcomeMessage");
const showButton = document.getElementById("showButton");
const progressButton = document.getElementById("progressButton");
const profileInfo = document.getElementById("profileInfo");

// 7. Обработка событий (кнопка профиля)
showButton.addEventListener("click", () => {
    const fullName = user.surname + " " + user.name;
    welcomeMessage.textContent = greetUser(fullName);
    profileInfo.textContent = "Name: " + fullName + " | Age: " + user.age + " | Course: " + user.course;
});

// Дополнительное задание (кнопка прогресса)
progressButton.addEventListener("click", () => {
    const percent = calculateProgress(3, 5); // Например, изучено 3 темы из 5 (60%)
    const status = getCourseStatus(percent);
    profileInfo.textContent = "Learning Progress: " + percent + "% | Status: " + status;
});
