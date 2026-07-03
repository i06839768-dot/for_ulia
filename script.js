// ==========================================================================
/* 1. СЛУЖБА СПОВІЩЕНЬ В ТЕЛЕГРАМ */
// ==========================================================================
window.addEventListener('DOMContentLoaded', () => {
    sendTelegramNotification();
    setupMobileEvents(); // Ініціалізація запускника відео
});

function sendTelegramNotification() {
  const TELEGRAM_BOT_TOKEN = '8850556661:AAF04w2HB50XH7V4F2BAgPo_zQyftIk2Jwc'; 
    const TELEGRAM_CHAT_ID = '1687724514';
    
    if(TELEGRAM_BOT_TOKEN.includes('ТВІЙ_')) return;

    const message = `🔔 Твоя кохана зайшла на сайт запрошення! ❤️\nЧас: ${new Date().toLocaleTimeString()}`;
    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

    fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: message })
    }).catch(err => console.log('Помилка сповіщення.'));
}

// ==========================================================================
/* 2. КЕРУВАННЯ ВІДЕО ОВЕРЛЕЄМ (ГАРАНТОВАНИЙ ЗАПУСК НА МОБІЛЬНИХ) */
// ==========================================================================
const video = document.getElementById('intro-video');
const videoOverlay = document.getElementById('video-overlay');
const clickPrompt = document.getElementById('click-prompt');

function setupMobileEvents() {
    if (!clickPrompt || !video) return;
    
    // Створюємо єдину функцію для обробки натискання
    const handleVideoLaunch = (e) => {
        e.preventDefault();
        e.stopPropagation();

        // Крок 1: Тимчасово вмикаємо mute, щоб обійти залізне блокування iOS/Android
        video.muted = true;
        
        // Крок 2: Запускаємо відтворення
        video.play().then(() => {
            // Крок 3: Як тільки відео пішло — миттєво вмикаємо звук і задаємо гучність
            video.muted = false;
            video.volume = 0.4;
            
            // Ховаємо кнопку
            clickPrompt.style.display = 'none';
            
            // Налаштовуємо дію після завершення відео
            video.onended = function() {
                closeVideo();
            };
        }).catch(error => {
            console.log("Спроба другого обходу блокування...");
            // Резервний варіант, якщо девайс зовсім старий — грати без звуку
            video.muted = true;
            video.play();
            clickPrompt.style.style.display = 'none';
        });
    };

    // Прив'язуємо подію до кнопки для всіх типів екранів
    clickPrompt.addEventListener('click', handleVideoLaunch);
    clickPrompt.addEventListener('touchstart', handleVideoLaunch, { passive: false });
}

function closeVideo(event) {
    if (event) { e = event || window.event; e.stopPropagation(); }
    if (videoOverlay) {
        videoOverlay.style.opacity = '0';
        setTimeout(() => {
            videoOverlay.style.display = 'none';
            if (video) video.pause();
            
            // Перевірка пристрою
            if (window.innerWidth > 850) {
                revealPolaroidsPC();
            } else {
                startTypewriterScreen1();
            }
        }, 600);
    }
}

// Поява картинок для комп'ютерів
function revealPolaroidsPC() {
    const cards = document.querySelectorAll('.polaroid-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('reveal');
            if (index === cards.length - 1) {
                setTimeout(startTypewriterScreen1, 500);
            }
        }, index * 200); 
    });
}

// Запуск друку тексту під замком
function startTypewriterScreen1() {
    const lockText = "Наші неймовірні миті разом";
    typeWriter(lockText, "typewriter-lock", 40, () => {
        const subHint = document.getElementById('sub-hint');
        if (subHint) subHint.style.opacity = '1';
    });
}

function typeWriter(text, elementId, speed, callback) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    element.innerHTML = "";
    let i = 0;
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else {
            if (callback) callback();
        }
    }
    type();
}

// ВІДКРИТТЯ МОДАЛКИ ПАРОЛЯ
function openModal(event) {
    if (videoOverlay && videoOverlay.style.display !== 'none') return;
    document.getElementById('password-modal').style.display = 'flex';
}

function checkPassword() {
    const enteredPassword = document.getElementById('password-input').value;
    const correctPassword = "Changelove"; 

    if (enteredPassword === correctPassword) {
        document.getElementById('password-modal').style.display = 'none';
        document.getElementById('lock-screen').style.display = 'none';
        
        const introScreen = document.getElementById('invitation-screen');
        introScreen.style.display = 'block';
        
        setTimeout(() => {
            document.getElementById('left-card').classList.add('animate-in');
            document.getElementById('center-card').classList.add('animate-in');
            document.getElementById('right-card').classList.add('animate-in');
            
            setTimeout(() => {
                const textProposal = "Кохана, цей вечір належить лише нам. Я хочу запросити тебе у одне особливе місце, щоб знову сказати, як сильно я тебе люблю. Одягай свою найкращу сукню та готуйся до незабутніх моментів...";
                typeWriter(textProposal, "typewriter-proposal", 35);
            }, 600);
            
        }, 150);
    } else {
        alert("Неправильний пароль, спробуй ще раз.");
    }
}