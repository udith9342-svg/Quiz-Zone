document.addEventListener("DOMContentLoaded", function () {
    const subject = localStorage.getItem("quizSubject") || "cs";
    const isBiology = subject === "biology";
    const score = Number(localStorage.getItem(isBiology ? "biologyScore" : "quizScore")) || 0;
    const totalQuestions = isBiology
        ? Number(localStorage.getItem("biologyTotal")) || 10
        : Number(localStorage.getItem("quizTotal")) || 5;
    const percentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;

    document.getElementById("resultHeading").textContent =
        isBiology ? "Biology Quiz Result" : "Computer Science Quiz Result";
    document.getElementById("finalScore").textContent = "Your Score: " + score + " / " + totalQuestions;
    document.getElementById("percentage").textContent = percentage + "%";
    document.getElementById("progressFill").style.width = percentage + "%";

    let title;
    let message;
    if (percentage >= 90) {
        title = "Excellent! 🏆";
        message = "Outstanding performance! Keep up the amazing work!";
    } else if (percentage >= 70) {
        title = "Very Good! 🌟";
        message = "Well done! You're doing really well. Keep it up!";
    } else if (percentage >= 50) {
        title = "Good Effort! 👍";
        message = "You're making progress. Keep practising!";
    } else {
        title = "Keep Trying! 💪";
        message = "Don't give up! Learn from your mistakes and try again!";
    }

    document.getElementById("resultTitle").textContent = title;
    document.getElementById("resultMessage").textContent = message;
});