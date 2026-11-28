// ===== Фоновые лепестки и сердечки =====
const petalsEl = document.getElementById('petals');
const heartsBgEl = document.getElementById('heartsBg');

const petalChars = ['✿', '❀', '✾', '❁', '✦'];
const heartChars = ['❤', '♡', '❥'];

function createFloaters(container, chars, count, animName) {
    for (let i = 0; i < count; i++) {
        const el = document.createElement('span');
        el.textContent = chars[Math.floor(Math.random() * chars.length)];
        el.style.left = Math.random() * 100 + '%';
        el.style.fontSize = (0.8 + Math.random() * 1.5) + 'rem';
        el.style.animationDuration = (12 + Math.random() * 15) + 's';
        el.style.animationDelay = (Math.random() * 15) + 's';
        el.className = animName === 'down' ? 'petal' : 'heart-bg';
        container.appendChild(el);
    }
}

createFloaters(petalsEl, petalChars, 14, 'down');
createFloaters(heartsBgEl, heartChars, 12, 'up');

// ===== Счётчик биткоинов =====
const momPhoto = document.getElementById('momPhoto');
const btcValue = document.getElementById('btcValue');
const bitcoinCounter = document.getElementById('bitcoinCounter');
const photoOverlay = document.getElementById('photoOverlay');
const clickHeartsEl = document.getElementById('clickHearts');
const toast = document.getElementById('toast');

let btcCount = 0;
let clickCount = 0;

try {
    const saved = localStorage.getItem('momBtcCount');
    if (saved) {
        btcCount = parseInt(saved, 10) || 0;
        btcValue.textContent = btcCount;
    }
} catch (e) {}

const messages = [
    'Мама, малодец! ❤️',
    '+1 биткоин для мамы! ₿',
    'Ты — босс! ✨',
    'Урааа! 💛',
    'Ещё один биткоин! 🎁',
    'Мама — криптан! 🌼',
    'Ты заслуживаешь всё! 👑',
    'Спасибо ! ❤',
];

function showToast(text) {
    toast.textContent = text;
    toast.classList.add('show');
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => toast.classList.remove('show'), 1800);
}

function spawnHeart(x, y) {
    const heart = document.createElement('span');
    heart.className = 'fly-heart';
    heart.textContent = ['❤', '♡', '✿', '✦', '❥'][Math.floor(Math.random() * 5)];
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.setProperty('--tx', (Math.random() * 160 - 80) + 'px');
    heart.style.setProperty('--ty', (-80 - Math.random() * 120) + 'px');
    heart.style.setProperty('--rot', (Math.random() * 120 - 60) + 'deg');
    heart.style.fontSize = (1.2 + Math.random() * 1.2) + 'rem';
    heart.style.color = Math.random() > 0.5 ? '#f4c430' : '#e8b923';
    clickHeartsEl.appendChild(heart);
    setTimeout(() => heart.remove(), 1300);
}

function handlePhotoClick() {
    btcCount++;
    btcValue.textContent = btcCount;
    try { localStorage.setItem('momBtcCount', btcCount); } catch (err) {}

    bitcoinCounter.classList.remove('bump');
    void bitcoinCounter.offsetWidth;
    bitcoinCounter.classList.add('bump');

    photoOverlay.classList.add('hidden');

    const rect = momPhoto.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const heartCount = 3 + Math.floor(Math.random() * 3);
    for (let i = 0; i < heartCount; i++) {
        setTimeout(() => {
            spawnHeart(
                centerX + (Math.random() * 100 - 50),
                centerY + (Math.random() * 100 - 50)
            );
        }, i * 60);
    }

    clickCount++;
    if (clickCount === 1) showToast('Отличный старт! Продолжай! 💛');
    else if (clickCount === 10) showToast('10 биткоинов! Мама рада! 🎉');
    else if (clickCount % 5 === 0) showToast(messages[Math.floor(Math.random() * messages.length)]);
    else if (Math.random() > 0.7) showToast(messages[Math.floor(Math.random() * messages.length)]);
}

momPhoto.addEventListener('click', handlePhotoClick);

momPhoto.addEventListener('error', () => {
    momPhoto.style.display = 'none';
    const frame = momPhoto.parentElement;
    const placeholder = document.createElement('div');
    placeholder.style.cssText = `
        width: 100%; height: 100%; border-radius: 50%;
        display: flex; align-items: center; justify-content: center;
        color: #0e0c0a; font-size: 3rem; font-weight: 700;
        background: linear-gradient(135deg, #f4c430, #c9a227);
    `;
    placeholder.textContent = '❤';
    frame.appendChild(placeholder);
});

const card = document.querySelector('.card');
document.addEventListener('mousemove', (e) => {
    if (window.innerWidth < 768) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 8;
    const y = (e.clientY / window.innerHeight - 0.5) * 8;
    card.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
});
document.addEventListener('mouseleave', () => {
    card.style.transform = 'rotateY(0) rotateX(0)';
});
