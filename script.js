const target = new Date("2026-12-12T00:00:00+03:00").getTime();
function updateCountdown() {
    const dist = target - Date.now(), cd = document.getElementById("countdown");
    if (!cd) return;
    if (dist <= 0) { cd.innerHTML = "🎉 IT'S OUR BIRTHDAY! HAPPY DEC 12TH! 🎂"; return; }
    document.getElementById("days").innerText = String(Math.floor(dist / 86400000)).padStart(2, '0');
    document.getElementById("hours").innerText = String(Math.floor((dist % 86400000) / 3600000)).padStart(2, '0');
    document.getElementById("minutes").innerText = String(Math.floor((dist % 3600000) / 60000)).padStart(2, '0');
    document.getElementById("seconds").innerText = String(Math.floor((dist % 60000) / 1000)).padStart(2, '0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

const sky = document.getElementById('sky-canvas');
const stars = ['✦', '★', '✧', '✨', '💫'];
const colors = ['#ffb703', '#ff006e', '#ffbe0b', '#fb5607', '#ff4d6d', '#8338ec'];
const emojis = ['🎈', '❤️', '🎀', '💖', '🎈', '🥰', '🎂', '💕', '✨'];

function spawnStar() {
    if (!sky) return;
    const s = document.createElement('div');
    s.className = 'star-confetti';
    s.innerText = stars[Math.floor(Math.random() * stars.length)];
    s.style.left = Math.random() * 98 + 'vw';
    s.style.color = colors[Math.floor(Math.random() * colors.length)];
    const d = Math.random() * 3.5 + 4;
    s.style.animationDuration = d + 's';
    sky.appendChild(s);
    setTimeout(() => s.remove(), d * 1000);
}

function spawnLove() {
    if (!sky) return;
    const el = document.createElement('div');
    el.className = 'floating-item';
    el.innerText = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.left = Math.random() * 95 + 'vw';
    el.style.fontSize = (Math.random() * 18 + 26) + 'px';
    const d = Math.random() * 4.5 + 5.5;
    el.style.animationDuration = d + 's';
    sky.appendChild(el);
    setTimeout(() => el.remove(), d * 1000);
}

setInterval(spawnStar, 160);
setInterval(spawnLove, 450);

let opened = false, currentIdx = 0;

function openSurprise() {
    const song = document.getElementById('rayvanny-song');
    if (song) song.play().catch(() => {});
    if (opened) return;
    opened = true;
    const burst = document.getElementById('burst-layer');
    if (burst) {
        const b = document.createElement('div');
        b.className = 'burst-center';
        b.innerHTML = '<span class="mega-heart">❤️</span><div class="mega-text">HAPPY BIRTHDAY! 🎉</div>';
        burst.appendChild(b);
        setTimeout(() => b.remove(), 2500);
    }
    const intro = document.getElementById('intro-screen'), stage = document.getElementById('stage-wrapper');
    if (intro) {
        intro.style.opacity = '0';
        setTimeout(() => {
            intro.classList.add('hidden');
            if (stage) { stage.classList.remove('hidden'); initSlideshow(); }
        }, 550);
    }
}

function renderSlide(idx) {
    const [src, who, cap, title, body, emoji, cls, fname] = slides[idx];
    const img = document.getElementById('slide-img'), txt = document.getElementById('text-side');
    if (!img) return;
    img.style.opacity = '0.2'; if (txt) txt.style.opacity = '0.2';
    img.classList.remove('zooming');
    setTimeout(() => {
        img.src = src; img.style.opacity = '1'; void img.offsetWidth; img.classList.add('zooming');
        document.getElementById('who-badge').innerText = who;
        document.getElementById('frame-caption').innerText = cap;
        document.getElementById('msg-title').innerText = title;
        document.getElementById('msg-body').innerText = body;
        if (txt) txt.style.opacity = '1';
    }, 220);
    document.getElementById('media-side').className = 'cute-frame ' + cls;
    document.getElementById('slide-emoji').innerText = emoji;
    document.getElementById('filter-chip').innerText = fname;
    document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === idx));
    const fill = document.getElementById('timer-fill');
    if (fill) {
        fill.style.transition = 'none'; fill.style.width = '0%'; void fill.offsetWidth;
        fill.style.transition = 'width 4000ms linear'; fill.style.width = '100%';
    }
}

function initSlideshow() {
    const box = document.getElementById('slide-dots');
    if (box) box.innerHTML = slides.map((_, i) => `<span class="dot ${i === 0 ? 'active' : ''}"></span>`).join('');
    renderSlide(0);
    setInterval(() => { currentIdx = (currentIdx + 1) % slides.length; renderSlide(currentIdx); }, 4000);
}
