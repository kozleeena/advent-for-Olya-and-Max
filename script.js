
// =========================
// НАСТРОЙКИ
// =========================

const YEAR = 2026;

// Тестовая дата.
// null — используется настоящая дата.
// Например, 24 — открываются все картины.

const TEST_DAY = null;


// =========================
// ЭЛЕМЕНТЫ СТРАНИЦЫ
// =========================

const paintings = document.querySelectorAll(".painting");

const welcome = document.getElementById("welcome");
const welcomeClose = document.getElementById("welcome-close");


// =========================
// СОХРАНЕНИЕ СОСТОЯНИЯ
// =========================

const STORAGE_KEY = "kozleeena-advent-2026";

let paintingStates = {};

try {
    paintingStates = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "{}"
    );
} catch {
    paintingStates = {};
}

function saveStates() {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(paintingStates)
    );
}


// =========================
// ПРОВЕРКА ДАТЫ
// =========================

function isAvailable(day) {

    if (TEST_DAY !== null) {
        return day <= TEST_DAY;
    }

    const now = new Date();

    const openingDate = new Date(
        YEAR,
        11,
        day,
        0,
        0,
        0
    );

    return now >= openingDate;
}


// =========================
// ТРЯСКА ЗАКРЫТОЙ КАРТИНЫ
// =========================

function shakePainting(painting) {

    painting.classList.remove("shake");

    void painting.offsetWidth;

    painting.classList.add("shake");

    setTimeout(() => {
        painting.classList.remove("shake");
    }, 500);

}


// =========================
// ВОССТАНОВЛЕНИЕ КАРТИН
// =========================

paintings.forEach(painting => {

    const day = Number(painting.dataset.day);

    if (isAvailable(day)) {

        painting.classList.add("available");

        if (paintingStates[day] === "back") {
            painting.classList.add("flipped");
        }

    } else {

        painting.classList.add("locked");

    }

});


// =========================
// НАЖАТИЕ НА КАРТИНУ
// =========================

paintings.forEach(painting => {

    painting.addEventListener("click", event => {

        // Не переворачиваем картину,
        // если нажали на ссылку или кнопку.

        if (event.target.closest("a, button")) {
            return;
        }

        const day = Number(painting.dataset.day);

        // Если дата ещё не наступила.

        if (!isAvailable(day)) {

            shakePainting(painting);

            return;

        }

        // Если картину уже можно открыть.

        painting.classList.remove("locked");
        painting.classList.add("available");

        painting.classList.toggle("flipped");

        // Запоминаем, какой стороной
        // сейчас повёрнута картина.

        paintingStates[day] =
            painting.classList.contains("flipped")
                ? "back"
                : "front";

        saveStates();

    });

});


// =========================
// ПРИВЕТСТВЕННОЕ ОКОШКО
// =========================

const WELCOME_KEY = "kozleeena-welcome-2026";

if (!localStorage.getItem(WELCOME_KEY)) {

    welcome.classList.add("visible");

    document.body.style.overflow = "hidden";

}

welcomeClose.addEventListener("click", () => {

    welcome.classList.remove("visible");

    localStorage.setItem(WELCOME_KEY, "true");

    document.body.style.overflow = "";

});
