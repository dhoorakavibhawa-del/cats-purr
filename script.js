
function checkAnswer(answer) {

    if (answer === "right") {
        document.getElementById("answer").innerHTML =
            "🎉 Correct! Cats purr for comfort and other reasons.";
    }

    else {
        document.getElementById("answer").innerHTML =
            "❌ Try again! Think about why cats purr.";
    }

}
