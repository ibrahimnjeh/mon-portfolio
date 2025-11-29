document.addEventListener('DOMContentLoaded', function() {
    const quizForm = document.getElementById('quizForm');
    const questions = document.querySelectorAll('.quiz-question'); // Utilisé pour le feedback visuel
    const resultsDiv = document.getElementById('results');
    const scoreText = document.getElementById('scoreText');
    const correctAnswersList = document.getElementById('correctAnswersList');

    const totalQuestions = questions.length;

    const correctAnswers = {
        q1: 'b', q2: 'c', q3: 'b', q4: 'b', q5: 'a',
        q6: 'c', q7: 'b', q8: 'b', q9: 'b', q10: 'c'
    };
    
    quizForm.addEventListener('submit', function(e) {
        e.preventDefault(); 
        let score = 0;
        correctAnswersList.innerHTML = ''; 
        for (const [questionId, correctAnswer] of Object.entries(correctAnswers)) {
            const userAnswerElement = document.querySelector(`input[name="${questionId}"]:checked`);
            const userAnswer = userAnswerElement ? userAnswerElement.value : null;
            const questionElement = document.getElementById(questionId);
            questionElement.classList.remove('border-success', 'border-danger', 'border', 'p-3', 'rounded');
            questionElement.classList.add('border', 'p-3', 'rounded');

            const listItem = document.createElement('li');
            listItem.className = 'list-group-item';

            if (userAnswer === correctAnswer) {
                score++;
                questionElement.classList.add('border-success');
                listItem.textContent = `Question ${questionId.substring(1)}: Correct !`;
                listItem.classList.add('list-group-item-success');
            } else {
                questionElement.classList.add('border-danger');
                listItem.textContent = `Question ${questionId.substring(1)}: Réponse incorrecte. La bonne réponse était "${correctAnswer.toUpperCase()}".`;
                listItem.classList.add('list-group-item-danger');
            }
            
            correctAnswersList.appendChild(listItem);
        }

        scoreText.textContent = `Vous avez obtenu ${score} / ${totalQuestions} (${(score / totalQuestions) * 100}%) !`;
        resultsDiv.style.display = 'block';
        
        resultsDiv.scrollIntoView({ behavior: 'smooth' });
    });
});