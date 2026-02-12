// ===================================
// UTILITY FUNCTIONS
// ===================================

function typeText(element, text, speed = 70) {
    return new Promise((resolve) => {
        let i = 0;
        element.innerHTML = "";
        const interval = setInterval(() => {
            element.innerHTML += text.charAt(i);
            i++;
            if (i === text.length) {
                clearInterval(interval);
                resolve();
            }
        }, speed);
    });
}

function switchScene(currentSceneId, nextSceneId, delay = 0) {
    setTimeout(() => {
        const currentScene = document.getElementById(currentSceneId);
        const nextScene = document.getElementById(nextSceneId);
        
        if (!nextScene) return;
        
        // CRITICAL: Add 'active' to next scene FIRST (starts fade-in)
        nextScene.classList.add('active');
        
        // Then remove 'active' from current scene (starts fade-out)
        // Both scenes visible during transition (cross-fade effect)
        if (currentScene) {
            setTimeout(() => {
                currentScene.classList.remove('active');
            }, 50);
        }
    }, delay);
}

function showButton(buttonId, delay = 0) {
    setTimeout(() => {
        const button = document.getElementById(buttonId);
        if (button) {
            button.classList.remove('hidden');
            button.classList.add('show');
        }
    }, delay);
}

// ===================================
// CONFETTI SYSTEM
// ===================================

class HeartConfetti {
    constructor() {
        this.canvas = document.getElementById('confettiCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.animationId = null;
        
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createParticle(x, y) {
        const angle = Math.random() * Math.PI * 2;
        const velocity = 2 + Math.random() * 3;
        const colors = ['#ff6b9d', '#c471ed', '#a29bfe'];
        
        return {
            x: x,
            y: y,
            vx: Math.cos(angle) * velocity,
            vy: Math.sin(angle) * velocity - 2,
            life: 1,
            decay: 0.015 + Math.random() * 0.01,
            size: Math.random() * 15 + 12,
            color: colors[Math.floor(Math.random() * colors.length)],
            rotation: Math.random() * 360,
            rotationSpeed: (Math.random() - 0.5) * 8,
            opacity: 0.7 + Math.random() * 0.2
        };
    }
    
    burst(x, y, count = 25) {
        for (let i = 0; i < count; i++) {
            this.particles.push(this.createParticle(x, y));
        }
        
        if (!this.animationId) {
            this.animate();
        }
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles = this.particles.filter(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.25;
            p.life -= p.decay;
            p.rotation += p.rotationSpeed;
            
            if (p.life > 0) {
                this.ctx.save();
                
                const fadeAlpha = Math.min(p.life, p.opacity);
                this.ctx.globalAlpha = fadeAlpha;
                
                this.ctx.filter = 'blur(1px)';
                this.ctx.font = `${p.size}px Arial`;
                this.ctx.translate(p.x, p.y);
                this.ctx.rotate(p.rotation * Math.PI / 180);
                this.ctx.fillText('❤️', 0, 0);
                
                this.ctx.restore();
                return true;
            }
            return false;
        });
        
        if (this.particles.length > 0) {
            this.animationId = requestAnimationFrame(() => this.animate());
        } else {
            this.animationId = null;
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }
    
    clear() {
        this.particles = [];
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
}

const confetti = new HeartConfetti();

// ===================================
// SCENE 1: LANDING
// ===================================

async function initScene1() {
    const greeting = document.getElementById('greeting');
    const subtitle = document.getElementById('subtitle');
    
    await typeText(greeting, "Hey...", 120);
    await new Promise(resolve => setTimeout(resolve, 800));
    await typeText(subtitle, "I built something for you.", 90);
    
    showButton('openBtn', 500);
}

document.getElementById('openBtn')?.addEventListener('click', () => {
    switchScene('scene1', 'scene2');
    setTimeout(() => initScene2(), 800);
});

// ===================================
// SCENE 2: EMOTIONAL REVEAL
// ===================================

async function initScene2() {
    const text1 = document.getElementById('reveal-text-1');
    const text2 = document.getElementById('reveal-text-2');
    
    await typeText(text1, "I'm not great at expressing feelings...", 75);
    await new Promise(resolve => setTimeout(resolve, 700));
    await typeText(text2, "So I coded them.", 85);
    
    showButton('runCodeBtn', 600);
}

document.getElementById('runCodeBtn')?.addEventListener('click', () => {
    switchScene('scene2', 'scene3');
    setTimeout(() => initScene3(), 800);
});

// ===================================
// SCENE 3: CODE EXECUTION
// ===================================

function initScene3() {
    const steps = [
        "Compiling feelings...",
        "Optimizing memories...",
        "Deploying love..."
    ];
    
    const consoleElement = document.getElementById('console');
    let index = 0;
    
    const interval = setInterval(() => {
        consoleElement.innerHTML += `<div>${steps[index]}</div>`;
        index++;
        
        if (index === steps.length) {
            clearInterval(interval);
            setTimeout(() => {
                consoleElement.innerHTML += `<div style="color: #4ecca3; font-weight: bold; margin-top: 1rem;">✓ SUCCESS: Love deployed successfully! 💖</div>`;
                setTimeout(() => {
                    switchScene('scene3', 'scene4');
                }, 2000);
            }, 1000);
        }
    }, 1200);
}

// ===================================
// SCENE 4: INTELLIGENT YES/NO SYSTEM
// ===================================

// Romantic Background Music Generator (Web Audio API)
class RomanticToneGenerator {
    constructor() {
        this.audioContext = null;
        this.oscillators = [];
        this.gainNodes = [];
        this.isPlaying = false;
    }
    
    createContext() {
        if (!this.audioContext) {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
    }
    
    play() {
        if (this.isPlaying) return;
        
        this.createContext();
        this.isPlaying = true;
        
        // Soft romantic chord progression (C major - Am - F - G)
        const romanticMelody = [
            { note: 261.63, time: 0 },    // C4
            { note: 329.63, time: 0.1 },  // E4
            { note: 392.00, time: 0.2 },  // G4
            { note: 440.00, time: 2 },    // A4
            { note: 329.63, time: 2.1 },  // E4
            { note: 261.63, time: 2.2 },  // C4
            { note: 349.23, time: 4 },    // F4
            { note: 261.63, time: 4.1 },  // C4
            { note: 392.00, time: 4.2 },  // G4
            { note: 392.00, time: 6 },    // G4
            { note: 293.66, time: 6.1 },  // D4
            { note: 246.94, time: 6.2 },  // B3
        ];
        
        // Create a gentle, ambient pad sound
        this.createAmbientPad();
        
        // Play the soft melody
        this.playMelody(romanticMelody);
    }
    
    createAmbientPad() {
        // Create soft background pad with multiple oscillators
        const padFrequencies = [130.81, 164.81, 196.00]; // C3, E3, G3 (C major chord)
        
        padFrequencies.forEach((freq, index) => {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(freq, this.audioContext.currentTime);
            
            // Very soft volume for ambient feel
            gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.03, this.audioContext.currentTime + 2);
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.start(this.audioContext.currentTime);
            
            this.oscillators.push(oscillator);
            this.gainNodes.push(gainNode);
        });
    }
    
    playMelody(melody) {
        const melodyGain = this.audioContext.createGain();
        melodyGain.gain.setValueAtTime(0.08, this.audioContext.currentTime);
        melodyGain.connect(this.audioContext.destination);
        
        melody.forEach(({ note, time }) => {
            const osc = this.audioContext.createOscillator();
            const noteGain = this.audioContext.createGain();
            
            osc.type = 'sine';
            osc.frequency.setValueAtTime(note, this.audioContext.currentTime + time);
            
            // Soft attack and release
            noteGain.gain.setValueAtTime(0, this.audioContext.currentTime + time);
            noteGain.gain.linearRampToValueAtTime(0.15, this.audioContext.currentTime + time + 0.1);
            noteGain.gain.linearRampToValueAtTime(0, this.audioContext.currentTime + time + 1.5);
            
            osc.connect(noteGain);
            noteGain.connect(melodyGain);
            
            osc.start(this.audioContext.currentTime + time);
            osc.stop(this.audioContext.currentTime + time + 1.6);
        });
        
        // Loop the melody every 8 seconds
        if (this.isPlaying) {
            setTimeout(() => {
                if (this.isPlaying) {
                    this.playMelody(melody);
                }
            }, 8000);
        }
    }
    
    stop() {
        this.isPlaying = false;
        
        this.oscillators.forEach(osc => {
            try {
                osc.stop();
            } catch (e) {
                // Already stopped
            }
        });
        
        this.oscillators = [];
        this.gainNodes = [];
        
        if (this.audioContext) {
            this.audioContext.close();
            this.audioContext = null;
        }
    }
}

const romanticMusic = new RomanticToneGenerator();
const musicToggle = document.getElementById('musicToggle');

musicToggle?.addEventListener('click', () => {
    if (!romanticMusic.isPlaying) {
        romanticMusic.play();
        musicToggle.textContent = '🔊';
        musicToggle.classList.add('playing');
    } else {
        romanticMusic.stop();
        musicToggle.textContent = '🔇';
        musicToggle.classList.remove('playing');
    }
});

// YES/NO Button System with Cursor Intelligence
let noButtonAttempts = 0;
let lastCursorX = 0;
let lastCursorY = 0;

const teasingMessages = [
    "Are you sure? 🥺",
    "Think again… 💭",
    "Don't break my heart 😭",
    "Come on… press Yes 💖",
    "Okay now you're just being mean 😤"
];

const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const teasingMessage = document.getElementById('teasingMessage');
const choiceContainer = document.querySelector('.choice-container');

// Track cursor position
document.addEventListener('mousemove', (e) => {
    lastCursorX = e.clientX;
    lastCursorY = e.clientY;
});

function moveNoButtonIntelligent() {
    const buttonsWrapper = document.querySelector('.buttons-wrapper');
    const wrapperRect = buttonsWrapper.getBoundingClientRect();
    const buttonRect = noBtn.getBoundingClientRect();
    
    // Calculate button center
    const buttonCenterX = buttonRect.left + buttonRect.width / 2;
    const buttonCenterY = buttonRect.top + buttonRect.height / 2;
    
    // Calculate direction away from cursor
    const deltaX = buttonCenterX - lastCursorX;
    const deltaY = buttonCenterY - lastCursorY;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    
    // Normalize direction
    const dirX = deltaX / distance;
    const dirY = deltaY / distance;
    
    // Responsive positioning based on screen size
    const isMobile = window.innerWidth <= 480;
    const isTablet = window.innerWidth <= 768 && window.innerWidth > 480;
    
    let moveDistance, maxY;
    
    if (isMobile) {
        moveDistance = Math.min(100, wrapperRect.width * 0.3);
        maxY = 60;
    } else if (isTablet) {
        moveDistance = Math.min(150, wrapperRect.width * 0.35);
        maxY = 80;
    } else {
        moveDistance = Math.min(200, wrapperRect.width * 0.4);
        maxY = 100;
    }
    
    // Calculate new position (move away from cursor)
    let newX = dirX * moveDistance;
    let newY = dirY * (moveDistance * 0.5);
    
    // Add some randomness
    newX += (Math.random() - 0.5) * 40;
    newY += (Math.random() - 0.5) * 40;
    
    // Clamp to boundaries
    const maxX = wrapperRect.width / 2 - buttonRect.width;
    newX = Math.max(-maxX, Math.min(maxX, newX));
    newY = Math.max(-maxY, Math.min(maxY, newY));
    
    // Apply smooth transition with rotation
    noBtn.style.transform = `translate(${newX}px, ${newY}px) rotate(${(Math.random() - 0.5) * 8}deg)`;
    noBtn.classList.add('escaping');
    
    setTimeout(() => {
        noBtn.classList.remove('escaping');
    }, 500);
    
    noButtonAttempts++;
    
    // Show teasing message with animation
    const messageIndex = Math.min(noButtonAttempts - 1, teasingMessages.length - 1);
    teasingMessage.textContent = teasingMessages[messageIndex];
    teasingMessage.classList.add('show');
    
    // Sad mode effect
    if (choiceContainer) {
        choiceContainer.classList.add('sad-mode');
        setTimeout(() => {
            choiceContainer.classList.remove('sad-mode');
        }, 600);
    }
    
    // Progressive escalation
    if (noButtonAttempts === 5) {
        yesBtn.classList.add('grow');
        noBtn.classList.add('shrink');
    }
    
    if (noButtonAttempts >= 8) {
        noBtn.classList.add('fade-out');
        teasingMessage.textContent = "I knew you'd say yes 💘";
        setTimeout(() => {
            noBtn.style.display = 'none';
        }, 800);
    }
}

noBtn?.addEventListener('mouseenter', moveNoButtonIntelligent);
noBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    moveNoButtonIntelligent();
});

// Touch support for mobile
noBtn?.addEventListener('touchstart', (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    lastCursorX = touch.clientX;
    lastCursorY = touch.clientY;
    moveNoButtonIntelligent();
});

yesBtn?.addEventListener('click', () => {
    const buttonRect = yesBtn.getBoundingClientRect();
    const centerX = buttonRect.left + buttonRect.width / 2;
    const centerY = buttonRect.top + buttonRect.height / 2;
    
    // Stage 0 (0ms): Buttons fade out smoothly
    yesBtn.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    yesBtn.style.opacity = '0';
    yesBtn.style.transform = 'scale(0.9)';
    
    if (noBtn.style.display !== 'none') {
        noBtn.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        noBtn.style.opacity = '0';
    }
    
    teasingMessage.style.transition = 'all 0.3s ease';
    teasingMessage.style.opacity = '0';
    
    // Stage 1 (300ms): Background glow increases
    setTimeout(() => {
        const celebrationScene = document.getElementById('celebration');
        if (celebrationScene) {
            celebrationScene.classList.add('bg-glow-active');
        }
    }, 300);
    
    // Stage 2 (600ms): Switch scene and trigger heart scale
    setTimeout(() => {
        switchScene('scene4', 'celebration');
    }, 600);
    
    // Stage 3 (900ms): Small particle burst begins
    setTimeout(() => {
        confetti.burst(window.innerWidth / 2, window.innerHeight / 2 - 50, 20);
    }, 900);
    
    // Stage 4 (1400ms): Additional subtle particle accent
    setTimeout(() => {
        confetti.burst(window.innerWidth / 2 - 80, window.innerHeight / 2, 8);
        confetti.burst(window.innerWidth / 2 + 80, window.innerHeight / 2, 8);
    }, 1400);
});

// Celebration to Personalization
document.getElementById('personalizeBtn')?.addEventListener('click', () => {
    switchScene('celebration', 'scene5');
});

// ===================================
// SCENE 5: PERSONALIZATION
// ===================================

const romanticMessages = [
    "you're my favorite constant in a changing world ♾️",
    "you make my code compile and my heart run ❤️",
    "you're the semicolon to my syntax 💫",
    "you're the exception I'd catch every time 🌟",
    "you're the algorithm that optimizes my happiness 💖",
    "you're the variable I never want to reassign 💝",
    "you're my infinite loop of love ∞",
    "you turn my bugs into features 🦋",
    "you're the most elegant solution to my heart's equation 💕",
    "you're the commit I never want to revert 💗",
    "you make every day feel like a successful deployment 🚀",
    "you're the function that always returns true in my heart ✨",
    "you're the dependency my heart can't compile without 💘",
    "you're the best merge into my life's repository 🌸",
    "you make my heart race faster than any O(1) algorithm 💓"
];

function getRandomMessage() {
    return romanticMessages[Math.floor(Math.random() * romanticMessages.length)];
}

document.getElementById('generateBtn')?.addEventListener('click', () => {
    const nameInput = document.getElementById('nameInput');
    const name = nameInput.value.trim();
    
    if (!name) {
        nameInput.classList.add('shake');
        setTimeout(() => nameInput.classList.remove('shake'), 500);
        return;
    }
    
    const personalMessage = document.getElementById('personalMessage');
    const generatedText = document.getElementById('generatedText');
    
    const message = getRandomMessage();
    generatedText.innerHTML = `Dear <strong>${name}</strong>,<br><br>${message}`;
    
    personalMessage.classList.remove('hidden');
    personalMessage.classList.add('show');
});

// Input validation - Enter key support
document.getElementById('nameInput')?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        document.getElementById('generateBtn').click();
    }
});

// Share functionality
document.getElementById('shareBtn')?.addEventListener('click', () => {
    const generatedText = document.getElementById('generatedText').innerText;
    
    if (navigator.share) {
        navigator.share({
            title: 'He Deployed Love 💖',
            text: generatedText,
            url: window.location.href
        }).catch(err => console.log('Share canceled'));
    } else {
        // Fallback: Copy to clipboard
        navigator.clipboard.writeText(generatedText).then(() => {
            const shareBtn = document.getElementById('shareBtn');
            const originalText = shareBtn.textContent;
            shareBtn.textContent = 'Copied! ✓';
            setTimeout(() => {
                shareBtn.textContent = originalText;
            }, 2000);
        });
    }
});

// ===================================
// INITIALIZATION
// ===================================

window.addEventListener('DOMContentLoaded', () => {
    initScene1();
});

// Add shake animation for input validation
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
    .shake {
        animation: shake 0.5s ease;
    }
`;
document.head.appendChild(style);
