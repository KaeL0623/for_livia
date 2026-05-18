// --- ELEMENTOS DA INTERFACE ---
const startScreen = document.getElementById('start-screen');
const startBtn = document.getElementById('start-btn');
const introContainer = document.getElementById('intro-container');
const poemText = document.getElementById('poem-text');
const popup = document.getElementById('error-popup');
const reloadBtn = document.getElementById('reload-btn');
const heartContainer = document.getElementById('heart-container');
const finalText = document.getElementById('final-text');
const finalCursor = document.getElementById('final-cursor');

// --- ÁUDIOS ---
const audioTyping = document.getElementById('audio-typing');
const audioMelody = document.getElementById('audio-melody');
const audioKey = document.getElementById('audio-key');

const initialPoem = "Sempre vou estar aqui por você. Eu te amo mais que tudo. Amo muito você. Você é a minha paz, o meu refúgio e o motivo dos meus melhores sorri";

const shortPhrases = [
    "Te amo", "Sempre aqui", "Minha paz", "Lívia", 
    "Meu tudo", "Porto seguro", "Você e eu", "Amo muito", 
    "Pra sempre", "Minha vida"
];

let charIndex = 0;

// O FLUXO COMEÇA AQUI AO CLICAR NO BOTÃO
startBtn.addEventListener('click', () => {
    startScreen.classList.add('hidden'); // Some a tela inicial
    introContainer.classList.remove('hidden'); // Mostra o texto
    audioTyping.play(); // COMEÇA O SOM DO TECLADO
    typeInitialPoem();
});

function typeInitialPoem() {
    if (charIndex < initialPoem.length) {
        poemText.textContent += initialPoem.charAt(charIndex);
        charIndex++;
        
        if (charIndex === initialPoem.length - 1) {
            setTimeout(triggerGlitch, 500);
            return;
        }
        
        setTimeout(typeInitialPoem, 60);
    }
}

function triggerGlitch() {
    introContainer.classList.add('glitch');
    document.getElementById('main-cursor').style.display = 'none'; 
    audioTyping.pause(); // PARA O SOM DO TECLADO DO NADA (Impacto dramático)
    
    setTimeout(() => {
        popup.classList.remove('hidden');
    }, 1500);
}

// O CLIQUE DO RECARREGAR (A MELODIA ENTRA)
reloadBtn.addEventListener('click', () => {
    popup.classList.add('hidden');
    introContainer.classList.add('hidden');
    heartContainer.classList.remove('hidden');
    
    audioMelody.volume = 0.5; // Deixa a melodia um pouco mais suave
    audioMelody.play(); // TOCA A MELODIA PRINCIPAL
    
    buildHeart();
});

function buildHeart() {
    const totalPoints = 50; 
    
    for (let i = 0; i < totalPoints; i++) {
        setTimeout(() => {
            spawnHeartPhrase(i, totalPoints);
        }, Math.random() * 8000); 
    }

    setTimeout(typeCenterMessage, 8500);
}

function spawnHeartPhrase(index, total) {
    const t = (index / total) * Math.PI * 2;
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    
    const scale = Math.min(window.innerWidth, window.innerHeight) / 35;
    const noiseX = (Math.random() - 0.5) * 1.5;
    const noiseY = (Math.random() - 0.5) * 1.5;

    const finalX = (window.innerWidth / 2) + (x + noiseX) * scale;
    const finalY = (window.innerHeight / 2) + (y + noiseY) * scale - 20;

    const span = document.createElement('span');
    span.classList.add('heart-phrase');
    span.style.left = `${finalX}px`;
    span.style.top = `${finalY}px`;
    
    const textToType = shortPhrases[Math.floor(Math.random() * shortPhrases.length)];
    heartContainer.appendChild(span);

    let localCharIndex = 0;
    function typeLocalPhrase() {
        if (localCharIndex < textToType.length) {
            span.textContent += textToType.charAt(localCharIndex);
            localCharIndex++;
            setTimeout(typeLocalPhrase, 40); 
        }
    }
    
    typeLocalPhrase();
}

function typeCenterMessage() {
    finalCursor.classList.remove('hidden'); 
    const message = "eu te amo.";
    let idx = 0;

    function typeSlowly() {
        if (idx < message.length) {
            
            // Toca o som de uma tecla para cada letra digitada
            audioKey.currentTime = 0; // Reseta o som caso a próxima letra venha rápido
            audioKey.play();

            finalText.textContent += message.charAt(idx);
            idx++;
            
            const slowDelay = 300 + (Math.random() * 250); 
            setTimeout(typeSlowly, slowDelay);
        }
    }
    
    typeSlowly();
}