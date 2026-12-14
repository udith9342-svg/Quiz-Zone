function checkQuestion(questionName, correctOption, nextPage, resetScore = false) {
    const selectedAnswer = document.querySelector(
        'input[name="' + questionName + '"]:checked'
    );

    if (selectedAnswer === null) {
        alert("Please select an answer!");
        return;
    }

    if (resetScore) {
        localStorage.setItem("quizScore", "0");
        localStorage.setItem("quizSubject", "cs");
        localStorage.setItem("quizTotal", "5");
    }

    let score = Number(localStorage.getItem("quizScore")) || 0;

    if (selectedAnswer.id === correctOption) {
        score++;
    }

    localStorage.setItem("quizScore", String(score));
    window.location.href = nextPage;
}

function checkAnswer1() {
    checkQuestion("answer1", "option2", "question2.html", true);
}

function checkAnswer2() {
    checkQuestion("answer2", "qoption2", "question3.html");
}

function checkAnswer3() {
    checkQuestion("answer3", "qoption2", "question4.html");
}

function checkAnswer4() {
    checkQuestion("answer4", "qoption2", "Question5.html");
}

function checkAnswer5() {
    checkQuestion("answer5", "qoption3", "result.html");
}