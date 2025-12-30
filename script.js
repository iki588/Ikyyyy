let currentLevel = parseInt(localStorage.getItem('saved_lv')) || 0;
let score = parseInt(localStorage.getItem('saved_sc')) || 0;
let hints = localStorage.getItem('saved_hint') === null ? 3 : parseInt(localStorage.getItem('saved_hint'));
let lives = 3;

function loadGame() {
    localStorage.setItem('saved_lv', currentLevel);
    localStorage.setItem('saved_sc', score);
    localStorage.setItem('saved_hint', hints);

    if (currentLevel >= questions.length) {
        document.getElementById('question-text').innerText = "TAMAT! Kamu Raja Hewan!";
        return;
    }

    const q = questions[currentLevel];
    document.getElementById('level-display').innerText = currentLevel + 1;
    document.getElementById('score').innerText = score;
    document.getElementById('hint-display').innerText = hints;
    document.getElementById('lives').innerText = "❤️".repeat(lives);
    document.getElementById('question-text').innerText = q.q;

    // Tombol Bantuan
    document.getElementById('btn-hint').style.display = hints > 0 ? "block" : "none";

    // Jawaban Slot
    const slots = document.getElementById('answer-slots');
    slots.innerHTML = '';
    [...q.a].forEach(c => {
        const s = document.createElement('div');
        s.className = 'slot';
        if(c === ' ') s.style.opacity = '0';
        slots.appendChild(s);
    });

    // Pilihan Jawaban
    const opts = document.getElementById('options-container');
    opts.innerHTML = '';
    [...q.opts].sort(() => Math.random() - 0.5).forEach(o => {
        const b = document.createElement('button');
        b.className = 'btn-option';
        b.innerText = o;
        b.onclick = () => check(o);
        opts.appendChild(b);
    });
}

function check(val) {
    const q = questions[currentLevel];
    if (val === q.a) {
        confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
        score += 10;
        currentLevel++;
        if (currentLevel % 10 === 0) hints++; // Bonus tiap 10 level
        showFeedback("BENAR!", true);
        setTimeout(() => { hideFeedback(); loadGame(); }, 1200);
    } else {
        lives--;
        document.getElementById('lives').innerText = "❤️".repeat(lives);
        showFeedback("SALAH!", false);
        if (lives <= 0) {
            setTimeout(() => {
                alert(`NYAWA HABIS! Tetap di Level ${currentLevel + 1}`);
                lives = 3;
                hideFeedback();
                loadGame();
            }, 500);
        } else {
            setTimeout(hideFeedback, 800);
        }
    }
}

document.getElementById('btn-hint').onclick = () => {
    if (hints > 0) {
        hints--;
        check(questions[currentLevel].a);
    }
};

function showFeedback(t, w) {
    const f = document.getElementById('feedback-msg');
    f.innerText = t; f.style.color = w ? '#55efc4' : '#ff7675';
    f.classList.remove('hidden');
}
function hideFeedback() { document.getElementById('feedback-msg').classList.add('hidden'); }

loadGame();