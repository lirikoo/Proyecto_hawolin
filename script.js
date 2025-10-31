
let fearLevel = 0;
let isDamned = false;

class ExtremeHorrorSystem {
    constructor() {
        this.init();
    }

    init() {
        this.initParticles();
        this.initAudio();
        this.initEventListeners();
        this.startRandomTerrors();
        this.createFloatingEyes();
        this.createShadowCreatures();
    }

    initParticles() {
        if (typeof particlesJS !== 'undefined') {
            particlesJS('particles-js', {
                particles: {
                    number: { value: 100, density: { enable: true, value_area: 800 } },
                    color: { value: ["#ff0000", "#8b0000", "#00ffff", "#ff00ff"] },
                    shape: { type: "circle" },
                    opacity: { value: 0.7, random: true },
                    size: { value: 4, random: true },
                    line_linked: {
                        enable: true,
                        distance: 150,
                        color: "#ff0000",
                        opacity: 0.4,
                        width: 2
                    },
                    move: {
                        enable: true,
                        speed: 3,
                        direction: "none",
                        random: true,
                        out_mode: "out"
                    }
                },
                interactivity: {
                    detect_on: "canvas",
                    events: {
                        onhover: { enable: true, mode: "repulse" },
                        onclick: { enable: true, mode: "push" }
                    }
                }
            });
        }
    }

    initAudio() {
        const ambient = document.getElementById('main-ambient');
        const heartbeat = document.getElementById('heartbeat');
        if (ambient) {
            ambient.volume = 0.4;
            ambient.play().catch(() => {});
        }
        if (heartbeat) heartbeat.volume = 0.3;
    }

    initEventListeners() {
        document.querySelectorAll('.nav-skull').forEach(skull => {
            skull.addEventListener('click', (e) => {
                e.preventDefault();
                const section = skull.getAttribute('data-section');
                this.switchSection(section);
                this.increaseFear(5);
            });
        });

        const radioToggle = document.getElementById('scream-toggle');
        if (radioToggle) {
            radioToggle.addEventListener('click', this.toggleRadio);
        }
    }

    switchSection(section) {
        document.querySelectorAll('.content-section').forEach(sec => {
            sec.classList.remove('active');
        });
        const targetSection = document.getElementById(section);
        if (targetSection) {
            targetSection.classList.add('active');
            this.playBloodTransition();
        }
    }

    playBloodTransition() {
        const bloodFlash = document.createElement('div');
        bloodFlash.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: #ff0000;
            opacity: 0;
            pointer-events: none;
            z-index: 10000;
            animation: bloodFlash 0.3s ease-out;
        `;
        document.body.appendChild(bloodFlash);
        setTimeout(() => bloodFlash.remove(), 300);
    }

    increaseFear(amount) {
        fearLevel = Math.min(fearLevel + amount, 100);
        this.updateFearMeter();
        
        if (fearLevel > 70 && !isDamned) {
            this.initiateDamnation();
        }
        
        if (fearLevel > 30) {
            const heartbeat = document.getElementById('heartbeat');
            heartbeat.play().catch(() => {});
        }
    }

    updateFearMeter() {
        const fearBar = document.getElementById('fear-level');
        const fearPercent = document.getElementById('fear-percentage');
        if (fearBar) fearBar.style.width = fearLevel + '%';
        if (fearPercent) fearPercent.textContent = fearLevel + '%';
    }

    initiateDamnation() {
        isDamned = true;
        document.body.style.animation = 'damnationPulse 1s infinite';
        this.playScream();
    }

    createFloatingEyes() {
        const eyesContainer = document.getElementById('floating-eyes');
        for (let i = 0; i < 6; i++) {
            const eye = document.createElement('div');
            eye.innerHTML = '👁';
            eye.style.cssText = `
                position: absolute;
                font-size: ${Math.random() * 2 + 1}rem;
                opacity: ${Math.random() * 0.5 + 0.3};
                animation: eyeFloat ${Math.random() * 20 + 10}s linear infinite;
                text-shadow: 0 0 10px #ff0000;
            `;
            eye.style.left = Math.random() * 100 + 'vw';
            eye.style.top = Math.random() * 100 + 'vh';
            eyesContainer.appendChild(eye);
        }
    }

    createShadowCreatures() {
        const shadowsContainer = document.getElementById('shadow-creatures');
        for (let i = 0; i < 4; i++) {
            const shadow = document.createElement('div');
            shadow.innerHTML = '👻';
            shadow.style.cssText = `
                position: absolute;
                font-size: ${Math.random() * 3 + 2}rem;
                opacity: ${Math.random() * 0.3 + 0.1};
                animation: shadowCreep ${Math.random() * 30 + 15}s linear infinite;
                filter: blur(2px);
            `;
            shadow.style.left = Math.random() * 100 + 'vw';
            shadow.style.top = Math.random() * 100 + 'vh';
            shadowsContainer.appendChild(shadow);
        }
    }

    startRandomTerrors() {
        setInterval(() => {
            if (Math.random() > 0.7) {
                this.randomScream();
            }
            if (Math.random() > 0.8) {
                this.randomGlitchEffect();
            }
        }, 10000);
    }

    randomScream() {
        this.playScream();
        this.createScreamingFace();
    }

    playScream() {
        const scream = document.getElementById('scream');
        if (scream) {
            scream.volume = 0.5;
            scream.play().catch(() => {});
        }
    }

    createScreamingFace() {
        const face = document.createElement('div');
        face.innerHTML = '😱';
        face.style.cssText = `
            position: fixed;
            font-size: 4rem;
            z-index: 1000;
            animation: screamFace 2s ease-out forwards;
            pointer-events: none;
        `;
        face.style.left = Math.random() * 80 + 10 + 'vw';
        face.style.top = Math.random() * 80 + 10 + 'vh';
        document.body.appendChild(face);
        
        setTimeout(() => face.remove(), 2000);
    }

    randomGlitchEffect() {
        document.body.style.animation = 'demonicGlitch 0.3s ease-in-out';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 300);
    }

    toggleRadio() {
        const radio = document.getElementById('radio-static');
        const toggle = document.getElementById('scream-toggle');
        
        if (radio.paused) {
            radio.volume = 0.3;
            radio.play();
            toggle.innerHTML = '<span>APAGAR TRANSMISIÓN</span>';
        } else {
            radio.pause();
            radio.currentTime = 0;
            toggle.innerHTML = '<span>ENCENDER GRABACIONES DEL INFIERNO</span>';
        }
    }
}

const additionalStyles = `
@keyframes bloodFlash {
    0% { opacity: 0; }
    50% { opacity: 0.3; }
    100% { opacity: 0; }
}

@keyframes eyeFloat {
    0% { transform: translate(0, 0) rotate(0deg); }
    25% { transform: translate(100px, 50px) rotate(90deg); }
    50% { transform: translate(50px, 100px) rotate(180deg); }
    75% { transform: translate(-50px, 50px) rotate(270deg); }
    100% { transform: translate(0, 0) rotate(360deg); }
}

@keyframes shadowCreep {
    0% { transform: translateX(-100px) scale(1); opacity: 0.1; }
    50% { transform: translateX(100px) scale(1.2); opacity: 0.3; }
    100% { transform: translateX(300px) scale(1); opacity: 0.1; }
}

@keyframes screamFace {
    0% { transform: scale(0) rotate(0deg); opacity: 0; }
    50% { transform: scale(1.5) rotate(10deg); opacity: 1; }
    100% { transform: scale(1) rotate(0deg); opacity: 0; }
}

@keyframes demonicGlitch {
    0%, 100% { transform: translateX(0); filter: hue-rotate(0deg); }
    25% { transform: translateX(-5px); filter: hue-rotate(90deg); }
    75% { transform: translateX(5px); filter: hue-rotate(-90deg); }
}

@keyframes damnationPulse {
    0%, 100% { 
        filter: hue-rotate(0deg) brightness(1);
        transform: scale(1);
    }
    50% { 
        filter: hue-rotate(180deg) brightness(1.2);
        transform: scale(1.01);
    }
}

@keyframes soulSpark {
    0% {
        transform: translate(0, 0) scale(1) rotate(0deg);
        opacity: 1;
    }
    100% {
        transform: translate(0, -100px) scale(0) rotate(360deg);
        opacity: 0;
    }
}
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

let horrorSystem;

document.addEventListener('DOMContentLoaded', () => {
    horrorSystem = new ExtremeHorrorSystem();
});

function initiateDamnation() {
    const aliasInput = document.getElementById('alias');
    const alias = aliasInput ? aliasInput.value : '';
    
    if (!alias.trim()) {
        if (horrorSystem) {
            const rect = aliasInput.getBoundingClientRect();
            horrorSystem.createBloodSplatter(rect.left + 150, rect.top + 25);
        }
        return;
    }
    
    const userAlias = document.getElementById('user-alias');
    if (userAlias) {
        userAlias.textContent = alias.toUpperCase();
    }
    
    if (horrorSystem) {
        horrorSystem.increaseFear(20);
    }
    
    const loginPage = document.getElementById('login-page');
    const mainPage = document.getElementById('main-page');
    
    if (loginPage && mainPage) {
        loginPage.style.display = 'none';
        mainPage.style.display = 'block';
        
        const sounds = [
            document.getElementById('main-ambient'),
            document.getElementById('heartbeat')
        ];
        
        sounds.forEach(sound => {
            if (sound) {
                sound.play().catch(() => {});
            }
        });
        
        if (horrorSystem) {
            horrorSystem.playScream();
        }
    }
}

function triggerScream() {
    if (horrorSystem) {
        horrorSystem.playScream();
        horrorSystem.increaseFear(15);
        horrorSystem.createScreamingFace();
    }
}

function startSummoning() {
    if (horrorSystem) {
        horrorSystem.increaseFear(25);
        horrorSystem.playScream();
        horrorSystem.createScreamingFace();
    }
}

function increaseFear() {
    if (horrorSystem) {
        horrorSystem.increaseFear(10);
    }
}

function triggerHallucination() {
    if (horrorSystem) {
        horrorSystem.createScreamingFace();
        horrorSystem.increaseFear(15);
    }
}

function triggerParanoia() {
    if (horrorSystem) {
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                horrorSystem.createScreamingFace();
            }, i * 1000);
        }
        horrorSystem.increaseFear(20);
    }
}

function attemptEscape() {
    if (isDamned) {
        alert('¡DEMASIADO TARDE! TU ALMA PERTENECE AL VACÍO');
        if (horrorSystem) {
            horrorSystem.increaseFear(30);
        }
    } else {
        if (Math.random() > 0.3) {
            alert('ESCAPASTE... POR AHORA');
            window.location.reload();
        } else {
            alert('LAS PUERTAS ESTÁN SELLADAS');
            if (horrorSystem) {
                horrorSystem.increaseFear(15);
            }
        }
    }
}

ExtremeHorrorSystem.prototype.createBloodSplatter = function(x, y) {
    for (let i = 0; i < 3; i++) {
        const splatter = document.createElement('div');
        splatter.style.cssText = `
            position: fixed;
            top: ${y}px;
            left: ${x}px;
            width: ${Math.random() * 10 + 5}px;
            height: ${Math.random() * 10 + 5}px;
            background: #ff0000;
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            animation: bloodSplatter 1s ease-out forwards;
        `;
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 50 + 20;
        splatter.style.setProperty('--angle', angle);
        splatter.style.setProperty('--distance', distance + 'px');
        document.body.appendChild(splatter);
        setTimeout(() => splatter.remove(), 1000);
    }
};