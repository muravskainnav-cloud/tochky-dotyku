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
        "Яку річ ти купив(-ла) б просто зараз, якби гроші не мали значення?",
        "Який фільм або серіал ти можеш передивлятися безліч разів?",
        "Ти більше любиш спонтанність чи чіткі плани?",
        "Яке місце ти хотів(-ла) б відвідати найбільше?",
        "Яка дрібниця здатна миттєво покращити тобі настрій?",
        "Який твій улюблений сезон року і чому саме він?",
        "Якби можна було на один день помінятися життям із будь-якою людиною, кого б ти обрав(-ла)?",
        "Що тебе більше приваблює: загадковість людини чи її відкритість?",
        "Чи може сильна симпатія виникнути до людини, яку ти майже не знаєш?",
        "Яка риса характеру здається тобі привабливішою за зовнішність?"
    ],

    // РІВЕНЬ 2 — СВОЇ СВІТИ
    [
        "Який твій найсмішніший спогад із дитинства?",
        "Яку найбільш крінжову ситуацію ти пережив(-ла) у школі?",
        "Ким ти хотів би стати в дитинстві?",
        "За яку витівку тобі найбільше діставалося від батьків?",
        "Який дитячий спогад ти зараз згадуєш із посмішкою?",
        "В скільки років ти перший раз поцілувався(-лась)?",
        "Який твій улюблений мультфільм та головний герой?",
        "Чи була в тебе дитяча закоханість? Яка це була історія?",
        "Якби ти міг(-могла) повернутися в один день свого дитинства, який би обрав(-ла)?",
        "Яка домашня традиція або сімейний момент із дитинства тобі найдорожчий?"
    ],

    // РІВЕНЬ 3 — НА ОДНІЙ ХВИЛІ
    [
        "Яка риса характеру в собі тобі найбільше подобається?",
        "Що тебе найбільше дратує в інших людях?",
        "Ти легко визнаєш власні помилки?",
        "Як ти поводишся, коли ображаєшся?",
        "Ти більше керуєшся логікою чи емоціями?",
        "Що може змусити тебе миттєво змінити думку про людину?",
        "Як ти показуєш/проявляєш свою ревність?",
        "Чи часто ти приховуєш справжні емоції?",
        "Яка риса в людині змушує тебе захотіти спілкуватися з нею більше?",
        "Що для тебе означає відчуття безпеки поряд з іншою людиною?"
    ],

    // РІВЕНЬ 4 — БЕЗ ФІЛЬТРІВ
    [
        "Що для тебе є зрадою, навіть якщо інші вважають це дрібницею?",
        "Чи можеш ти пробачити людину, яка одного разу сильно тебе підвела?",
        "Що для тебе важливіше: чесність чи спокій?",
        "Чи бувало, що ти підтримував(-ла) спілкування з людиною лише через страх її втратити?",
        "Що ти ніколи не зможеш прийняти у стосунках?",
        "Чи вважаєш ти ревнощі проявом любові?",
        "Тобі легше говорити про свої почуття чи приховувати їх?",
        "Чи дав(-ла) б ти людині другий шанс після брехні?",
        "Що змушує тебе віддалятися від близьких людей?",
        "Чи є щось, про що ти давно хотів(-ла) комусь сказати, але не наважувався(-лася)?"
    ],

    // РІВЕНЬ 5 — МІЖ РЯДКІВ
    [
        "Де ти бачиш себе через п'ять років?",
        "У якій країні ти хотів(-ла) б пожити хоча б рік?",
        "Яку мрію ти боїшся так і не здійснити?",
        "Якою людиною ти точно не хочеш стати?",
        "Що для тебе означає успішне життя?",
        "Чи хотів(-ла) б ти колись створити сім'ю і якою вона б була?",
        "Яку одну річ ти обов'язково хочеш зробити до 30 років?",
        "Що ти обереш: стабільність чи можливість ризикнути заради мрії?",
        "Яку спільну пригоду ти хотів(-ла) б пережити з людиною, яка зараз поруч?",
        "Якби можна було зазирнути у своє майбутнє, про що ти запитав(-ла) б насамперед?"
    ],

    // РІВЕНЬ 6 — ТОЧКА ПЕРЕТИНУ
    [
        "Чи легко тобі зізнаватися в симпатії першому(-ій)?",
        "Що для тебе є найсильнішим проявом емоційної близькості?",
        "Чи можеш ти закохатися в людину, яка спочатку зовсім не подобалася?",
        "Який вчинок може змусити тебе відчути себе особливим(-ою)?",
        "Чи вважаєш ти, що між дружбою та закоханістю завжди є чітка межа?",
        "Що для тебе складніше: зробити перший крок чи почути відповідь?",
        "Який прояв уваги ти вважаєш найінтимнішим у емоційному сенсі?",
        "Чи є запитання про тебе, на яке ти боїшся відповідати чесно?",
        "Що ти ніколи не зробиш навіть заради людини, яка тобі дуже подобається?",
        "Якби зараз можна було поставити людині поруч одне абсолютно чесне запитання, що б це було?"
    ],

    // РІВЕНЬ 7 — ВІД СЛІВ ДО ДІЙ
    [
        "Якби ми могли провести ніч у будь-якому незвичному місці (поза межами спальні), де б це було і як би все відбувалося?",
        "Яка моя дія, дотик, погляд або слово миттєво зводить тебе з розуму і заводить найбільше?",
        "Чи є щось із того, що ти бачив(-ла) у фільмах, читав(-ла) чи чув(-ла) (наприклад, іграшки, рольові ігри, легке домінування), що тобі хотілося б протестувати в нашій парі?",
        "Чого тобі іноді не вистачає під час прелюдії, або на чому б ти хотів(-ла), щоб я зосереджувався(-лася) довше?",
        "Чи є речі в сексі, які для тебе є категоричним «ні», або те, що тебе скоріше відштовхує, ніж збуджує?",
        "Як саме тобі найбільше подобається, коли я натякаю на близькість або беру ініціативу у свої руки?",
        "Ти більше любиш повільний, чуттєвий і тягучий процес чи більш інтенсивний, драйвовий і стрімкий темп?",
        "Що для тебе найважливіше одразу після сексу — обійми й тиша, жарти та легкість, розмова чи можливість трохи побути наодинці зі своїми відчуттями?",
        "Як виглядав би твій ідеальний вечір з нуля — від моменту зустрічі й розмов до фіналу в ліжку?",
        "Що для тебе привабливіше під час близькості — дивитися одне одному в очі чи мати зав'язані очі / приглушене світло, щоб більше зосередитися на дотиках?"
    ],

    // РІВЕНЬ 8 — ДОТИК У РЕАЛЬНОСТІ
    [
        "Зробіть спільне фото на пам'ять.",
        "Поцілуй гравця поряд у ту частину тіла, яка тобі подобається.",
        "Зніми з партнера(-ки) один елемент одягу максимально повільно й навмисне привертаючи увагу, не поспішаючи переходити до наступного кроку.",
        "Зроби партнеру(-ці) 3-хвилинний масаж спини, шиї чи плечей, поступово змінюючи силу натиску від легкого погладжування до глибшого розминання.",
        "Нахилися якомога ближче й прошепочи на вухо те, що хочеш зробити з партнером(-кою) найближчим часом — максимально детально й відверто.",
        "Візьми руки партнера(-ки) у свої та спрямуй їх туди, де хочеш відчути дотик прямо зараз, задаючи темп і напрямок.",
        "Підійди ззаду, обійми партнера(-ку) за талію або плечі й назви дві речі в його/її зовнішності чи поведінці, які тебе зараз збуджують найбільше.",
        "Повільно наблизь своє обличчя до обличчя партнера(-ки), зупинившись на відстані пари сантиметрів від губ, і затримайся так на 10 секунд, не цілуючи.",
        "Зафіксуй руки партнера(-ки) (наприклад, притисни їх до ліжка чи м'яко притримай за зап'ястя) і подаруй глибокий, повільний поцілунок, не поспішаючи відпускати.",
        "Зроби те, чого тобі найбільше хочеться прямо в цю секунду — без запитань і зайвих роздумів, просто діючи в межах комфорту обох."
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

        if (section) {

            section.style.display = "none";

        }

    });

}


// =====================================
// 8. СКИДАННЯ РІВНЯ
// =====================================

function resetLevel(levelIndex) {

    const state = gameStates[levelIndex];
    const totalQuestions = questions[levelIndex].length;

    state.currentQuestion = 0;
    state.currentPlayer = 1;
    state.finished = false;

    if (questionTexts[levelIndex]) {

        questionTexts[levelIndex].textContent =
            questions[levelIndex][0];

    }

    if (questionNumbers[levelIndex]) {

        questionNumbers[levelIndex].textContent =
            "ЗАПИТАННЯ 01 / " + String(totalQuestions).padStart(2, "0");

    }

    if (playerTurns[levelIndex]) {

        playerTurns[levelIndex].textContent =
            "Зараз відповідає: Гравець 1";

    }

    if (nextButtons[levelIndex]) {

        nextButtons[levelIndex].disabled = false;

        nextButtons[levelIndex].textContent =
            "Наступне запитання";

    }

    if (completionMessages[levelIndex]) {

        completionMessages[levelIndex].style.display =
            "none";

    }

}


// =====================================
// 9. ПОЧАТОК ГРИ
// =====================================

if (startButton) {

    startButton.addEventListener("click", function() {

        // Приховуємо головну сторінку повністю
        if (mainSection) {

            mainSection.style.display = "none";

        }

        // Приховуємо всі ігрові рівні
        hideAllLevels();

        // Показуємо меню рівнів
        if (levelsSection) {

            levelsSection.style.display = "block";

        }

        // Оновлюємо доступні рівні
        updateLevels();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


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
        if (levelsSection) {

            levelsSection.style.display = "none";

        }

        // Ховаємо всі ігрові рівні
        hideAllLevels();

        // Визначаємо номер рівня
        const levelIndex = level - 1;

        // Показуємо вибраний рівень
        if (gameLevels[levelIndex]) {

            gameLevels[levelIndex].style.display = "block";

        }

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
        if (questionTexts[levelIndex]) {

            questionTexts[levelIndex].textContent =
                levelQuestions[state.currentQuestion];

        }

        // Змінюємо номер запитання
        if (questionNumbers[levelIndex]) {

            questionNumbers[levelIndex].textContent =
                "ЗАПИТАННЯ " +
                String(state.currentQuestion + 1).padStart(2, "0") +
                " / " +
                String(levelQuestions.length).padStart(2, "0");

        }

        // Змінюємо гравця
        if (playerTurns[levelIndex]) {

            playerTurns[levelIndex].textContent =
                "Зараз відповідає: Гравець " +
                state.currentPlayer;

        }

        // На останньому запитанні змінюємо текст кнопки
        if (
            state.currentQuestion === levelQuestions.length - 1 &&
            nextButtons[levelIndex]
        ) {

            nextButtons[levelIndex].textContent =
                "Завершити рівень";

        }

    } else {

        // Після останнього запитання завершуємо рівень
        finishLevel(levelIndex);

    }

}


// =====================================
// 12. ПІДКЛЮЧЕННЯ КНОПОК ЗАПИТАНЬ
// =====================================

nextButtons.forEach(function(button, index) {

    if (button) {

        button.addEventListener("click", function() {

            nextQuestion(index);

        });

    }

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
    if (questionTexts[levelIndex]) {

        questionTexts[levelIndex].textContent =
            finishTexts[levelIndex];

    }

    if (questionNumbers[levelIndex]) {

        questionNumbers[levelIndex].textContent =
            level === 8
                ? "ГРУ ЗАВЕРШЕНО"
                : "РІВЕНЬ ЗАВЕРШЕНО";

    }

    if (playerTurns[levelIndex]) {

        playerTurns[levelIndex].textContent =
            level === 8
                ? "Дякуємо за цю спільну подорож!"
                : "Ви пройшли всі запитання рівня!";

    }

    // Вимикаємо кнопку
    if (nextButtons[levelIndex]) {

        nextButtons[levelIndex].disabled = true;

        nextButtons[levelIndex].textContent =
            level === 8
                ? "Гру завершено"
                : "Рівень завершено";

    }

    // Показуємо блок завершення
    if (completionMessages[levelIndex]) {

        completionMessages[levelIndex].style.display =
            "block";

    }

    // Оновлюємо меню
    updateLevels();

}


// =====================================
// 14. ПОВЕРНЕННЯ ДО МЕНЮ РІВНІВ
// =====================================

function returnToLevels(levelIndex) {

    // Ховаємо відкритий рівень
    if (gameLevels[levelIndex]) {

        gameLevels[levelIndex].style.display = "none";

    }

    // Показуємо меню рівнів
    if (levelsSection) {

        levelsSection.style.display = "block";

    }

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

    if (button) {

        button.addEventListener("click", function() {

            returnToLevels(index);

        });

    }

});


// =====================================
// 16. ПОЧАТКОВЕ НАЛАШТУВАННЯ
// =====================================

// Показуємо головну сторінку
if (mainSection) {

    mainSection.style.display = "flex";

}

// Показуємо початковий екран
if (welcomeSection) {

    welcomeSection.style.display = "block";

}

// Ховаємо меню рівнів
if (levelsSection) {

    levelsSection.style.display = "none";

}

// Ховаємо всі ігрові рівні
hideAllLevels();

// Оновлюємо меню рівнів
updateLevels();