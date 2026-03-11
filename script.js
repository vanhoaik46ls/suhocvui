const topicsData = [
    {
        id: "ls11-b3", grade: "Lớp 11", title: "Bài 3",
        subtitle: "Liên bang Xô viết sau CTTG2",
        icon: "🚩", color: "from-amber-100 to-orange-100",
        questions: [
            { question: "Liên bang Xô viết thành lập năm nào?", options: ["1917", "1922", "1945", "1991"], answer: 1, explanation: "Liên bang Xô viết được thành lập chính thức năm 1922." },
            { question: "Liên Xô là nhà nước XHCN đầu tiên?", options: ["Đúng", "Sai"], answer: 0, type: "tf", explanation: "Đúng, đây là nhà nước XHCN đầu tiên trên thế giới." }
        ],
        flashcards: [{ front: "1922", back: "Liên bang Xô viết ra đời" }],
        timeline: [{ year: 1922, event: "Thành lập Liên bang Xô viết" }, { year: 1945, event: "CNXH lan rộng sang Đông Âu" }]
    },
    {
        id: "ls12-b1", grade: "Lớp 12", title: "Bài 1",
        subtitle: "Liên hợp quốc (UN)",
        icon: "🌍", color: "from-sky-100 to-cyan-100",
        questions: [
            { question: "Trụ sở UN đặt ở đâu?", options: ["Paris", "New York", "London", "Geneva"], answer: 1, explanation: "Trụ sở chính của UN đặt tại New York, Mỹ." }
        ],
        flashcards: [{ front: "1945", back: "Thành lập Liên Hợp Quốc" }],
        timeline: [{ year: 1945, event: "Hiến chương Liên Hợp Quốc có hiệu lực" }]
    }
];

let currentXP = 120;
let currentTopic = null;
let currentQuestionIdx = 0;
let score = 0;

// Chuyển đổi màn hình
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    document.getElementById(`screen-${screenId}`).classList.remove('hidden');
    if(screenId === 'topics') renderTopics();
    window.scrollTo(0,0);
}

// Hiển thị danh sách chuyên đề
function renderTopics() {
    const grid = document.getElementById('topics-grid');
    const filter = document.getElementById('grade-filter').value;
    grid.innerHTML = '';

    topicsData.filter(t => filter === 'all' || t.grade === filter).forEach(topic => {
        const div = document.createElement('div');
        div.className = 'card';
        div.innerHTML = `
            <div class="card-header">
                <div class="card-icon">${topic.icon}</div>
                <small>${topic.grade}</small>
                <h3>${topic.title}</h3>
                <p>${topic.subtitle}</p>
            </div>
            <div class="grid" style="grid-template-columns: 1fr; gap: 10px;">
                <button class="btn-primary" onclick="startQuiz('${topic.id}')">Làm Quiz</button>
                <div class="grid" style="grid-template-columns: 1fr 1fr; gap: 10px;">
                    <button class="btn-secondary" onclick="startFlashcards('${topic.id}')">Thẻ nhớ</button>
                    <button class="btn-secondary" onclick="startTimeline('${topic.id}')">Sự kiện</button>
                </div>
            </div>
        `;
        grid.appendChild(div);
    });
}

// Logic Quiz
function startQuiz(id) {
    currentTopic = topicsData.find(t => t.id === id);
    currentQuestionIdx = 0;
    score = 0;
    showScreen('quiz');
    loadQuestion();
}

function loadQuestion() {
    const q = currentTopic.questions[currentQuestionIdx];
    document.getElementById('quiz-question').innerText = q.question;
    document.getElementById('quiz-info').innerText = `Câu ${currentQuestionIdx + 1}/${currentTopic.questions.length}`;
    document.getElementById('progress-fill').style.width = `${((currentQuestionIdx+1)/currentTopic.questions.length)*100}%`;
    
    const optionsDiv = document.getElementById('quiz-options');
    optionsDiv.innerHTML = '';
    document.getElementById('quiz-feedback').classList.add('hidden');

    q.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(i);
        optionsDiv.appendChild(btn);
    });
}

function checkAnswer(selectedIdx) {
    const q = currentTopic.questions[currentQuestionIdx];
    const isCorrect = selectedIdx === q.answer;
    
    if(isCorrect) {
        score++;
        currentXP += 10;
        document.getElementById('xp-count').innerText = currentXP;
    }

    document.getElementById('quiz-feedback').classList.remove('hidden');
    document.getElementById('feedback-text').innerText = isCorrect ? "✅ Chính xác! +10 XP" : "❌ Chưa đúng rồi!";
    document.getElementById('feedback-explanation').innerText = q.explanation;
    document.getElementById('quiz-score').innerText = `Điểm: ${score}`;
}

function nextQuestion() {
    currentQuestionIdx++;
    if(currentQuestionIdx < currentTopic.questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    showScreen('result');
    document.getElementById('result-topic-name').innerText = currentTopic.subtitle;
    document.getElementById('result-score').innerText = `${score}/${currentTopic.questions.length}`;
    document.getElementById('result-xp').innerText = `+${score * 10}`;
}

// Logic Flashcards
function startFlashcards(id) {
    const topic = topicsData.find(t => t.id === id);
    showScreen('flashcards');
    document.getElementById('flash-title').innerText = `Thẻ nhớ: ${topic.title}`;
    const grid = document.getElementById('flash-grid');
    grid.innerHTML = '';

    topic.flashcards.forEach(card => {
        const div = document.createElement('div');
        div.className = 'flashcard';
        div.innerHTML = `
            <div class="flashcard-inner">
                <div class="card-front">${card.front}</div>
                <div class="card-back">${card.back}</div>
            </div>
        `;
        div.onclick = () => div.classList.toggle('flipped');
        grid.appendChild(div);
    });
}

// Timeline
function startTimeline(id) {
    const topic = topicsData.find(t => t.id === id);
    showScreen('timeline');
    const list = document.getElementById('timeline-list');
    list.innerHTML = '';
    topic.timeline.forEach(item => {
        const div = document.createElement('div');
        div.style = "background: white; margin-bottom: 15px; padding: 20px; border-radius: 20px; display: flex; gap: 20px; align-items: center;";
        div.innerHTML = `<b style="background: var(--primary); color: white; padding: 10px; border-radius: 12px; min-width: 60px; text-align: center;">${item.year}</b> <span>${item.event}</span>`;
        list.appendChild(div);
    });
}

// Khởi tạo mặc định
showScreen('home');