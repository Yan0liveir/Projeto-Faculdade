const mobileMenuBtn = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

const quizData = [
    {
        question: "Qual dos seguintes itens NÃO deve ser descartado no lixo comum de jeito nenhum?",
        options: [
            "Cascas de frutas e restos de alimentos",
            "Pilhas, baterias e celulares antigos",
            "Garrafas plásticas limpas",
            "Papel de escritório rascunhado"
        ],
        correct: 1,
    },
    {
        question: "O que acontece quando o lixo eletrônico é queimado de forma inadequada em lixões?",
        options: [
            "Gera energia limpa para a comunidade local",
            "Purifica os metais para reuso imediato",
            "Libera gases altamente tóxicos que agravam o efeito estufa",
            "Não causa nenhum impacto perceptível no ecossistema"
        ],
        correct: 2,
    },
    {
        question: "Qual Objetivo de Desenvolvimento Sustentável (ODS) da ONU está diretamente ligado à contenção das mudanças climáticas?",
        options: [
            "ODS 13 — Ação Contra a Mudança Global do Clima",
            "ODS 4 — Educação de Qualidade",
            "ODS 6 — Água Potável e Saneamento",
            "ODS 9 — Indústria, Inovação e Infraestrutura"
        ],
        correct: 0,
    },
    {
        question: "Se você tem um computador antigo em casa que ainda funciona, qual a melhor atitude sustentável?",
        options: [
            "Deixar na calçada para o caminhão de lixo comum levar",
            "Guardar para sempre no armário acumulando poeira",
            "Doar para projetos de inclusão digital ou levar a um ponto de coleta especializado",
            "Desmontar e jogar as partes plásticas no lixo reciclável comum"
        ],
        correct: 2,
    }
];

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const questionContainer = document.getElementById('question-container');
const resultContainer = document.getElementById('result-container');
const scoreText = document.getElementById('score-text');
const restartBtn = document.getElementById('restart-btn');

let currentQuestionIndex = 0;
let userScore = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    userScore = 0;
    resultContainer.classList.add('hide');
    questionContainer.classList.remove('hide');
    loadQuestion();
}

function loadQuestion() {
    resetOptions();
    const currentQuiz = quizData[currentQuestionIndex];
    questionText.innerText = `${currentQuestionIndex + 1}. ${currentQuiz.question}`;

    currentQuiz.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('option-btn');
        button.addEventListener('click', () => selectAnswer(index, button));
        optionsContainer.appendChild(button);
    });
}

function resetOptions() {
    while (optionsContainer.firstChild) {
        optionsContainer.removeChild(optionsContainer.firstChild);
    }
}

function selectAnswer(selectedIndex, selectedButton) {
    const correctIndex = quizData[currentQuestionIndex].correct;
    const allButtons = optionsContainer.querySelectorAll('.option-btn');

    allButtons.forEach(btn => btn.disabled = true);

    if (selectedIndex === correctIndex) {
        selectedButton.classList.add('correct');
        userScore++;
    } else {
        selectedButton.classList.add('wrong');
        allButtons[correctIndex].classList.add('correct');
    }

    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizData.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }, 2500);
}

function showResults() {
    questionContainer.classList.add('hide');
    resultContainer.classList.remove('hide');
    
    let feedbackMessage = "";
    if (userScore === quizData.length) {
        feedbackMessage = "Excelente! Você é um mestre da sustentabilidade tecnológica! 🌟";
    } else if (userScore >= quizData.length / 2) {
        feedbackMessage = "Bom trabalho! Você tem ótimos conceitos, mas ainda pode melhorar sua atenção ao descarte ecológico. 👍";
    } else {
        feedbackMessage = "Vamos estudar mais um pouco? Leia as nossas dicas de descarte e tente novamente! 🌍";
    }

    scoreText.innerHTML = `Você acertou <strong>${userScore}</strong> de <strong>${quizData.length}</strong> perguntas.<br><br>${feedbackMessage}`;
}

restartBtn.addEventListener('click', startQuiz);

document.addEventListener('DOMContentLoaded', startQuiz);