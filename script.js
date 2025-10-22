// Real-time Clock Functionality
function updateClock() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    
    const timeString = `${hours}:${minutes}:${seconds}`;
    const clockElement = document.getElementById('clock');
    
    if (clockElement) {
        clockElement.textContent = timeString;
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeClock();
    initializeSmoothScrolling();
    initializeRippleEffect();
    initializeFumesAnimation();
    initializeHeaderAgencyEffect();
    initializeServicesScroll();
});

// Real-time Clock Functionality
function initializeClock() {
    updateClock();
    setInterval(updateClock, 1000);
}

// Smooth Scrolling
function initializeSmoothScrolling() {
    // Smooth scroll functionality for scroll indicator
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            window.scrollBy({
                top: window.innerHeight,
                behavior: 'smooth'
            });
        });
    }
    
    // Smooth scroll to top for HOME button
    const homeLinks = document.querySelectorAll('a[href="#home"]');
    homeLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    });

    // Smooth scroll for other navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#home') return; // Skip home, already handled above
            
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 100; // Offset to position above the text
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Ripple Effect
function initializeRippleEffect() {
    const contactBtn = document.querySelector('.contact-btn');
    if (contactBtn) {
        contactBtn.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    }
}

// Services Scroll
function initializeServicesScroll() {
    const servicesTrack = document.getElementById('servicesTrack');
    if (!servicesTrack) return;

    let isDown = false;
    let startX;
    let scrollLeft;

    servicesTrack.addEventListener('mousedown', (e) => {
        isDown = true;
        servicesTrack.classList.add('active');
        startX = e.pageX - servicesTrack.offsetLeft;
        scrollLeft = servicesTrack.scrollLeft;
    });

    servicesTrack.addEventListener('mouseleave', () => {
        isDown = false;
        servicesTrack.classList.remove('active');
    });

    servicesTrack.addEventListener('mouseup', () => {
        isDown = false;
        servicesTrack.classList.remove('active');
    });

    servicesTrack.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - servicesTrack.offsetLeft;
        const walk = (x - startX) * 2;
        servicesTrack.scrollLeft = scrollLeft - walk;
    });

    // Load background images for service cards
    const serviceCards = document.querySelectorAll('.service-card[data-bg]');
    serviceCards.forEach(card => {
        const bgImage = card.getAttribute('data-bg');
        if (bgImage) {
            card.style.backgroundImage = `url('${bgImage}')`;
            card.style.backgroundSize = 'cover';
            card.style.backgroundPosition = 'center';
            card.style.backgroundRepeat = 'no-repeat';
        }
    });
}

// Header Agency Effect
function initializeHeaderAgencyEffect() {
        const header = document.querySelector('.header');
        const footer = document.querySelector('.footer');
    const headerAgency = document.querySelector('.header-agency');
    const heroAgency = document.querySelector('.hero-agency');
        
    function setScrolled(scrolled) {
        if (!header || !footer) return;
        if (scrolled) {
            header.classList.add('scrolled');
            footer.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
            footer.classList.remove('scrolled');
        }
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                const isLeavingTop = entry.intersectionRatio < 0.1 && entry.boundingClientRect.top < -150;
                if (isLeavingTop) {
                    // Make header white when scrolled down
                    if (header) header.classList.add('scrolled');
                } else {
                    // Make header transparent when back at top
                    if (header) header.classList.remove('scrolled');
                }
            });
        },
        { threshold: [0, 0.1, 1] }
    );

    const heroSection = document.querySelector('.hero');
    if (heroSection) observer.observe(heroSection);
}

// Fumes Animation
function initializeFumesAnimation() {
    // Canvas-based white fumes animation (rising streak lines)
    const canvas = document.getElementById('fumes-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let devicePixelRatioValue = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
        let width = 0;
        let height = 0;
        let particles = [];
        let animationFrameId = null;

        function resizeCanvas() {
            devicePixelRatioValue = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
            width = Math.floor(window.innerWidth);
            height = Math.floor(window.innerHeight);
            canvas.width = Math.floor(width * devicePixelRatioValue);
            canvas.height = Math.floor(height * devicePixelRatioValue);
            canvas.style.width = width + 'px';
            canvas.style.height = height + 'px';
            // Ensure proper overlay even if CSS was reverted
            canvas.style.position = 'fixed';
            canvas.style.top = '0';
            canvas.style.left = '0';
            canvas.style.pointerEvents = 'none';
            canvas.style.zIndex = '1';
            ctx.setTransform(devicePixelRatioValue, 0, 0, devicePixelRatioValue, 0, 0);
        }

        function createParticles() {
            particles = [];
            const density = Math.floor(width / 9); // base spawn opportunities along bottom
            const count = Math.max(70, Math.min(140, Math.floor(density / 10)));
            for (let i = 0; i < count; i++) particles.push(makeParticle(true));
        }

        function makeParticle(randomYStart) {
            const baseX = Math.random() * width;
            const baseY = randomYStart ? Math.random() * height * 0.6 + height * 0.4 : height + 20 + Math.random() * 40;
            const speed = 0.6 + Math.random() * 0.9; // upward speed
            const life = 180 + Math.random() * 240; // frames
            return {
                baseX,
                x: baseX,
                y: baseY,
                speed,
                life,
                age: Math.random() * life * 0.7,
                width: 1.2 + Math.random() * 1.8,
                swayAmp: 6 + Math.random() * 14,
                swayFreq: 0.008 + Math.random() * 0.016,
                phase: Math.random() * Math.PI * 2
            };
        }

        function draw() {
            // Fade a bit between frames so trails remain but don't over-accumulate
            ctx.globalCompositeOperation = 'source-over';
            // Match site theme (midnight blue) so the fade doesn't look black
            ctx.fillStyle = 'rgba(225, 222, 222, 0.11)';
            ctx.fillRect(0, 0, width, height);

            // On white theme, make smoke dark by multiplying
            ctx.globalCompositeOperation = 'multiply';
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];

                // Age and motion
                p.age += 1;
                const t = p.age / p.life;
                const ease = Math.min(1, Math.max(0, t));
                const taper = 1 - Math.pow(ease, 1.2); // taper width over life

                // Upward movement with subtle horizontal sway
                p.y -= p.speed;
                p.x = p.baseX + Math.sin(p.phase + p.age * p.swayFreq) * p.swayAmp * (0.3 + 0.7 * (1 - ease));

                // Recycle when above the screen
                if (p.y < -40) {
                    particles[i] = makeParticle(false);
                    continue;
                }

                // Draw a vertical streak (capsule) trailing downward from the current point
                const trail = 60 + 90 * (1 - ease); // trail length decreases as it rises
                const x1 = p.x;
                const y1 = p.y;
                const x0 = p.x;
                const y0 = p.y + trail;

                const grad = ctx.createLinearGradient(x0, y0, x1, y1);
                grad.addColorStop(0, 'rgba(0,0,0,0)');
                grad.addColorStop(0.4, 'rgba(0,0,0,0.08)');
                grad.addColorStop(1, 'rgba(0,0,0,0.22)');
                ctx.strokeStyle = grad;
                ctx.lineWidth = Math.max(0.6, p.width * taper);
                ctx.lineCap = 'round';
                ctx.beginPath();
                ctx.moveTo(x0, y0);
                ctx.lineTo(x1, y1);
                ctx.stroke();
            }

            animationFrameId = requestAnimationFrame(draw);
        }

        function init() {
            resizeCanvas();
            createParticles();
            if (animationFrameId) cancelAnimationFrame(animationFrameId);
            draw();
        }

        window.addEventListener('resize', () => {
            resizeCanvas();
            createParticles();
        });

        init();
    }
}

// Scroll to contact section
function scrollToContact() {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        contactSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}