// ==========================================
// TEST QUESTIONS AND LOGIC
// ==========================================

const questions = [
    {
        question: "Как часто вы проверяете социальные сети в течение дня?",
        options: [
            { text: "Редко (1-3 раза)", dependency: 1, productivity: 5, concentration: 5 },
            { text: "Иногда (4-10 раз)", dependency: 2, productivity: 4, concentration: 4 },
            { text: "Часто (11-30 раз)", dependency: 4, productivity: 2, concentration: 2 },
            { text: "Постоянно (более 30 раз)", dependency: 5, productivity: 1, concentration: 1 }
        ]
    },
    {
        question: "Сколько времени в день вы проводите в социальных сетях?",
        options: [
            { text: "Менее 30 минут", dependency: 1, productivity: 5, concentration: 5 },
            { text: "30 минут - 1 час", dependency: 2, productivity: 4, concentration: 4 },
            { text: "1-3 часа", dependency: 3, productivity: 3, concentration: 3 },
            { text: "Более 3 часов", dependency: 5, productivity: 1, concentration: 1 }
        ]
    },
    {
        question: "Чувствуете ли вы тревогу, если не можете проверить соцсети?",
        options: [
            { text: "Никогда", dependency: 1, productivity: 5, concentration: 5 },
            { text: "Редко", dependency: 2, productivity: 4, concentration: 4 },
            { text: "Иногда", dependency: 4, productivity: 2, concentration: 3 },
            { text: "Часто или всегда", dependency: 5, productivity: 1, concentration: 1 }
        ]
    },
    {
        question: "Как часто соцсети отвлекают вас от важных дел?",
        options: [
            { text: "Почти никогда", dependency: 1, productivity: 5, concentration: 5 },
            { text: "Редко", dependency: 2, productivity: 4, concentration: 4 },
            { text: "Регулярно", dependency: 4, productivity: 2, concentration: 2 },
            { text: "Постоянно", dependency: 5, productivity: 1, concentration: 1 }
        ]
    },
    {
        question: "Проверяете ли вы соцсети сразу после пробуждения?",
        options: [
            { text: "Нет, никогда", dependency: 1, productivity: 5, concentration: 5 },
            { text: "Иногда", dependency: 3, productivity: 3, concentration: 4 },
            { text: "Часто", dependency: 4, productivity: 2, concentration: 2 },
            { text: "Всегда, это первое что делаю", dependency: 5, productivity: 1, concentration: 1 }
        ]
    },
    {
        question: "Используете ли вы соцсети во время еды или общения с людьми?",
        options: [
            { text: "Никогда", dependency: 1, productivity: 5, concentration: 5 },
            { text: "Редко", dependency: 2, productivity: 4, concentration: 4 },
            { text: "Довольно часто", dependency: 4, productivity: 2, concentration: 2 },
            { text: "Почти всегда", dependency: 5, productivity: 1, concentration: 1 }
        ]
    },
    {
        question: "Как вы оцениваете свою способность концентрироваться на задачах?",
        options: [
            { text: "Отличная, легко фокусируюсь", dependency: 1, productivity: 5, concentration: 5 },
            { text: "Хорошая, иногда отвлекаюсь", dependency: 2, productivity: 4, concentration: 4 },
            { text: "Средняя, часто отвлекаюсь", dependency: 3, productivity: 3, concentration: 2 },
            { text: "Плохая, очень сложно сосредоточиться", dependency: 4, productivity: 1, concentration: 1 }
        ]
    },
    {
        question: "Замечали ли вы снижение продуктивности из-за соцсетей?",
        options: [
            { text: "Нет, никогда", dependency: 1, productivity: 5, concentration: 5 },
            { text: "Иногда замечаю", dependency: 3, productivity: 3, concentration: 3 },
            { text: "Да, регулярно", dependency: 4, productivity: 2, concentration: 2 },
            { text: "Да, это серьезная проблема", dependency: 5, productivity: 1, concentration: 1 }
        ]
    },
    {
        question: "Сколько времени вам нужно, чтобы вернуться к работе после проверки соцсетей?",
        options: [
            { text: "1-2 минуты", dependency: 1, productivity: 5, concentration: 5 },
            { text: "5-10 минут", dependency: 2, productivity: 4, concentration: 4 },
            { text: "15-20 минут", dependency: 3, productivity: 3, concentration: 2 },
            { text: "Более 20 минут", dependency: 5, productivity: 1, concentration: 1 }
        ]
    },
    {
        question: "Пытались ли вы ограничить использование соцсетей?",
        options: [
            { text: "Не нужно, контролирую себя", dependency: 1, productivity: 5, concentration: 5 },
            { text: "Да, и успешно", dependency: 2, productivity: 4, concentration: 4 },
            { text: "Пытался(ась), но не получилось", dependency: 4, productivity: 2, concentration: 2 },
            { text: "Пытался(ась) много раз безуспешно", dependency: 5, productivity: 1, concentration: 1 }
        ]
    },
    {
        question: "Влияет ли использование соцсетей на ваш сон?",
        options: [
            { text: "Нет, не влияет", dependency: 1, productivity: 5, concentration: 5 },
            { text: "Иногда засиживаюсь", dependency: 3, productivity: 3, concentration: 3 },
            { text: "Часто из-за них ложусь поздно", dependency: 4, productivity: 2, concentration: 2 },
            { text: "Серьезно нарушают режим сна", dependency: 5, productivity: 1, concentration: 1 }
        ]
    },
    {
        question: "Как вы себя чувствуете после длительного использования соцсетей?",
        options: [
            { text: "Нормально, не замечаю разницы", dependency: 1, productivity: 5, concentration: 5 },
            { text: "Иногда устаю", dependency: 2, productivity: 4, concentration: 4 },
            { text: "Часто чувствую усталость", dependency: 4, productivity: 2, concentration: 2 },
            { text: "Истощен, подавлен, тревожен", dependency: 5, productivity: 1, concentration: 1 }
        ]
    }
];

let currentQuestion = 0;
let answers = [];
let scores = {
    dependency: 0,
    productivity: 0,
    concentration: 0
};

// ==========================================
// INITIALIZATION
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    loadQuestion();
    updateIndicators();
    
    document.getElementById('nextBtn').addEventListener('click', nextQuestion);
    document.getElementById('prevBtn').addEventListener('click', prevQuestion);
});

// ==========================================
// LOAD QUESTION
// ==========================================

function loadQuestion() {
    const question = questions[currentQuestion];
    
    document.getElementById('questionNumber').textContent = `ВОПРОС ${currentQuestion + 1}`;
    document.getElementById('questionProgress').textContent = `${currentQuestion + 1} из ${questions.length}`;
    document.getElementById('questionText').textContent = question.question;
    
    const container = document.getElementById('optionsContainer');
    container.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        if (answers[currentQuestion] === index) {
            optionDiv.classList.add('selected');
        }
        
        optionDiv.innerHTML = `<div class="option-text">${option.text}</div>`;
        
        optionDiv.addEventListener('click', () => selectOption(index));
        
        container.appendChild(optionDiv);
    });
    
    // Update navigation buttons
    document.getElementById('prevBtn').style.visibility = currentQuestion === 0 ? 'hidden' : 'visible';
    document.getElementById('nextBtn').disabled = answers[currentQuestion] === undefined;
    
    if (currentQuestion === questions.length - 1) {
        document.getElementById('nextBtn').textContent = 'Завершить тест';
    } else {
        document.getElementById('nextBtn').textContent = 'Далее →';
    }
}

// ==========================================
// SELECT OPTION
// ==========================================

function selectOption(index) {
    answers[currentQuestion] = index;
    
    // Update visual selection
    const options = document.querySelectorAll('.option');
    options.forEach((opt, i) => {
        if (i === index) {
            opt.classList.add('selected');
        } else {
            opt.classList.remove('selected');
        }
    });
    
    // Calculate scores
    calculateScores();
    updateIndicators();
    
    // Enable next button
    document.getElementById('nextBtn').disabled = false;
}

// ==========================================
// CALCULATE SCORES
// ==========================================

function calculateScores() {
    scores = { dependency: 0, productivity: 0, concentration: 0 };
    
    answers.forEach((answerIndex, questionIndex) => {
        if (answerIndex !== undefined) {
            const answer = questions[questionIndex].options[answerIndex];
            scores.dependency += answer.dependency;
            scores.productivity += answer.productivity;
            scores.concentration += answer.concentration;
        }
    });
}

// ==========================================
// UPDATE INDICATORS
// ==========================================

function updateIndicators() {
    const answeredCount = answers.filter(a => a !== undefined).length;
    const maxAnswered = answeredCount > 0 ? answeredCount : 1;
    
    // Dependency (higher is worse, 1-5 per question)
    const dependencyPercent = Math.min(100, (scores.dependency / (maxAnswered * 5)) * 100);
    document.getElementById('dependencyValue').textContent = Math.round(dependencyPercent) + '%';
    document.getElementById('dependencyBar').style.width = dependencyPercent + '%';
    
    // Productivity (higher is better, 1-5 per question)
    const productivityPercent = (scores.productivity / (maxAnswered * 5)) * 100;
    document.getElementById('productivityValue').textContent = Math.round(productivityPercent) + '%';
    document.getElementById('productivityBar').style.width = productivityPercent + '%';
    
    // Concentration (higher is better, 1-5 per question)
    const concentrationPercent = (scores.concentration / (maxAnswered * 5)) * 100;
    document.getElementById('concentrationValue').textContent = Math.round(concentrationPercent) + '%';
    document.getElementById('concentrationBar').style.width = concentrationPercent + '%';
}

// ==========================================
// NAVIGATION
// ==========================================

function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else {
        showResults();
    }
}

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

// ==========================================
// SHOW RESULTS
// ==========================================

function showResults() {
    document.getElementById('quizSection').style.display = 'none';
    document.getElementById('resultsSection').classList.add('active');
    
    // Calculate final percentages
    const dependencyPercent = (scores.dependency / (questions.length * 5)) * 100;
    const productivityPercent = (scores.productivity / (questions.length * 5)) * 100;
    const concentrationPercent = (scores.concentration / (questions.length * 5)) * 100;
    
    // Determine level
    let level, description, recommendations;
    
    if (dependencyPercent < 30) {
        level = "Низкий уровень зависимости";
        description = "Отличный результат! Вы эффективно контролируете использование социальных сетей и сохраняете высокую продуктивность.";
        recommendations = [
            {
                title: "Поддерживайте баланс",
                text: "Продолжайте придерживаться текущих привычек. Установите напоминания для периодической проверки своего прогресса."
            },
            {
                title: "Будьте примером",
                text: "Поделитесь своим опытом с друзьями и коллегами. Ваши стратегии могут помочь другим."
            }
        ];
    } else if (dependencyPercent < 50) {
        level = "Умеренный уровень зависимости";
        description = "У вас сбалансированное использование соцсетей, но есть потенциал для улучшения продуктивности и концентрации.";
        recommendations = [
            {
                title: "Установите лимиты",
                text: "Используйте встроенные функции контроля экранного времени. Ограничьте время в соцсетях до 1 часа в день."
            },
            {
                title: "Создайте безэкранные зоны",
                text: "Определите места и время, свободные от соцсетей: во время еды, за час до сна, первый час после пробуждения."
            },
            {
                title: "Техника Pomodoro",
                text: "Работайте 25-минутными интервалами без отвлечений, с 5-минутными перерывами."
            }
        ];
    } else if (dependencyPercent < 70) {
        level = "Высокий уровень зависимости";
        description = "Социальные сети значительно влияют на вашу продуктивность. Необходимы конкретные действия для улучшения ситуации.";
        recommendations = [
            {
                title: "Цифровой детокс",
                text: "Начните с 1 дня в неделю полностью без соцсетей. Постепенно увеличивайте период."
            },
            {
                title: "Удалите приложения",
                text: "Удалите приложения соцсетей с телефона. Пользуйтесь только через браузер на компьютере в определенное время."
            },
            {
                title: "Замените привычку",
                text: "Когда возникает желание проверить соцсети, займитесь физической активностью, медитацией или чтением."
            },
            {
                title: "Профессиональная помощь",
                text: "Рассмотрите консультацию с психологом, специализирующимся на цифровой зависимости."
            }
        ];
    } else {
        level = "Критический уровень зависимости";
        description = "Соцсети серьезно нарушают вашу продуктивность и благополучие. Срочно необходимы радикальные изменения.";
        recommendations = [
            {
                title: "Немедленный детокс",
                text: "Сделайте перерыв на 7-30 дней. Удалите все приложения соцсетей. Попросите друзей о поддержке."
            },
            {
                title: "Обратитесь к специалисту",
                text: "Запишитесь к психологу или психотерапевту. Цифровая зависимость требует профессионального подхода."
            },
            {
                title: "Измените среду",
                text: "Уберите все устройства из спальни. Используйте отдельный телефон/планшет только для работы."
            },
            {
                title: "Новые привычки",
                text: "Замените время в соцсетях на спорт, хобби, личные встречи. Создайте структуру дня без цифровых отвлечений."
            },
            {
                title: "Групповая поддержка",
                text: "Присоединитесь к группе поддержки или найдите партнера по accountability для взаимной мотивации."
            }
        ];
    }
    
    document.getElementById('resultLevel').textContent = level;
    document.getElementById('resultDescription').textContent = description;
    
    // Display recommendations
    const recContainer = document.getElementById('recommendationsContainer');
    recContainer.innerHTML = '';
    recommendations.forEach(rec => {
        const card = document.createElement('div');
        card.className = 'recommendation-card fade-in';
        card.innerHTML = `
            <h4>${rec.title}</h4>
            <p>${rec.text}</p>
        `;
        recContainer.appendChild(card);
    });
    
    // Create result chart
    createResultChart(dependencyPercent, productivityPercent, concentrationPercent);
    
    // Scroll to results
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==========================================
// CREATE RESULT CHART
// ==========================================

function createResultChart(dependency, productivity, concentration) {
    const ctx = document.getElementById('resultChart').getContext('2d');
    
    Chart.defaults.color = '#9ca3af';
    Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.1)';
    
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Продуктивность', 'Концентрация', 'Контроль', 'Баланс', 'Фокус'],
            datasets: [{
                label: 'Ваш результат',
                data: [
                    productivity,
                    concentration,
                    100 - dependency,
                    (productivity + concentration) / 2,
                    (productivity + concentration + (100 - dependency)) / 3
                ],
                backgroundColor: 'rgba(6, 182, 212, 0.2)',
                borderColor: '#06b6d4',
                borderWidth: 3,
                pointBackgroundColor: '#06b6d4',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: '#06b6d4'
            }, {
                label: 'Целевые показатели',
                data: [85, 85, 85, 85, 85],
                backgroundColor: 'rgba(139, 92, 246, 0.1)',
                borderColor: '#8b5cf6',
                borderWidth: 2,
                borderDash: [5, 5],
                pointBackgroundColor: '#8b5cf6',
                pointBorderColor: '#fff',
                pointRadius: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        stepSize: 20
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    angleLines: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    }
                }
            },
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true
                    }
                }
            }
        }
    });
}
