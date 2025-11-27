function checkQuiz() {
            let score = 0;
            const q1 = document.querySelector('input[name="q1"]:checked');
            const q2 = document.querySelector('input[name="q2"]:checked');
            const q3 = document.querySelector('input[name="q3"]:checked');
            if (q1 && q1.value === "b") score++;
            if (q2 && q2.value === "c") score++;
            if (q3 && q3.value === "c") score++;
            document.getElementById('quizResult').innerText = "Your score: " + score + "/3";
            document.getElementById('quizForm').reset();

        }