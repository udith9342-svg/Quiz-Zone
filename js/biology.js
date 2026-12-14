document.addEventListener("DOMContentLoaded", function () {
    if (!Array.isArray(biologyQuestions) || biologyQuestions.length === 0) {
        document.getElementById("biologyQuestion").textContent =
            "The Biology questions could not be loaded. Please refresh the page.";
        return;
    }

    const questionElement = document.getElementById("biologyQuestion");
    const optionsElement = document.getElementById("biologyOptions");
    const countElement = document.getElementById("biologyQuestionCount");
    const progressElement = document.getElementById("biologyProgress");
    const feedbackElement = document.getElementById("biologyFeedback");
    const form = document.getElementById("biologyAnswerForm");
    const submitButton = document.getElementById("biologySubmit");
    const nextButton = document.getElementById("biologyNext");

    let currentIndex = 0;
    let score = 0;
    let answered = false;

    localStorage.setItem("quizSubject", "biology");
    localStorage.setItem("biologyScore", "0");
    localStorage.setItem("biologyTotal", String(biologyQuestions.length));

    function renderQuestion() {
        const current = biologyQuestions[currentIndex];
        answered = false;
        countElement.textContent =
            "Question " + (currentIndex + 1) + " of " + biologyQuestions.length;
        progressElement.style.width =
            ((currentIndex / biologyQuestions.length) * 100) + "%";
        questionElement.textContent = (currentIndex + 1) + ". " + current.question;
        feedbackElement.textContent = "";
        optionsElement.replaceChildren();

        current.options.forEach(function (option, index) {
            const label = document.createElement("label");
            label.className = "option";

            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = "biologyAnswer";
            radio.value = option;
            radio.id = "biologyOption" + index;

            const text = document.createElement("span");
            text.textContent = option;

            label.append(radio, text);
            optionsElement.appendChild(label);
        });

        submitButton.hidden = false;
        nextButton.hidden = true;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        if (answered) return;

        const selected = form.querySelector('input[name="biologyAnswer"]:checked');
        if (!selected) {
            feedbackElement.textContent = "Please select an answer first.";
            return;
        }

        answered = true;
        const current = biologyQuestions[currentIndex];
        if (selected.value === current.answer) {
            score++;
            feedbackElement.textContent = "Correct! " + current.explanation;
            feedbackElement.classList.add("correct-feedback");
            feedbackElement.classList.remove("incorrect-feedback");
        } else {
            feedbackElement.textContent =
                "Not quite. Correct answer: " + current.answer + ". " + current.explanation;
            feedbackElement.classList.add("incorrect-feedback");
            feedbackElement.classList.remove("correct-feedback");
        }

        optionsElement.querySelectorAll("input").forEach(function (input) {
            input.disabled = true;
        });

        localStorage.setItem("biologyScore", String(score));
        progressElement.style.width =
            (((currentIndex + 1) / biologyQuestions.length) * 100) + "%";
        submitButton.hidden = true;
        nextButton.hidden = false;
        nextButton.textContent =
            currentIndex === biologyQuestions.length - 1 ? "View Results →" : "Next Question →";
    });

    nextButton.addEventListener("click", function () {
        if (currentIndex < biologyQuestions.length - 1) {
            currentIndex++;
            renderQuestion();
        } else {
            localStorage.setItem("quizSubject", "biology");
            localStorage.setItem("biologyScore", String(score));
            localStorage.setItem("biologyTotal", String(biologyQuestions.length));
            window.location.href = "result.html";
        }
    });

    renderQuestion();
});