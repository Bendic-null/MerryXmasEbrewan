// Configuration with Responsive Sizing
const CONFIG = {
    treeHeight: 12,
    ornamentCount: 30,
    snowEnabled: true,
    lightsEnabled: true,
    musicEnabled: false
};

// Canvas and context
const canvas = document.getElementById('treeCanvas');
const ctx = canvas.getContext('2d');

// Ornament positions
let ornaments = [];
let frame = 0;

// Responsive canvas sizing
function resizeCanvas() {
    const container = document.querySelector('.main-container');
    const maxWidth = Math.min(window.innerWidth - 40, 800);
    const maxHeight = window.innerHeight - 300;

    // Calculate responsive dimensions
    const baseWidth = Math.min(maxWidth, 400);
    const baseHeight = CONFIG.treeHeight * 25;

    // Set canvas size with device pixel ratio for crisp rendering
    const dpr = window.devicePixelRatio || 1;
    canvas.width = baseWidth * dpr;
    canvas.height = baseHeight * dpr;
    canvas.style.width = baseWidth + 'px';
    canvas.style.height = baseHeight + 'px';

    ctx.scale(dpr, dpr);

    // Reinitialize ornaments with new dimensions
    initOrnaments();
}

// Initialize ornaments
function initOrnaments() {
    ornaments = [];
    const canvasWidth = parseFloat(canvas.style.width);

    for (let i = 0; i < CONFIG.ornamentCount; i++) {
        const row = Math.floor(Math.random() * CONFIG.treeHeight);
        const maxWidth = (row + 1) * 2 - 1;
        const x = (canvasWidth / 2) + (Math.random() - 0.5) * maxWidth * 10;
        const y = row * 25 + 10;

        ornaments.push({
            x,
            y,
            color: getRandomColor(),
            size: Math.random() * 4 + 6,  // Larger ornaments (6-10px)
            glowPhase: Math.random() * Math.PI * 2,
            twinkleSpeed: Math.random() * 0.05 + 0.02,
            element: null
        });
    }
}

// Random colors for ornaments (more vibrant cartoon colors)
function getRandomColor() {
    const colors = [
        '#ff3838', '#ffd700', '#4169e1',  // Bright red, gold, blue
        '#00ffff', '#ff1493', '#ffffff',  // Cyan, hot pink, white
        '#ff6b35', '#4ecdc4', '#ffe66d',  // Orange, teal, yellow
        '#9b59b6', '#e74c3c', '#3498db'   // Purple, red, blue
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Draw the tree
function drawTree(frameNum) {
    const canvasWidth = parseFloat(canvas.style.width);
    const canvasHeight = parseFloat(canvas.style.height);

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    const centerX = canvasWidth / 2;

    // Draw tree layers with cartoon style
    for (let row = 0; row < CONFIG.treeHeight; row++) {
        const y = row * 25 + 20;
        const width = (row + 1) * 2 - 1;
        const leafWidth = width * 10;

        // Vibrant cartoon gradient
        const gradient = ctx.createLinearGradient(
            centerX - leafWidth / 2, y,
            centerX + leafWidth / 2, y
        );
        gradient.addColorStop(0, '#2ecc71');     // Bright green
        gradient.addColorStop(0.5, '#27ae60');   // Medium green
        gradient.addColorStop(1, '#2ecc71');     // Bright green

        // Draw leaves with wave and cartoon outline
        const waveOffset = Math.sin(frameNum * 0.02 + row * 0.5) * 3;

        for (let i = 0; i < width; i++) {
            const x = centerX - leafWidth / 2 + (i * 10) + waveOffset;
            const leafY = y + Math.sin(i * 0.5 + frameNum * 0.05) * 3;

            // Black cartoon outline (thicker)
            ctx.fillStyle = '#1a1a1a';
            ctx.fillRect(x - 1, leafY - 1, 12, 12);

            // Main leaf fill with gradient
            ctx.fillStyle = gradient;
            ctx.fillRect(x, leafY, 10, 10);

            // Bright highlight for cartoon shine
            ctx.fillStyle = '#7dff7d';
            ctx.fillRect(x + 1, leafY + 1, 8, 3);

            // Side highlight for depth
            ctx.fillStyle = 'rgba(125, 255, 125, 0.5)';
            ctx.fillRect(x, leafY, 3, 10);
        }
    }

    // Draw ornaments with cartoon style
    if (CONFIG.lightsEnabled) {
        ornaments.forEach(ornament => {
            const glowIntensity = (Math.sin(frameNum * ornament.twinkleSpeed + ornament.glowPhase) + 1) / 2;
            const glowSize = ornament.size * 1.5 + glowIntensity * 12;

            // Outer glow (more vibrant)
            const gradient = ctx.createRadialGradient(
                ornament.x, ornament.y, 0,
                ornament.x, ornament.y, glowSize
            );
            gradient.addColorStop(0, ornament.color + 'ff');
            gradient.addColorStop(0.3, ornament.color + 'aa');
            gradient.addColorStop(1, ornament.color + '00');

            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(ornament.x, ornament.y, glowSize, 0, Math.PI * 2);
            ctx.fill();

            // Black outline for cartoon effect
            ctx.strokeStyle = '#1a1a1a';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(ornament.x, ornament.y, ornament.size, 0, Math.PI * 2);
            ctx.stroke();

            // Inner ornament (solid and vibrant)
            ctx.fillStyle = ornament.color;
            ctx.beginPath();
            ctx.arc(ornament.x, ornament.y, ornament.size, 0, Math.PI * 2);
            ctx.fill();

            // Large cartoon highlight
            ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
            ctx.beginPath();
            ctx.arc(ornament.x - ornament.size / 2.5, ornament.y - ornament.size / 2.5, ornament.size / 2, 0, Math.PI * 2);
            ctx.fill();

            // Secondary smaller highlight
            ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
            ctx.beginPath();
            ctx.arc(ornament.x + ornament.size / 3, ornament.y + ornament.size / 3, ornament.size / 4, 0, Math.PI * 2);
            ctx.fill();
        });
    }
}

// GSAP Animations
function initGSAPAnimations() {
    const star = document.getElementById('star');
    const starGlow = document.querySelector('.star-glow');
    const message = document.getElementById('message');
    const trunkSegments = document.querySelectorAll('.trunk-segment');

    // Star pulse and rotation
    gsap.to(star, {
        scale: 1.2,
        opacity: 0.8,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
    });

    gsap.to(star, {
        rotation: 360,
        duration: 10,
        repeat: -1,
        ease: "none"
    });

    // Star glow pulse
    gsap.to(starGlow, {
        scale: 1.5,
        opacity: 0.3,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
    });

    // Message rainbow shift (background position)
    gsap.to(message, {
        backgroundPosition: "100% 50%",
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "none"
    });

    // Message float
    gsap.to(message, {
        y: -10,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
    });

    // Trunk sway
    trunkSegments.forEach((segment, index) => {
        gsap.to(segment, {
            skewX: 1,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "power1.inOut",
            delay: index * 0.1
        });
    });
}

// Snow animation with GSAP
function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.className = 'snowflake';
    snowflake.textContent = '❄';
    snowflake.style.left = Math.random() * 100 + '%';
    snowflake.style.fontSize = (Math.random() * 1.5 + 0.5) + 'em';
    snowflake.style.opacity = '0';

    document.getElementById('snowContainer').appendChild(snowflake);

    // GSAP snow fall animation
    gsap.to(snowflake, {
        y: window.innerHeight + 20,
        rotation: 360,
        opacity: 0.8,
        duration: Math.random() * 3 + 2,
        ease: "none",
        onComplete: () => snowflake.remove()
    });

    gsap.to(snowflake, {
        opacity: 0,
        duration: 0.5,
        delay: Math.random() * 3 + 1.5
    });
}

// Particles animation with GSAP
function createParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = (Math.random() * 100) + '%';
    particle.style.bottom = '0';
    particle.style.opacity = '0';

    document.getElementById('particles').appendChild(particle);

    // GSAP particle float animation
    const timeline = gsap.timeline({
        onComplete: () => particle.remove()
    });

    timeline.to(particle, {
        y: -100,
        x: Math.random() * 40 - 20,
        opacity: 1,
        duration: 2,
        ease: "power1.out"
    });

    timeline.to(particle, {
        opacity: 0,
        duration: 1
    }, "-=1");
}

// Message cycling
const messages = [
    "Merry Christmas! 🎄",
    "Happy Holidays! ✨",
    "Season's Greetings! 🎅",
    "Joy to the World! 🌟",
    "Peace on Earth! ❄️"
];

let currentMessageIndex = 0;

function cycleMessage() {
    currentMessageIndex = (currentMessageIndex + 1) % messages.length;
    const messageEl = document.getElementById('message');

    gsap.to(messageEl, {
        opacity: 0,
        duration: 0.3,
        onComplete: () => {
            messageEl.textContent = messages[currentMessageIndex];
            gsap.to(messageEl, { opacity: 1, duration: 0.3 });
        }
    });
}

// Music control
const bgMusic = document.getElementById('bgMusic');

function toggleMusic() {
    CONFIG.musicEnabled = !CONFIG.musicEnabled;
    const btn = document.getElementById('toggleMusic');
    btn.classList.toggle('active');

    if (CONFIG.musicEnabled) {
        bgMusic.play().catch(err => {
            console.log('Audio play failed:', err);
            alert('🎵 Click the button again to play music! Browser requires user interaction first.');
            CONFIG.musicEnabled = false;
            btn.classList.remove('active');
        });
    } else {
        bgMusic.pause();
    }
}

// Control buttons
function toggleSnow() {
    CONFIG.snowEnabled = !CONFIG.snowEnabled;
    document.getElementById('toggleSnow').classList.toggle('active');

    if (!CONFIG.snowEnabled) {
        document.getElementById('snowContainer').innerHTML = '';
    }
}

function toggleLights() {
    CONFIG.lightsEnabled = !CONFIG.lightsEnabled;
    document.getElementById('toggleLights').classList.toggle('active');
}

// Event listeners
document.getElementById('toggleSnow').addEventListener('click', toggleSnow);
document.getElementById('toggleLights').addEventListener('click', toggleLights);
document.getElementById('toggleMusic').addEventListener('click', toggleMusic);

// Resize handler with debounce
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        resizeCanvas();
    }, 250);
});

// Main animation loop
function animate() {
    drawTree(frame);
    frame++;
    requestAnimationFrame(animate);
}

// Initialize everything
function init() {
    // Resize canvas initially
    resizeCanvas();

    // Initialize GSAP animations
    initGSAPAnimations();

    // Start snow
    setInterval(() => {
        if (CONFIG.snowEnabled) {
            createSnowflake();
        }
    }, 200);

    // Start particles
    setInterval(() => {
        createParticle();
    }, 300);

    // Cycle messages
    setInterval(cycleMessage, 5000);

    // Start canvas animation
    animate();

    console.log('🎄 Merry Christmas! The tree is ready with GSAP! 🎄');
}

// Start when DOM is ready and GSAP is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
