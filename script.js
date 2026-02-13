// ===== CONFIGURACIÓN =====
const MESSAGE_TITLE = "Para Isela 💫";
const MESSAGE_TEXT = "Isela, hoy quiero que sepas lo mucho que valoro tu presencia en mi vida. Cada momento compartido contigo es único y especial. Gracias por ser esa persona que ilumina mis días y hace todo más bonito. ¡Feliz 14 de febrero! 🌟";

// ===== ELEMENTOS =====
const bottleContainer = document.getElementById('bottleContainer');
const messageContainer = document.getElementById('messageContainer');
const messageTitle = document.getElementById('messageTitle');
const messageText = document.getElementById('messageText');
const closeBtn = document.getElementById('closeBtn');
const instructions = document.getElementById('instructions');
const confettiCanvas = document.getElementById('confettiCanvas');
const ctx = confettiCanvas.getContext('2d');

// ===== INICIALIZACIÓN =====
confettiCanvas.width = window.innerWidth;
confettiCanvas.height = window.innerHeight;

// ===== CREAR CORAZONES FLOTANTES =====
function createBubbles() {
    const bubblesContainer = document.getElementById('bubbles');
    const bubbleCount = 25;

    for (let i = 0; i < bubbleCount; i++) {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        
        const size = Math.random() * 20 + 15;
        bubble.style.fontSize = size + 'px';
        bubble.style.left = Math.random() * 100 + '%';
        bubble.style.animationDelay = Math.random() * 8 + 's';
        bubble.style.animationDuration = (Math.random() * 5 + 6) + 's';
        
        bubblesContainer.appendChild(bubble);
    }
}

// ===== CREAR PARTÍCULAS =====
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 4 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 10 + 's';
        particle.style.animationDuration = (Math.random() * 5 + 8) + 's';
        
        particlesContainer.appendChild(particle);
    }
}

// ===== CREAR PÉTALOS DE ROSA =====
function createPetals() {
    const petalsContainer = document.getElementById('petals');
    const petalCount = 15;

    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement('div');
        petal.className = 'petal';
        
        const size = Math.random() * 15 + 10;
        petal.style.width = size + 'px';
        petal.style.height = size + 'px';
        petal.style.left = Math.random() * 100 + '%';
        petal.style.animationDelay = Math.random() * 12 + 's';
        petal.style.animationDuration = (Math.random() * 8 + 10) + 's';
        
        petalsContainer.appendChild(petal);
    }
}

// ===== CREAR PARTÍCULAS DORADAS =====
function createGoldenParticles() {
    const container = document.getElementById('goldenParticles');
    const count = 20;

    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'golden-particle';
        
        const size = Math.random() * 4 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
        
        container.appendChild(particle);
    }
}

// ===== CONFETTI =====
class Confetti {
    constructor() {
        this.x = Math.random() * confettiCanvas.width;
        this.y = -10;
        this.size = Math.random() * 10 + 5;
        this.speedY = Math.random() * 3 + 2;
        this.speedX = Math.random() * 2 - 1;
        this.color = this.randomColor();
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 10 - 5;
    }

    randomColor() {
        const colors = [
            '#ff6b6b', '#ee5a6f', '#ff8787', '#ff9999',
            '#ffd93d', '#fcbf49', '#f77f00',
            '#4ecdc4', '#45b7d1', '#96ceb4',
            '#dda15e', '#bc6c25', '#ff6392'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.rotation += this.rotationSpeed;
        this.speedY += 0.1;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation * Math.PI / 180);
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
    }
}

let confettiArray = [];
let confettiActive = false;

function animateConfetti() {
    if (!confettiActive) return;
    
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    
    confettiArray.forEach((confetti, index) => {
        confetti.update();
        confetti.draw();
        
        if (confetti.y > confettiCanvas.height) {
            confettiArray.splice(index, 1);
        }
    });
    
    if (confettiArray.length > 0) {
        requestAnimationFrame(animateConfetti);
    } else {
        confettiActive = false;
    }
}

function launchConfetti() {
    confettiActive = true;
    for (let i = 0; i < 150; i++) {
        setTimeout(() => {
            confettiArray.push(new Confetti());
        }, i * 10);
    }
    animateConfetti();
}

// ===== EFECTO DE ESCRITURA =====
function typeWriter(element, text, speed = 50) {
    element.style.animation = 'none';
    element.style.borderRight = '3px solid #8B4513';
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else {
            element.style.borderRight = 'none';
        }
    }
    type();
}

// ===== ABRIR BOTELLA =====
function openBottle() {
    // Remover instrucciones
    instructions.style.display = 'none';
    
    // Animar botella
    bottleContainer.classList.add('opening');
    
    // Sonido de apertura (puedes agregar un audio aquí)
    // new Audio('pop.mp3').play();
    
    // Después de la animación, mostrar mensaje
    setTimeout(() => {
        bottleContainer.style.display = 'none';
        messageContainer.classList.add('active');
        
        // Confetti
        launchConfetti();
        
        // Escribir mensaje
        setTimeout(() => {
            typeWriter(messageTitle, MESSAGE_TITLE, 80);
            setTimeout(() => {
                messageText.style.animation = 'fade-in-text 1s ease-out forwards';
                messageText.textContent = MESSAGE_TEXT;
            }, MESSAGE_TITLE.length * 80 + 500);
        }, 500);
    }, 1500);
}

// ===== CERRAR MENSAJE =====
function closeMessage() {
    messageContainer.classList.remove('active');
    setTimeout(() => {
        bottleContainer.style.display = 'block';
        bottleContainer.classList.remove('opening');
        instructions.style.display = 'block';
    }, 500);
}

// ===== EVENT LISTENERS =====
bottleContainer.addEventListener('click', openBottle);
closeBtn.addEventListener('click', closeMessage);

// Efecto parallax con el mouse (solo desktop)
if (window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
        const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
        const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
        
        if (!bottleContainer.classList.contains('opening')) {
            bottleContainer.style.transform = `translate(calc(-50% + ${moveX}px), calc(-50% + ${moveY}px))`;
        }
    });
}

// Soporte para touch en móviles
if ('ontouchstart' in window) {
    bottleContainer.addEventListener('touchstart', (e) => {
        e.preventDefault();
        openBottle();
    });
    
    closeBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        closeMessage();
    });
}

// Resize canvas
window.addEventListener('resize', () => {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
});

// ===== INICIAR =====
createBubbles();
createParticles();
createPetals();
createGoldenParticles();

// Easter egg: doble click para más confetti
messageContainer.addEventListener('dblclick', () => {
    launchConfetti();
});
