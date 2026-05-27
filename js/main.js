// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Typing Effect
const typedTextSpan = document.querySelector(".typed-text");
const cursorSpan = document.querySelector(".cursor");

const textArray = ["Embedded System Designer", "IoT Innovator", "Hardware Enthusiast"];
const typingDelay = 100;
const erasingDelay = 50;
const newTextDelay = 2000;
let textArrayIndex = 0;
let charIndex = 0;

function type() {
    if (charIndex < textArray[textArrayIndex].length) {
        if (!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
        typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingDelay);
    } else {
        cursorSpan.classList.remove("typing");
        setTimeout(erase, newTextDelay);
    }
}

function erase() {
    if (charIndex > 0) {
        if (!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
        typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingDelay);
    } else {
        cursorSpan.classList.remove("typing");
        textArrayIndex++;
        if (textArrayIndex >= textArray.length) textArrayIndex = 0;
        setTimeout(type, typingDelay + 1100);
    }
}

document.addEventListener("DOMContentLoaded", function() {
    if (textArray.length) setTimeout(type, newTextDelay + 250);
});

// Intersection Observer for Repeated Scroll Animations
const reveals = document.querySelectorAll('.reveal');

const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15 // Trigger when 15% of the element is visible
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            
            // Special handling for stat counters to re-trigger if needed
            if (entry.target.classList.contains('about-content')) {
                const statNums = entry.target.querySelectorAll('.stat-num[data-target]');
                statNums.forEach(num => {
                    if (!num.classList.contains('counted')) {
                        num.classList.add('counted');
                        let target = parseInt(num.dataset.target);
                        let count = 0;
                        let inc = target / 20; // Adjust speed
                        let timer = setInterval(() => {
                            count += inc;
                            if (count >= target) {
                                num.innerText = target + "+";
                                clearInterval(timer);
                            } else {
                                num.innerText = Math.ceil(count) + "+";
                            }
                        }, 50);
                    }
                });
            }
        } else {
            // Remove active class when element leaves viewport so it animates again next time
            entry.target.classList.remove('active');
            
            // Reset counters
            if (entry.target.classList.contains('about-content')) {
                const statNums = entry.target.querySelectorAll('.stat-num[data-target]');
                statNums.forEach(num => {
                    num.classList.remove('counted');
                    num.innerText = "0";
                });
            }
        }
    });
}, observerOptions);

reveals.forEach(reveal => {
    revealObserver.observe(reveal);
});

// Active Nav Link on Scroll
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href').includes(current)) {
            a.classList.add('active');
        }
    });
});

// Particle Network Background
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

let particlesArray;

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let mouse = {
    x: null,
    y: null,
    radius: (canvas.height/80) * (canvas.width/80)
};

window.addEventListener('mousemove', function(event) {
    mouse.x = event.x;
    mouse.y = event.y;
});

window.addEventListener('resize', function() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    mouse.radius = (canvas.height/80) * (canvas.width/80);
    initParticles();
});

class Particle {
    constructor(x, y, directionX, directionY, size, color) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
    }
    update() {
        if (this.x > canvas.width || this.x < 0) {
            this.directionX = -this.directionX;
        }
        if (this.y > canvas.height || this.y < 0) {
            this.directionY = -this.directionY;
        }
        
        // Mouse interaction
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx*dx + dy*dy);
        if (distance < mouse.radius + this.size) {
            if (mouse.x < this.x && this.x < canvas.width - this.size * 10) {
                this.x += 2;
            }
            if (mouse.x > this.x && this.x > this.size * 10) {
                this.x -= 2;
            }
            if (mouse.y < this.y && this.y < canvas.height - this.size * 10) {
                this.y += 2;
            }
            if (mouse.y > this.y && this.y > this.size * 10) {
                this.y -= 2;
            }
        }
        
        this.x += this.directionX;
        this.y += this.directionY;
        this.draw();
    }
}

function initParticles() {
    particlesArray = [];
    let numberOfParticles = (canvas.height * canvas.width) / 15000;
    for (let i = 0; i < numberOfParticles; i++) {
        let size = (Math.random() * 2) + 1;
        let x = (Math.random() * ((canvas.width - size * 2) - (size * 2)) + size * 2);
        let y = (Math.random() * ((canvas.height - size * 2) - (size * 2)) + size * 2);
        let directionX = (Math.random() * 1) - 0.5;
        let directionY = (Math.random() * 1) - 0.5;
        let color = Math.random() > 0.5 ? 'rgba(0, 243, 255, 0.5)' : 'rgba(181, 0, 255, 0.5)';
        
        particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
    }
}

function animateParticles() {
    requestAnimationFrame(animateParticles);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
    }
    connectParticles();
}

function connectParticles() {
    let opacityValue = 1;
    for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
            let distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x)) + 
                           ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));
            if (distance < (canvas.width/10) * (canvas.height/10)) {
                opacityValue = 1 - (distance / 20000);
                ctx.strokeStyle = 'rgba(0, 243, 255,' + opacityValue/3 + ')';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                ctx.stroke();
            }
        }
    }
}

initParticles();
animateParticles();

// Form submit dummy handler
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = this.querySelector('button');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> Sent Successfully!';
    btn.style.background = '#00f3ff';
    btn.style.color = '#050505';
    
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style = '';
        this.reset();
    }, 3000);
});

// Image Preview Modal Logic
const modal = document.getElementById('image-modal');
const modalImg = document.getElementById('modal-img');
const modalCaption = document.getElementById('modal-caption');
const closeBtn = document.querySelector('.modal-close');
const certContainers = document.querySelectorAll('.cert-img-container');

if(modal && modalImg && closeBtn) {
    certContainers.forEach(container => {
        container.addEventListener('click', function() {
            const img = this.querySelector('img');
            if(img) {
                modal.style.display = 'block';
                // Slight delay for CSS transition
                setTimeout(() => {
                    modal.classList.add('show');
                }, 10);
                modalImg.src = img.src;
                modalCaption.innerText = img.alt;
            }
        });
    });

    function closeModal() {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
            modalImg.src = '';
        }, 300); // matches CSS transition duration
    }

    closeBtn.addEventListener('click', closeModal);

    // Close on outside click
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal();
        }
    });
}

// ==========================================================================
// Intro Landing Page Logic
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    const termContainer = document.getElementById('terminal-container');
    const enterBtn = document.getElementById('enter-btn');
    const scrollInd = document.getElementById('intro-scroll');
    const lines = [
        "Initializing Mohanraj's Portfolio",
        "Loading Projects",
        "Connecting Innovations",
        "Welcome Recruiter"
    ];
    let currentLine = 0;
    
    // Create cursor if container exists
    if(!termContainer) return;

    const cursor = document.createElement('span');
    cursor.className = 'term-cursor';
    cursor.textContent = '_';

    function typeLine(text, callback) {
        const lineElem = document.createElement('span');
        lineElem.className = 'term-line';
        termContainer.insertBefore(lineElem, cursor);
        
        let i = 0;
        const interval = setInterval(() => {
            lineElem.textContent += text.charAt(i);
            i++;
            if (i >= text.length) {
                clearInterval(interval);
                setTimeout(callback, 500); // Wait before next line
            }
        }, 50); // Typing speed
    }

    function startTerminal() {
        termContainer.appendChild(cursor);
        function nextLine() {
            if (currentLine < lines.length) {
                typeLine(lines[currentLine], nextLine);
                currentLine++;
            } else {
                // Finished typing
                setTimeout(() => {
                    if(enterBtn) enterBtn.classList.remove('hidden');
                    if(scrollInd) scrollInd.classList.remove('hidden');
                }, 500);
            }
        }
        // Start delay
        setTimeout(nextLine, 1000);
    }

    startTerminal();

    // Transition Logic
    if(enterBtn) {
        enterBtn.addEventListener('click', () => {
            const introSection = document.getElementById('intro-landing');
            const mainNav    = document.getElementById('main-nav');
            const portfolio  = document.getElementById('portfolio-main');
            const footer     = document.querySelector('footer');

            // Prevent double-click
            enterBtn.style.pointerEvents = 'none';
            enterBtn.classList.add('btn-glow-blue');

            // ------------------------------------------
            // After short glow pause, start everything
            // ------------------------------------------
            setTimeout(() => {

                // 1. Hide intro, reveal portfolio underneath (starts fading in)
                if (introSection) introSection.style.display = 'none';
                document.body.classList.remove('no-scroll');
                window.scrollTo({ top: 0, behavior: 'auto' });

                // Fade portfolio content in over 2.2s
                if (portfolio) portfolio.style.opacity = '1';
                if (footer) {
                    footer.style.opacity = '0';
                    footer.style.transition = 'opacity 2.2s ease';
                    setTimeout(() => { footer.style.opacity = '1'; }, 200);
                }

                // Fade in nav slightly later
                setTimeout(() => {
                    if (mainNav) {
                        mainNav.style.opacity = '1';
                        mainNav.style.pointerEvents = 'auto';
                    }
                }, 400);

                // 2. Particle canvas on top
                const pCanvas = document.createElement('canvas');
                pCanvas.style.cssText = 'position:fixed;top:0;left:0;pointer-events:none;z-index:9000;';
                pCanvas.width  = window.innerWidth;
                pCanvas.height = window.innerHeight;
                document.body.appendChild(pCanvas);

                const ctx = pCanvas.getContext('2d');
                const W = pCanvas.width;
                const H = pCanvas.height;

                // Origin: button center (use viewport center as fallback since intro is now hidden)
                const ox = W / 2;
                const oy = H / 2;

                // Max distance to farthest corner
                const maxDist = Math.sqrt(
                    Math.max(ox, W - ox) ** 2 + Math.max(oy, H - oy) ** 2
                );

                // Blue/cyan only
                const blues = ['#00f3ff', '#00bfff', '#00d4ff', '#00a8e8', '#1de9ff', '#00e5ff'];

                // 150 evenly distributed dots
                const count = 150;
                const dots  = [];
                for (let i = 0; i < count; i++) {
                    const angle = (Math.PI * 2 / count) * i;
                    // Slight speed variation so spread looks organic, not mechanical
                    const speedFactor = (Math.random() * 0.3 + 0.85);
                    // Target: reach max edge in ~90 frames (1.5s @ 60fps)
                    const speed = speedFactor * (maxDist / 90);
                    dots.push({
                        x: ox, y: oy,
                        vx: Math.cos(angle) * speed,
                        vy: Math.sin(angle) * speed,
                        r: Math.random() * 2 + 1.2,         // small: 1.2–3.2px
                        color: blues[Math.floor(Math.random() * blues.length)],
                        alpha: 0.85
                    });
                }

                // Phase tracking
                let phase = 'spread';
                let spreadFrame = 0;
                const SPREAD_FRAMES = 90;  // ~1.5s spread
                let fadeAlpha = 0.85;

                function draw() {
                    ctx.clearRect(0, 0, W, H);

                    if (phase === 'spread') {
                        spreadFrame++;
                        dots.forEach(d => { d.x += d.vx; d.y += d.vy; });
                        if (spreadFrame >= SPREAD_FRAMES) phase = 'fade';
                    } else {
                        // Gentle fade together
                        fadeAlpha -= 0.025;   // ~34 frames to fade = ~0.57s
                        if (fadeAlpha <= 0) {
                            pCanvas.remove();
                            return;           // done — portfolio already visible
                        }
                    }

                    // Draw each dot
                    dots.forEach(d => {
                        ctx.save();
                        ctx.globalAlpha = (phase === 'fade') ? fadeAlpha : d.alpha;
                        ctx.beginPath();
                        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
                        ctx.fillStyle = d.color;
                        ctx.shadowBlur  = 8;
                        ctx.shadowColor = d.color;
                        ctx.fill();
                        ctx.restore();
                    });

                    requestAnimationFrame(draw);
                }

                draw();

            }, 200); // 200ms glow delay before starting
        });
    }
});
