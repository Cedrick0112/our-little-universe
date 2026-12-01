// ===============================
// OUR LITTLE UNIVERSE
// Anniversary Website JavaScript
// ===============================

// PASSWORD
const correctPassword = "zerooneonetwoonenine";

// ===============================
// LOGIN
// ===============================

function login() {
    const passwordInput = document.getElementById("password");
    const loginError = document.getElementById("loginError");

    if (passwordInput.value === correctPassword) {
        document.getElementById("login").classList.remove("active");
        document.getElementById("game").classList.add("active");

        loginError.textContent = "";
        startQuiz();
    } else {
        loginError.textContent = "Wrong password, booboo. Try again ❤️";
        passwordInput.value = "";
        passwordInput.focus();
    }
}

// Allow Enter key to login
document.addEventListener("DOMContentLoaded", () => {
    const passwordInput = document.getElementById("password");

    if (passwordInput) {
        passwordInput.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
                login();
            }
        });
    }
});

// ===============================
// QUIZ
// ===============================

const quizQuestions = [
    {
        question: "Who fell in love first? ❤️",
        answers: ["Mela", "Ced", "Both"],
        correct: 0
    },
    {
        question: "Who is more likely to start an argument over something silly? 😂",
        answers: ["You", "Me", "The WiFi"],
        correct: 0
    },
    {
        question: "If you could choose your person all over again, would you still choose me? 🥹",
        answers: [
            "Yes, always",
            "Infinity times yes",
            "Without hesitation"
        ],
        correct: [0, 1, 2]
    }
];

let currentQuestion = 0;

function startQuiz() {
    currentQuestion = 0;
    showQuestion();
}

function showQuestion() {
    const questionElement = document.getElementById("question");
    const answersElement = document.getElementById("answers");
    const progressElement = document.getElementById("progress");
    const hintElement = document.getElementById("gameHint");

    const question = quizQuestions[currentQuestion];

    questionElement.textContent = question.question;
    answersElement.innerHTML = "";
    hintElement.textContent = "";

    progressElement.style.width =
        ((currentQuestion + 1) / quizQuestions.length) * 100 + "%";

    question.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.className = "answer";
        button.textContent = answer;

        button.onclick = () => checkAnswer(index);

        answersElement.appendChild(button);
    });
}

function checkAnswer(selectedIndex) {
    const question = quizQuestions[currentQuestion];

    const isCorrect = Array.isArray(question.correct)
        ? question.correct.includes(selectedIndex)
        : selectedIndex === question.correct;

    const hintElement = document.getElementById("gameHint");

    if (isCorrect) {
        hintElement.textContent = "Correct! ❤️";

        setTimeout(() => {
            currentQuestion++;

            if (currentQuestion < quizQuestions.length) {
                showQuestion();
            } else {
                finishQuiz();
            }
        }, 700);
    } else {
        hintElement.textContent = "Wrong answer! Try again, booboo 🥺";
    }
}

function finishQuiz() {
    document.getElementById("game").classList.remove("active");

    const unlockModal = document.getElementById("unlock");
    unlockModal.classList.add("show");
}

// ===============================
// UNLOCK WEBSITE
// ===============================

function enterSite() {
    document.getElementById("unlock").classList.remove("show");

    document.getElementById("main").classList.add("active");

    showSection("memories");

    startTimer();
}

// ===============================
// NAVIGATION
// ===============================

function showSection(sectionName, clickedButton = null) {
    // Hide all sections
    document.querySelectorAll(".section").forEach(section => {
        section.classList.remove("active");
    });

    // Show selected section
    const selectedSection = document.getElementById(sectionName);

    if (selectedSection) {
        selectedSection.classList.add("active");
    }

    // Update navigation buttons
    document.querySelectorAll(".nav button").forEach(button => {
        button.classList.remove("active");
    });

    if (clickedButton) {
        clickedButton.classList.add("active");
    } else {
        const matchingButton = document.querySelector(
            `.nav button[onclick*="${sectionName}"]`
        );

        if (matchingButton) {
            matchingButton.classList.add("active");
        }
    }

    // Scroll to top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// ===============================
// ANNIVERSARY TIMER
// Starting date: 1 December 2019
// ===============================

function startTimer() {
    updateTimer();

    setInterval(updateTimer, 1000);
}

function updateTimer() {
    const startDate = new Date(2019, 11, 1, 0, 0, 0);
    const now = new Date();

    let difference = now - startDate;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    difference %= 1000 * 60 * 60 * 24;

    const hours = Math.floor(difference / (1000 * 60 * 60));

    difference %= 1000 * 60 * 60;

    const minutes = Math.floor(difference / (1000 * 60));

    difference %= 1000 * 60;

    const seconds = Math.floor(difference / 1000);

    document.getElementById("timerDays").textContent = days;
    document.getElementById("timerHours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("timerMinutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("timerSeconds").textContent =
        String(seconds).padStart(2, "0");
}

// ===============================
// MUSIC
// ===============================

function toggleMusic() {
    const audio = document.getElementById("anniversaryAudio");

    if (!audio) return;

    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }
}

// ===============================
// OPTIONAL: HEARTS
// ===============================

function createHeart() {
    const heart = document.createElement("div");

    heart.innerHTML = "❤️";
    heart.className = "floating-heart";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (3 + Math.random() * 3) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

// Create floating hearts occasionally
setInterval(createHeart, 2500);