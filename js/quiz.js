
function checkQuestion(questionName, correctOption, nextPage, resetScore = false) {

    const selectedAnswer = document.querySelector(
        'input[name="' + questionName + '"]:checked'
    );

    if (selectedAnswer === null) {
        alert("Please select an answer!");
        return;
    }

    // Reset score when starting Question 1
    if (resetScore) {
        localStorage.setItem("quizScore", "0");
    }

    // Get current score
    let score = Number(localStorage.getItem("quizScore")) || 0;

    // Add one mark for a correct answer
    if (selectedAnswer.id === correctOption) {
        score++;
    }

    // Save updated score
    localStorage.setItem("quizScore", score);

    // Automatically move to the next page
    window.location.href = nextPage;
}


// QUESTION 1
function checkAnswer1() {
    checkQuestion("answer1", "option1", "question2.html", true);
}


// QUESTION 2
function checkAnswer2() {
    checkQuestion("answer2", "qoption2", "question3.html");
}


// QUESTION 3
function checkAnswer3() {
    checkQuestion("answer3", "qoption2", "question4.html");
}


// QUESTION 4
function checkAnswer4() {
    checkQuestion("answer4", "qoption3", "question5.html");
}


// QUESTION 5
function checkAnswer5() {
    checkQuestion("answer5", "qoption3", "result.html");
}
