document.addEventListener("DOMContentLoaded", function () {
    const computerScienceButton = document.getElementById("computerScienceBtn");
    const biologyButton = document.getElementById("biologyBtn");

    if (computerScienceButton) {
        computerScienceButton.addEventListener("click", function () {
            window.location.href = "cs-quiz.html";
        });
    }

    if (biologyButton) {
        biologyButton.addEventListener("click", function () {
            window.location.href = "biology.html";
        });
    }
});