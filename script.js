// Intersection Observer for Reveal Animations
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => observer.observe(el));

    // Nav Background Change
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        if (nav) {
            if (window.scrollY > 50) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        }
    });

    // Check if we need to load results
    if (window.location.pathname.includes('results.html')) {
        processResults();
    }
});

// Interactive Quiz Logic
const questions = [
    {
        id: 'gpa',
        question: "What is your current GPA (or percentage)?",
        options: [
            { text: "3.7+ / 4.0 (Top tier)", score: 10, tag: 'academic' },
            { text: "3.3 - 3.6 (Competitive)", score: 7, tag: 'academic' },
            { text: "3.0 - 3.2 (Needs backing)", score: 4, tag: 'academic' },
            { text: "Below 3.0 (Difficult for GKS)", score: 1, tag: 'academic' }
        ]
    },
    {
        id: 'research',
        question: "How much research experience do you have?",
        options: [
            { text: "Published papers / Patents", score: 10, tag: 'exposure' },
            { text: "Lab internship / Final year project", score: 8, tag: 'exposure' },
            { text: "Basic academic projects", score: 5, tag: 'exposure' },
            { text: "No experience yet", score: 1, tag: 'exposure' }
        ]
    },
    {
        id: 'language',
        question: "What is your Korean language level (TOPIK)?",
        options: [
            { text: "Level 5 or 6 (Advanced)", score: 10, tag: 'language' },
            { text: "Level 3 or 4 (Intermediate)", score: 7, tag: 'language' },
            { text: "Level 1 or 2 (Basic)", score: 3, tag: 'language' },
            { text: "Don't know any Korean", score: 1, tag: 'language' }
        ]
    },
    {
        id: 'sop',
        question: "How ready is your Statement of Purpose (SOP)?",
        options: [
            { text: "Done and reviewed by experts", score: 10, tag: 'strategy' },
            { text: "First draft ready", score: 6, tag: 'strategy' },
            { text: "Brainstorming ideas", score: 3, tag: 'strategy' },
            { text: "Not started", score: 0, tag: 'strategy' }
        ]
    },
    {
        id: 'budget',
        question: "Do you have a clear budget for your stay in Korea?",
        options: [
            { text: "Fully funded by scholarship/self", score: 10, tag: 'finance' },
            { text: "Have partial funds", score: 7, tag: 'finance' },
            { text: "Looking for scholarships primarily", score: 5, tag: 'finance' },
            { text: "No plan for finances yet", score: 2, tag: 'finance' }
        ]
    },
    {
        id: 'recommendation',
        question: "Do you have strong LORs (Letters of Recommendation)?",
        options: [
            { text: "From Professors/Bosses who know me well", score: 10, tag: 'strategy' },
            { text: "Have general letters", score: 6, tag: 'strategy' },
            { text: "Know who to ask", score: 4, tag: 'strategy' },
            { text: "No idea who will recommend me", score: 1, tag: 'strategy' }
        ]
    },
    {
        id: 'projects',
        question: "Have you participated in any international projects/contests?",
        options: [
            { text: "Yes, won awards/participated", score: 10, tag: 'exposure' },
            { text: "Participated locally", score: 7, tag: 'exposure' },
            { text: "Built some side projects", score: 5, tag: 'exposure' },
            { text: "Nothing major yet", score: 2, tag: 'exposure' }
        ]
    },
    {
        id: 'university',
        question: "Have you selected your target Korean universities?",
        options: [
            { text: "Top 3 selected with lab research", score: 10, tag: 'academic' },
            { text: "Have a general list", score: 7, tag: 'academic' },
            { text: "Vaguely know a few", score: 4, tag: 'academic' },
            { text: "Not even started", score: 1, tag: 'academic' }
        ]
    },
    {
        id: 'motivation',
        question: "Why do you want to study in Korea primarily?",
        options: [
            { text: "Advanced research labs/Technology", score: 10, tag: 'intent' },
            { text: "Career opportunities after GKS", score: 8, tag: 'intent' },
            { text: "Cultural interest / Language", score: 5, tag: 'intent' },
            { text: "Not sure, sounds like a good idea", score: 2, tag: 'intent' }
        ]
    },
    {
        id: 'extracurricular',
        question: "Any leadership or volunteering roles?",
        options: [
            { text: "Led teams / Founded club", score: 10, tag: 'intent' },
            { text: "Active team member", score: 7, tag: 'intent' },
            { text: "Some volunteering", score: 5, tag: 'intent' },
            { text: "None", score: 2, tag: 'intent' }
        ]
    },
    {
        id: 'english',
        question: "What is your English proficiency (IELTS/TOEFL)?",
        options: [
            { text: "7.5+ IELTS / 100+ TOEFL", score: 10, tag: 'language' },
            { text: "6.5 - 7.0 IELTS", score: 8, tag: 'language' },
            { text: "Basic English skills", score: 4, tag: 'language' },
            { text: "No certificate", score: 2, tag: 'language' }
        ]
    }
];

let currentQuestion = 0;
let quizAnswers = [];

function startQuiz() {
    const startDiv = document.getElementById('quiz-start');
    const questionsDiv = document.getElementById('quiz-questions');
    if (startDiv && questionsDiv) {
        startDiv.style.display = 'none';
        questionsDiv.style.display = 'block';
        showQuestion();
    }
}

function showQuestion() {
    const q = questions[currentQuestion];
    const container = document.getElementById('quiz-questions');
    if (!container) return;

    container.innerHTML = `
        <div class="question-slide">
            <p style="font-size: 0.9rem; color: var(--accent); margin-bottom: 0.5rem; text-transform: uppercase; font-weight: 800;">Step ${currentQuestion + 1} of ${questions.length}</p>
            <h3 style="margin-bottom: 2.5rem; font-size: 2rem; color: var(--primary);">${q.question}</h3>
            <div id="options-container"></div>
        </div>
    `;

    const optionsContainer = container.querySelector('#options-container');
    q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.style.padding = '1.4rem';
        btn.style.marginBottom = '1rem';
        btn.innerText = opt.text;
        btn.onclick = () => selectOption(opt);
        optionsContainer.appendChild(btn);
    });
}

function selectOption(option) {
    quizAnswers.push({ id: questions[currentQuestion].id, ...option });
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        // Store results and redirect
        localStorage.setItem('koreaQuizResults', JSON.stringify(quizAnswers));
        window.location.href = 'results.html';
    }
}

function processResults() {
    const stored = localStorage.getItem('koreaQuizResults');
    if (!stored) {
        window.location.href = 'quiz.html';
        return;
    }

    const answers = JSON.parse(stored);
    const totalScore = answers.reduce((sum, a) => sum + a.score, 0);
    const maxScore = questions.length * 10;
    const percentage = (totalScore / maxScore) * 100;

    const title = document.getElementById('result-title');
    const desc = document.getElementById('result-desc');
    const content = document.getElementById('result-content');
    const gapsList = document.getElementById('gaps-list');
    const fixesList = document.getElementById('fixes-list');
    const scholarshipSection = document.getElementById('scholarship-section');

    if (!title || !desc || !content) return;

    // Show content
    content.style.display = 'block';

    if (percentage >= 85) {
        title.innerHTML = "Elite K-Ready Candidate! 👑";
        desc.innerText = "You are in the top tier! Your profile is highly competitive for GKS. You've earned an 'Elite Scholarship' for our partners.";
        showScholarship('ELITE-20', '20% Scholarship for The Korean Academy');
    } else if (percentage >= 70) {
        title.innerHTML = "Strong Profile! ✨";
        desc.innerText = "You have a solid foundation! A few strategic refinements and you're ready to dominate the application pool.";
        showScholarship('KREADY-10', '10% Discount for The Korean Academy');
    } else if (percentage >= 50) {
        title.innerText = "Potential Identified! 📈";
        desc.innerText = "You have clear goals but significant gaps in your execution. Let's fix your strategy before you apply.";
        showScholarship('KSTART-5', '5% Welcome Discount for The Korean Academy');
    } else {
        title.innerText = "Roadmap Needed 🛠️";
        desc.innerText = "You're in the early stages. Applying now would be premature. We've unlocked a special guidance discount for you.";
        showScholarship('ROADMAP-FREE', 'Free Profile Consultation (Limited Time)');
    }

    // Dynamic Gaps & Fixes
    const gaps = [];
    const fixes = [];

    answers.forEach(a => {
        if (a.score < 7) {
            if (a.tag === 'academic') {
                gaps.push("Academic profile needs more distinction.");
                fixes.push("Apply for thekoreanacad.com specialized research track.");
            }
            if (a.tag === 'exposure') {
                gaps.push("Lack of high-impact international exposure.");
                fixes.push("Join an interdisciplinary project mentorship session.");
            }
            if (a.tag === 'language') {
                gaps.push("Language level is a bottleneck for TOP tiers.");
                fixes.push("Start intensive TOPIK prep at thekoreanacad.com.");
            }
            if (a.tag === 'strategy') {
                gaps.push("Application documents (SOP/LOR) lack a 'hook'.");
                fixes.push("Get a detailed SOP audit from our expert team.");
            }
        }
    });

    if (gaps.length === 0) {
        gaps.push("No major gaps. Only strategic polishing needed.");
        fixes.push("Focus on the 'Research Dedicated' platform for niche matching.");
    }

    gapsList.innerHTML = '';
    fixesList.innerHTML = '';

    const uniqueGaps = [...new Set(gaps)];
    const uniqueFixes = [...new Set(fixes)];

    uniqueGaps.forEach(g => {
        const li = document.createElement('li');
        li.style.marginBottom = '1rem';
        li.innerHTML = `<i class="fas fa-times" style="color: var(--accent); margin-right: 10px;"></i> ${g}`;
        gapsList.appendChild(li);
    });

    uniqueFixes.forEach(f => {
        const li = document.createElement('li');
        li.style.marginBottom = '1rem';
        li.innerHTML = `<i class="fas fa-check" style="color: var(--primary); margin-right: 10px;"></i> ${f}`;
        fixesList.appendChild(li);
    });
}

function calculateScholarship() {
    const programSelect = document.getElementById('program-select');
    const couponInput = document.getElementById('coupon-input');
    const resultDiv = document.getElementById('calculator-result');
    const breakdown = document.getElementById('calc-breakdown');
    const finalPrice = document.getElementById('calc-final-price');
    const bonusText = document.getElementById('calc-bonus');

    if (!programSelect || !couponInput || !resultDiv) return;

    const basePrice = parseInt(programSelect.value);
    const code = couponInput.value.trim().toUpperCase();
    let discountPercent = 0;

    if (code === 'ELITE-20') discountPercent = 20;
    else if (code === 'KREADY-10') discountPercent = 10;
    else if (code === 'KSTART-5') discountPercent = 5;
    else if (code === 'ROADMAP-FREE') discountPercent = 0; // Special case

    const discountAmount = (basePrice * discountPercent) / 100;
    const discountedPrice = basePrice - discountAmount;

    resultDiv.style.display = 'block';
    breakdown.innerText = `Base: ₹${basePrice.toLocaleString()} - ${discountPercent}% Discount`;
    finalPrice.innerText = `Final Fee: ₹${discountedPrice.toLocaleString()}`;

    if (basePrice === 15000) {
        bonusText.innerHTML = "<i class='fas fa-gift'></i> BONUS: You are automatically selected for the Research Lab!";
    } else {
        bonusText.innerText = "";
    }
}

function showScholarship(code, text) {
    const section = document.getElementById('scholarship-section');
    if (!section) return;

    section.innerHTML = `
        <div class="glass" style="background: rgba(0, 71, 160, 0.05); padding: 3rem; border-radius: 24px; border: 2px solid var(--accent); margin-top: 3rem; text-align: center;">
            <h2 style="margin-bottom: 1rem; color: var(--primary);">🎁 Your Exclusive Offer</h2>
            <p style="font-size: 1.2rem; margin-bottom: 2rem;">${text}</p>
            <div style="background: #fff; border: 2px dashed var(--accent); padding: 1.5rem; display: inline-block; border-radius: 12px; margin-bottom: 2rem;">
                <span style="font-size: 2rem; font-weight: 800; color: var(--accent); letter-spacing: 5px;">${code}</span>
            </div>
            <p style="margin-bottom: 2rem; opacity: 0.8;">Use this code on <a href="https://thekoreanacad.com" target="_blank" style="color: var(--primary); font-weight: 800;">thekoreanacad.com</a></p>
            <a href="https://thekoreanacad.com" class="cta-button">Claim My Scholarship</a>
        </div>
    `;
}
