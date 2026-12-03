
// =====================================
// 1. ОТРИМАННЯ ЕЛЕМЕНТІВ
// =====================================

const startButton = document.getElementById("startButton");

const mainSection = document.querySelector("main");
const welcomeSection = document.querySelector(".welcome");
const levelsSection = document.getElementById("levels");

const levelCards = document.querySelectorAll(".level-card");

// Усі рівні
const gameLevels = [
    document.getElementById("gameLevel"),
    document.getElementById("gameLevel2"),
    document.getElementById("gameLevel3"),
    document.getElementById("gameLevel4"),
    document.getElementById("gameLevel5"),
    document.getElementById("gameLevel6"),
    document.getElementById("gameLevel7"),
    document.getElementById("gameLevel8")
];

// Кнопки наступного запитання
const nextButtons = [
    document.getElementById("nextQuestion"),
    document.getElementById("nextQuestion2"),
    document.getElementById("nextQuestion3"),
    document.getElementById("nextQuestion4"),
    document.getElementById("nextQuestion5"),
    document.getElementById("nextQuestion6"),
    document.getElementById("nextQuestion7"),
    document.getElementById("nextQuestion8")
];

// Кнопки повернення
const backButtons = [
    document.getElementById("backToLevels"),
    document.getElementById("backToLevels2"),
    document.getElementById("backToLevels3"),
    document.getElementById("backToLevels4"),
    document.getElementById("backToLevels5"),
    document.getElementById("backToLevels6"),
    document.getElementById("backToLevels7"),
    document.getElementById("backToLevels8")
];

// Тексти запитань
const questionTexts = [
    document.getElementById("questionText"),
    document.getElementById("questionText2"),
    document.getElementById("questionText3"),
    document.getElementById("questionText4"),
    document.getElementById("questionText5"),
    document.getElementById("questionText6"),
    document.getElementById("questionText7"),
    document.getElementById("questionText8")
];

// Номери запитань
const questionNumbers = [
    document.getElementById("questionNumber"),
    document.getElementById("questionNumber2"),
    document.getElementById("questionNumber3"),
    document.getElementById("questionNumber4"),
    document.getElementById("questionNumber5"),
    document.getElementById("questionNumber6"),
    document.getElementById("questionNumber7"),
    document.getElementById("questionNumber8")
];

// Черга гравців
const playerTurns = [
    document.getElementById("playerTurn"),
    document.getElementById("playerTurn2"),
    document.getElementById("playerTurn3"),
    document.getElementById("playerTurn4"),
    document.getElementById("playerTurn5"),
    document.getElementById("playerTurn6"),
    document.getElementById("playerTurn7"),
    document.getElementById("playerTurn8")
];

// Повідомлення про завершення
const completionMessages = [
    document.getElementById("completionMessage"),
    document.getElementById("completionMessage2"),
    document.getElementById("completionMessage3"),
    document.getElementById("completionMessage4"),
    document.getElementById("completionMessage5"),
    document.getElementById("completionMessage6"),
    document.getElementById("completionMessage7"),
    document.getElementById("completionMessage8")
];


// =====================================
// 2. ЗАПИТАННЯ ВСІХ РІВНІВ
// =====================================

const questions = [

    // РІВЕНЬ 1 — ПЕРШИЙ ДОТИК
    [
        "Яке перше враження ти зазвичай справляєш на людей?",
        "Що може миттєво підняти тобі настрій?",
        "Яка дрібниця здатна зробити твій день кращим?",
        "Ти більше любиш слухати чи розповідати?",
        "Яка риса характеру тобі найбільше подобається в людях?",
        "Що ти цінуєш у спілкуванні найбільше?",
        "Яке місце ти називаєш своїм місцем спокою?",
        "Ти легко знаходиш спільну мову з новими людьми?",
        "Яку свою звичку ти вважаєш особливою?",
        "Що тобі хотілося б, щоб люди розуміли про тебе без пояснень?"
    ],

    // РІВЕНЬ 2 — СВОЇ СВІТИ
    [
        "Що для тебе означає бути собою?",
        "Яка подія найбільше вплинула на те, ким ти є зараз?",
        "Що ти найбільше цінуєш у своєму характері?",
        "Яку частину свого життя ти хотів би показувати людям частіше?",
        "Що допомагає тобі відчувати себе на своєму місці?",
        "Яка твоя мрія поки залишається тільки твоєю?",
        "Що ти хотів би змінити у своєму повсякденному житті?",
        "Які спогади завжди викликають у тебе теплі почуття?",
        "У чому ти відчуваєш себе зовсім не таким, як інші?",
        "Що ти хотів би, щоб я краще зрозумів про твій внутрішній світ?"
    ],

    // РІВЕНЬ 3 — НА ОДНІЙ ХВИЛІ
    [
        "Що для тебе означає бути на одній хвилі з людиною?",
        "Як ти розумієш, що можеш довіряти людині?",
        "Що тобі ближче: спонтанні пригоди чи заздалегідь продумані плани?",
        "Яка тема може захопити тебе настільки, що ти говоритимеш про неї годинами?",
        "У чому наші погляди можуть бути схожими?",
        "Що для тебе важливіше: слова чи вчинки?",
        "Як ти зазвичай показуєш людині, що тобі приємне її товариство?",
        "Який ідеальний вечір ти хотів би провести з близькою людиною?",
        "Чи важливо тобі мати спільні інтереси з людиною?",
        "У чому, на твою думку, ми могли б найкраще доповнювати одне одного?"
    ],

    // РІВЕНЬ 4 — БЕЗ ФІЛЬТРІВ
    [
        "Чи легко тобі говорити про те, що тебе турбує?",
        "Що ти зазвичай приховуєш від інших людей?",
        "Чи важко тобі визнавати власні помилки?",
        "Яку правду про себе ти не одразу готовий розповісти?",
        "Що може змусити тебе віддалитися від людини?",
        "Чи часто ти говориш те, що насправді думаєш?",
        "Яку свою рису ти хотів би краще зрозуміти?",
        "Чи легко тобі просити про допомогу?",
        "Що ти найбільше боїшся неправильно показати іншим?",
        "Що для тебе означає бути собою поруч з іншою людиною?"
    ],

    // РІВЕНЬ 5 — МІЖ РЯДКІВ
    [
        "Чи буває так, що ти хочеш щось сказати, але не знаходиш потрібних слів?",
        "Які слова тобі хотілося б почути від близької людини?",
        "Як ти розумієш, що людина справді тебе слухає?",
        "Чи помічаєш ти зміни в настрої людей, навіть коли вони мовчать?",
        "Який жест або погляд може сказати більше, ніж слова?",
        "Чи легко тобі розповідати про свої справжні почуття?",
        "Що ти хотів би, щоб люди помічали в тобі частіше?",
        "Чи є щось, що ти давно хотів комусь сказати?",
        "Як ти розумієш мовчання між двома людьми?",
        "Що, на твою думку, ми ще не встигли дізнатися одне про одного?"
    ],

    // РІВЕНЬ 6 — ТОЧКА ПЕРЕТИНУ
    [
        "У чому ти бачиш найбільшу схожість між нами?",
        "Яке наше спільне захоплення могло б нас зблизити?",
        "Які цінності, на твою думку, у нас однакові?",
        "Що ти хотів би спробувати разом зі мною?",
        "У чому наші відмінності можуть доповнювати одна одну?",
        "Яку спільну традицію ти хотів би створити?",
        "Яка розмова між нами запам'яталася тобі найбільше?",
        "Що, на твою думку, робить наше спілкування особливим?",
        "У чому ми могли б навчитися чогось одне в одного?",
        "Як ти думаєш, що нас об'єднує найбільше?"
    ],

    // РІВЕНЬ 7 — ВІД СЛІВ ДО ДІЙ
    [
        "Який маленький вчинок може показати тобі, що ти важливий для людини?",
        "Як ти зазвичай проявляєш турботу про близьких?",
        "Який спільний досвід ти хотів би пережити?",
        "Що ти готовий зробити заради важливої для тебе людини?",
        "Який жест уваги ти ніколи не забудеш?",
        "Як ти розумієш, що слова людини підтверджуються її вчинками?",
        "Яку приємну несподіванку ти хотів би влаштувати комусь?",
        "Що для тебе означає підтримувати людину не лише словами?",
        "Яку спільну справу нам було б цікаво зробити?",
        "Який вчинок міг би зробити наше спілкування ще теплішим?"
    ],

    // РІВЕНЬ 8 — ДОТИК У РЕАЛЬНОСТІ
    [
        "Який спільний спогад ти хотів би створити разом?",
        "Яке місце ти хотів би відвідати разом зі мною?",
        "Як би ти описав нашу історію трьома словами?",
        "Що нового ти дізнався про мене за час цієї гри?",
        "Яке запитання ти хотів би поставити мені, але раніше не наважувався?",
        "Що з нашого спілкування ти хотів би зберегти надовго?",
        "Яку маленьку традицію ми могли б започаткувати?",
        "Як ти уявляєш наше спілкування через рік?",
        "Що ти хотів би сказати мені після проходження всіх рівнів?",
        "Яким одним словом ти опишеш те, що відчуваєш після цієї гри?"
    ]

];


// =====================================
// 3. СТАН ГРИ
// =====================================

const gameStates = questions.map(function() {

    return {
        currentQuestion: 0,
        currentPlayer: 1,
        finished: false
    };

});


// =====================================
// 4. ЗАВАНТАЖЕННЯ ПРОГРЕСУ
// =====================================

function loadProgress() {

    let savedUnlocked = Number(
        localStorage.getItem("unlockedLevel")
    );

    let savedCompleted;

    try {

        savedCompleted = JSON.parse(
            localStorage.getItem("completedLevels")
        );

    } catch (error) {

        savedCompleted = [];

    }

    if (
        !Number.isInteger(savedUnlocked) ||
        savedUnlocked < 1 ||
        savedUnlocked > 8
    ) {

        savedUnlocked = 1;

    }

    if (!Array.isArray(savedCompleted)) {

        savedCompleted = [];

    }

    savedCompleted = savedCompleted.filter(function(level) {

        return Number.isInteger(level) &&
            level >= 1 &&
            level <= 8;

    });

    return {
        unlocked: savedUnlocked,
        completed: [...new Set(savedCompleted)]
    };

}

const savedProgress = loadProgress();

let unlockedLevel = savedProgress.unlocked;

let completedLevels = savedProgress.completed;


// =====================================
// 5. ЗБЕРЕЖЕННЯ ПРОГРЕСУ
// =====================================

function saveProgress() {

    localStorage.setItem(
        "unlockedLevel",
        String(unlockedLevel)
    );

    localStorage.setItem(
        "completedLevels",
        JSON.stringify(completedLevels)
    );

}


// =====================================
// 6. ОНОВЛЕННЯ МЕНЮ РІВНІВ
// =====================================

function updateLevels() {

    levelCards.forEach(function(card) {

        const level = Number(card.dataset.level);

        card.disabled = level > unlockedLevel;

        const oldStatus = card.querySelector(".level-status");

        if (oldStatus) {

            oldStatus.remove();

        }

        if (completedLevels.includes(level)) {

            const status = document.createElement("span");

            status.className = "level-status";

            status.textContent = "Пройдено ✓";

            card.appendChild(status);

        }

    });

}


// =====================================
// 7. ПРИХОВУВАННЯ ВСІХ РІВНІВ
// =====================================

function hideAllLevels() {

    gameLevels.forEach(function(section) {

        section.style.display = "none";

    });

}


// =====================================
// 8. СКИДАННЯ РІВНЯ
// =====================================

function resetLevel(levelIndex) {

    const state = gameStates[levelIndex];

    state.currentQuestion = 0;
    state.currentPlayer = 1;
    state.finished = false;

    questionTexts[levelIndex].textContent =
        questions[levelIndex][0];

    questionNumbers[levelIndex].textContent =
        "ЗАПИТАННЯ 01 / 10";

    playerTurns[levelIndex].textContent =
        "Зараз відповідає: Гравець 1";

    nextButtons[levelIndex].disabled = false;

    nextButtons[levelIndex].textContent =
        "Наступне запитання";

    completionMessages[levelIndex].style.display =
        "none";

}


// =====================================
// 9. ПОЧАТОК ГРИ
// =====================================

startButton.addEventListener("click", function() {

    // Приховуємо головну сторінку повністю
    mainSection.style.display = "none";

    // Приховуємо всі ігрові рівні
    hideAllLevels();

    // Показуємо меню рівнів
    levelsSection.style.display = "block";

    // Оновлюємо доступні рівні
    updateLevels();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// =====================================
// 10. ВІДКРИТТЯ РІВНІВ
// =====================================

levelCards.forEach(function(card) {

    card.addEventListener("click", function() {

        const level = Number(card.dataset.level);

        if (level > unlockedLevel) {

            return;

        }

        // Ховаємо меню рівнів
        levelsSection.style.display = "none";

        // Ховаємо всі ігрові рівні
        hideAllLevels();

        // Визначаємо номер рівня
        const levelIndex = level - 1;

        // Показуємо вибраний рівень
        gameLevels[levelIndex].style.display = "block";

        // Починаємо рівень із першого запитання
        resetLevel(levelIndex);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});


// =====================================
// 11. НАСТУПНЕ ЗАПИТАННЯ
// =====================================

function nextQuestion(levelIndex) {

    const state = gameStates[levelIndex];

    const levelQuestions = questions[levelIndex];

    if (state.finished) {

        return;

    }

    // Перевіряємо, чи залишилися запитання
    if (state.currentQuestion < levelQuestions.length - 1) {

        // Переходимо до наступного запитання
        state.currentQuestion++;

        // Чергуємо гравців
        state.currentPlayer =
            state.currentPlayer === 1 ? 2 : 1;

        // Змінюємо текст запитання
        questionTexts[levelIndex].textContent =
            levelQuestions[state.currentQuestion];

        // Змінюємо номер запитання
        questionNumbers[levelIndex].textContent =
            "ЗАПИТАННЯ " +
            String(state.currentQuestion + 1).padStart(2, "0") +
            " / 10";

        // Змінюємо гравця
        playerTurns[levelIndex].textContent =
            "Зараз відповідає: Гравець " +
            state.currentPlayer;

        // На десятому запитанні змінюємо текст кнопки
        if (state.currentQuestion === levelQuestions.length - 1) {

            nextButtons[levelIndex].textContent =
                "Завершити рівень";

        }

    } else {

        // Після десятого запитання завершуємо рівень
        finishLevel(levelIndex);

    }

}


// =====================================
// 12. ПІДКЛЮЧЕННЯ КНОПОК ЗАПИТАНЬ
// =====================================

nextButtons.forEach(function(button, index) {

    button.addEventListener("click", function() {

        nextQuestion(index);

    });

});


// =====================================
// 13. ЗАВЕРШЕННЯ РІВНЯ
// =====================================

function finishLevel(levelIndex) {

    const level = levelIndex + 1;

    const state = gameStates[levelIndex];

    if (state.finished) {

        return;

    }

    state.finished = true;

    // Додаємо рівень до списку пройдених
    if (!completedLevels.includes(level)) {

        completedLevels.push(level);

    }

    // Відкриваємо наступний рівень
    unlockedLevel = Math.max(
        unlockedLevel,
        Math.min(level + 1, 8)
    );

    // Зберігаємо прогрес
    saveProgress();

    // Повідомлення після завершення рівнів
    const finishTexts = [

        "Вітаємо! Ви завершили перший рівень. Попереду ще багато цікавого!",

        "Вітаємо! Ви завершили другий рівень. Попереду ще більше відкриттів!",

        "Вітаємо! Ви завершили третій рівень. Попереду нові відкриття!",

        "Вітаємо! Ви завершили четвертий рівень!",

        "Вітаємо! Ви завершили п'ятий рівень!",

        "Вітаємо! Ви завершили шостий рівень!",

        "Вітаємо! Ви завершили сьомий рівень!",

        "Ви завершили всі вісім рівнів гри «Точки дотику»!"

    ];

    // Показуємо повідомлення
    questionTexts[levelIndex].textContent =
        finishTexts[levelIndex];

    questionNumbers[levelIndex].textContent =
        level === 8
            ? "ГРУ ЗАВЕРШЕНО"
            : "РІВЕНЬ ЗАВЕРШЕНО";

    playerTurns[levelIndex].textContent =
        level === 8
            ? "Дякуємо за цю спільну подорож!"
            : "Ви пройшли всі 10 запитань!";

    // Вимикаємо кнопку
    nextButtons[levelIndex].disabled = true;

    nextButtons[levelIndex].textContent =
        level === 8
            ? "Гру завершено"
            : "Рівень завершено";

    // Показуємо блок завершення
    completionMessages[levelIndex].style.display =
        "block";

    // Оновлюємо меню
    updateLevels();

}


// =====================================
// 14. ПОВЕРНЕННЯ ДО МЕНЮ РІВНІВ
// =====================================

function returnToLevels(levelIndex) {

    // Ховаємо відкритий рівень
    gameLevels[levelIndex].style.display = "none";

    // Показуємо меню рівнів
    levelsSection.style.display = "block";

    // Оновлюємо доступні рівні
    updateLevels();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// =====================================
// 15. ПІДКЛЮЧЕННЯ КНОПОК ПОВЕРНЕННЯ
// =====================================

backButtons.forEach(function(button, index) {

    button.addEventListener("click", function() {

        returnToLevels(index);

    });

});


// =====================================
// 16. ПОЧАТКОВЕ НАЛАШТУВАННЯ
// =====================================

// Показуємо головну сторінку
mainSection.style.display = "flex";

// Показуємо початковий екран
welcomeSection.style.display = "block";

// Ховаємо меню рівнів
levelsSection.style.display = "none";

// Ховаємо всі ігрові рівні
hideAllLevels();

// Оновлюємо меню рівнів
updateLevels();
