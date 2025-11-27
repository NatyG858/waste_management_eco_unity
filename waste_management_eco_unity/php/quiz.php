<?php
    // PHP handler for quiz (for demonstration purposes)
    if ($_SERVER["REQUEST_METHOD"] == "POST") {
        $score = 0;
        if ($_POST["q1"] == "b") $score++;
        if ($_POST["q2"] == "c") $score++;
        if ($_POST["q3"] == "c") $score++;
        echo "<script>document.getElementById('quizResult').innerText = 'Your score: $score/3';</script>";
    }
    ?>