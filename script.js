const quizzes = {
    c: {
        title: "C Programming Quiz",
        questions: [
            {
                question: "What is the output of printf(\"%d\", 5/2); ?",
                options: ["2", "2.5", "3", "Error"],
                answer: 0
            },
            {
                question: "Which is not a keyword in C?",
                options: ["int", "float", "string", "char"],
                answer: 2
            },
            {
                question: "What does sizeof(int) typically return on a 32-bit system?",
                options: ["2", "4", "8", "Depends"],
                answer: 1
            },
            {
                question: "Which function is used to read a string in C?",
                options: ["scanf", "gets", "fgets", "All of the above"],
                answer: 3
            },
            {
                question: "What is the correct way to declare a pointer in C?",
                options: ["int *p;", "int p*;", "pointer int p;", "int p;"],
                answer: 0
            }
        ]
    },
    cpp: {
        title: "C++ Programming Quiz",
        questions: [
            {
                question: "Which operator is used for dynamic memory allocation in C++?",
                options: ["new", "malloc", "alloc", "create"],
                answer: 0
            },
            {
                question: "What is the extension of C++ files?",
                options: [".c", ".cpp", ".cxx", ".cc"],
                answer: 1
            },
            {
                question: "Which of the following is not a C++ keyword?",
                options: ["class", "struct", "union", "object"],
                answer: 3
            },
            {
                question: "What is the use of 'cout' in C++?",
                options: ["Input", "Output", "File handling", "None"],
                answer: 1
            },
            {
                question: "Which header file is required for string operations in C++?",
                options: ["string", "cstring", "iostream", "sstream"],
                answer: 0
            }
        ]
    },
    html: {
        title: "HTML Quiz",
        questions: [
            {
                question: "What does HTML stand for?",
                options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language"],
                answer: 0
            },
            {
                question: "Which tag is used to create a hyperlink?",
                options: ["link", "a", "href", "url"],
                answer: 1
            },
            {
                question: "What is the correct HTML element for the largest heading?",
                options: ["h1", "heading", "h6", "head"],
                answer: 0
            },
            {
                question: "Which attribute is used to provide an alternative text for an image?",
                options: ["alt", "src", "title", "href"],
                answer: 0
            },
            {
                question: "What is the purpose of the <br> tag?",
                options: ["Break line", "Bold text", "Italic text", "Paragraph"],
                answer: 0
            }
        ]
    },
    js: {
        title: "JavaScript Quiz",
        questions: [
            {
                question: "Which keyword is used to declare a variable in JavaScript?",
                options: ["var", "let", "const", "All of the above"],
                answer: 3
            },
            {
                question: "What is the output of console.log(typeof null); ?",
                options: ["null", "object", "undefined", "string"],
                answer: 1
            },
            {
                question: "Which method is used to add an element to the end of an array?",
                options: ["push()", "pop()", "shift()", "unshift()"],
                answer: 0
            },
            {
                question: "What does '===' operator do in JavaScript?",
                options: ["Assigns value", "Compares value and type", "Compares value only", "None"],
                answer: 1
            },
            {
                question: "Which function is used to parse a string to an integer?",
                options: ["parseInt()", "parseFloat()", "Number()", "All of the above"],
                answer: 0
            }
        ]
    },
    os: {
        title: "Operating Systems Quiz",
        questions: [
            {
                question: "What is the main function of an operating system?",
                options: ["Manage hardware", "Run applications", "Provide user interface", "All of the above"],
                answer: 3
            },
            {
                question: "Which scheduling algorithm is preemptive?",
                options: ["FCFS", "SJF", "Round Robin", "Priority"],
                answer: 2
            },
            {
                question: "What is a deadlock in OS?",
                options: ["Infinite loop", "Resource conflict", "System crash", "Memory leak"],
                answer: 1
            },
            {
                question: "Which component manages memory in OS?",
                options: ["CPU", "RAM", "MMU", "Disk"],
                answer: 2
            },
            {
                question: "What is virtual memory?",
                options: ["Physical RAM", "Extended RAM using disk", "Cache memory", "ROM"],
                answer: 1
            }
        ]
    }
};

let currentQuiz = null;
let currentQuestionIndex = 0;
let userAnswers = [];
let userName = '';

function startApp() {
    userName = document.getElementById('user-name').value.trim();
    if (userName === '') {
        alert('Please enter your name.');
        return;
    }
    document.getElementById('name-input').style.display = 'none';
    document.getElementById('welcome').style.display = 'block';
    document.getElementById('welcome-msg').textContent = `Welcome ${userName} to the Quiz Webpage!`;
}

function startQuiz(quizKey) {
    currentQuiz = quizzes[quizKey];
    currentQuestionIndex = 0;
    userAnswers = new Array(currentQuiz.questions.length).fill(null);
    document.getElementById('welcome').style.display = 'none';
    document.getElementById('quiz').style.display = 'block';
    document.getElementById('results').style.display = 'none';
    document.getElementById('quiz-title').textContent = currentQuiz.title;
    showQuestion();
}

function showQuestion() {
    const question = currentQuiz.questions[currentQuestionIndex];
    const container = document.getElementById('question-container');
    container.innerHTML = `
        <div class="question">
            <p>${currentQuestionIndex + 1}. ${question.question}</p>
            <div class="options">
                ${question.options.map((option, index) => `
                    <label>
                        <input type="radio" name="answer" value="${index}" ${userAnswers[currentQuestionIndex] === index ? 'checked' : ''}>
                        ${option}
                    </label>
                `).join('')}
            </div>
        </div>
    `;
    document.getElementById('prev-btn').disabled = currentQuestionIndex === 0;
    document.getElementById('next-btn').style.display = currentQuestionIndex < currentQuiz.questions.length - 1 ? 'inline-block' : 'none';
    document.getElementById('submit-btn').style.display = currentQuestionIndex === currentQuiz.questions.length - 1 ? 'inline-block' : 'none';
}

function nextQuestion() {
    saveAnswer();
    if (currentQuestionIndex < currentQuiz.questions.length - 1) {
        currentQuestionIndex++;
        showQuestion();
    }
}

function prevQuestion() {
    saveAnswer();
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showQuestion();
    }
}

function saveAnswer() {
    const selected = document.querySelector('input[name="answer"]:checked');
    userAnswers[currentQuestionIndex] = selected ? parseInt(selected.value) : null;
}

function submitQuiz() {
    saveAnswer();
    let score = 0;
    let wrongQuestions = [];
    userAnswers.forEach((answer, index) => {
        if (answer === currentQuiz.questions[index].answer) {
            score++;
        } else {
            wrongQuestions.push({
                question: currentQuiz.questions[index].question,
                userAnswer: answer !== null ? currentQuiz.questions[index].options[answer] : 'Not answered',
                correctAnswer: currentQuiz.questions[index].options[currentQuiz.questions[index].answer]
            });
        }
    });
    document.getElementById('quiz').style.display = 'none';
    document.getElementById('results').style.display = 'block';
    document.getElementById('score').textContent = `You scored ${score} out of ${currentQuiz.questions.length}`;
    
    const wrongContainer = document.getElementById('wrong-questions');
    if (wrongQuestions.length > 0) {
        wrongContainer.innerHTML = '<h3>Wrong Questions:</h3>' + wrongQuestions.map(wq => `
            <div>
                <p><strong>Question:</strong> ${wq.question}</p>
                <p><strong>Your Answer:</strong> ${wq.userAnswer}</p>
                <p><strong>Correct Answer:</strong> ${wq.correctAnswer}</p>
            </div>
        `).join('');
    } else {
        wrongContainer.innerHTML = '<p>All answers were correct!</p>';
    }
}

function resetQuiz() {
    document.getElementById('welcome').style.display = 'block';
    document.getElementById('quiz').style.display = 'none';
    document.getElementById('results').style.display = 'none';
}