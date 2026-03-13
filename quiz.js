function checkScore() {
    let score = 0;

    // Q1 answer: a
    if (document.getElementById("q1a").checked) score++;

    // Q2 answer: c (Mars)
    if (document.getElementById("q2c").checked) score++;

    // Q3 answer: b (Cascading Style Sheets)
    if (document.getElementById("q3b").checked) score++;

    // Q4 answer: c (Tim Berners-Lee)
    if (document.getElementById("q4c").checked) score++;

    // Q5 answer: d (<a>)
    if (document.getElementById("q5d").checked) score++;

    let message = "";
    if (score === 5) {
        message = "🎉 Perfect! You scored 5 out of 5!";
    } else if (score >= 3) {
        message = "👍 Good job! You scored " + score + " out of 5!";
    } else {
        message = "😅 You scored " + score + " out of 5. Keep practicing!";
    }

    document.getElementById("result").innerHTML = message;
}