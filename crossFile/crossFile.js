// Enhanced Particle System
class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 1.5 + 0.5;
        this.speedX = Math.random() * 1.5 - 0.75;
        this.speedY = Math.random() * 1.5 - 0.75;
        this.life = 255;
        this.color = Math.random() > 0.5 ? '#00ffa3' : '#03e1ff';
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life -= 2;
        this.size -= 0.02;
    }

    draw(ctx) {
        ctx.fillStyle = `${this.color}${Math.floor(this.life/255 * 255).toString(16).padStart(2, '0')}`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, Math.max(0, this.size), 0, Math.PI * 2);
        ctx.fill();
    }
}

const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function createParticles(x, y, count) {
    for(let i = 0; i < count; i++) {
        particles.push(new Particle(x, y));
    }
}

function connectParticles() {
    for(let i = 0; i < particles.length; i++) {
        for(let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if(distance < 200) {
                ctx.beginPath();
                ctx.strokeStyle = `${particles[i].color}${Math.floor(0.15 * (1 - distance/80) * 255).toString(16).padStart(2, '0')}`;
                ctx.lineWidth = 0.5;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles = particles.filter(particle => particle.life > 0 && particle.size > 0);

    particles.forEach(particle => {
        particle.update();
        particle.draw(ctx);
    });

    connectParticles();
    requestAnimationFrame(animate);
}

document.querySelectorAll('.mlx-navbar__link, .mlx-navbar__contact').forEach(link => {
    link.addEventListener('mouseover', (e) => {
        const rect = link.getBoundingClientRect();
        createParticles(rect.left + rect.width/2, rect.top + rect.height/2, 2);
    });
});

animate();