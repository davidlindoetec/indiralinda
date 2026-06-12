// ===== CONFIGURAÇÃO =====
// Data de início do relacionamento (9 de abril de 2026)
const START_DATE = new Date('2026-04-09T00:00:00');

// ===== ELEMENTOS DO DOM =====
const splashScreen = document.getElementById('splash-screen');
const mainContent = document.getElementById('main-content');
const audio = document.getElementById('audio');
const playBtn = document.getElementById('play-btn');
const playIcon = document.getElementById('play-icon');
const progressBar = document.querySelector('.progress-bar');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('current-time');

// ===== SPLASH SCREEN =====
// Ao clicar na tela de entrada, inicia a música e revela o conteúdo
splashScreen.addEventListener('click', () => {
    // Esconde a splash screen
    splashScreen.classList.add('hidden');
    
    // Mostra o conteúdo principal
    mainContent.classList.remove('hidden');
    
    // Tenta tocar a música (permitido após interação do usuário)
    audio.play().then(() => {
        playIcon.textContent = '⏸';
    }).catch(() => {
        // Se falhar, não faz nada — o usuário pode usar o botão play
        playIcon.textContent = '▶';
    });

    // Inicia as animações de scroll
    initScrollAnimations();
});

// ===== CONTADOR EM TEMPO REAL =====
function updateCounter() {
    const now = new Date();
    
    let years = now.getFullYear() - START_DATE.getFullYear();
    let months = now.getMonth() - START_DATE.getMonth();
    let days = now.getDate() - START_DATE.getDate();
    let hours = now.getHours() - START_DATE.getHours();
    let minutes = now.getMinutes() - START_DATE.getMinutes();
    let seconds = now.getSeconds() - START_DATE.getSeconds();

    // Ajustes para valores negativos
    if (seconds < 0) {
        seconds += 60;
        minutes--;
    }
    if (minutes < 0) {
        minutes += 60;
        hours--;
    }
    if (hours < 0) {
        hours += 24;
        days--;
    }
    if (days < 0) {
        // Pega o último dia do mês anterior
        const lastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += lastMonth.getDate();
        months--;
    }
    if (months < 0) {
        months += 12;
        years--;
    }

    // Atualiza o DOM
    document.getElementById('years').textContent = Math.max(0, years);
    document.getElementById('months').textContent = Math.max(0, months);
    document.getElementById('days').textContent = Math.max(0, days);
    document.getElementById('hours').textContent = Math.max(0, hours);
    document.getElementById('minutes').textContent = Math.max(0, minutes);
    document.getElementById('seconds').textContent = Math.max(0, seconds);
}

// Atualiza o contador a cada segundo
setInterval(updateCounter, 1000);
updateCounter();

// ===== PLAYER DE MÚSICA =====
// Botão Play/Pause
playBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        playIcon.textContent = '⏸';
    } else {
        audio.pause();
        playIcon.textContent = '▶';
    }
});

// Atualiza a barra de progresso
audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
        const percent = (audio.currentTime / audio.duration) * 100;
        progress.style.width = percent + '%';
        
        // Atualiza o tempo atual
        const mins = Math.floor(audio.currentTime / 60);
        const secs = Math.floor(audio.currentTime % 60);
        currentTimeEl.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
    }
});

// Clique na barra de progresso para pular
progressBar.addEventListener('click', (e) => {
    const rect = progressBar.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    audio.currentTime = percent * audio.duration;
});

// Quando a música termina, reseta o ícone
audio.addEventListener('ended', () => {
    playIcon.textContent = '▶';
    progress.style.width = '0%';
    currentTimeEl.textContent = '0:00';
});

// ===== ANIMAÇÕES DE SCROLL (Fade-in) =====
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    fadeElements.forEach(el => observer.observe(el));
}

// ===== EFEITO PARALLAX SUAVE NO HERO (opcional) =====
window.addEventListener('scroll', () => {
    const hero = document.getElementById('hero');
    if (hero) {
        const scrolled = window.pageYOffset;
        hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
    }
});
