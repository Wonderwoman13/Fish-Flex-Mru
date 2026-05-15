// Initialize Icons
lucide.createIcons();

// 1. Mouse Follower Background (Hero)
const hero = document.querySelector('#home');
const grad = document.querySelector('#mouse-gradient');

if (hero && grad) {
    hero.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth) * 100;
        const y = (e.clientY / window.innerHeight) * 100;
        grad.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(37,99,235,0.3) 0%, transparent 70%)`;
    });
} else {
    console.warn('Skipping hero mouse follower: #home or #mouse-gradient not found.');
}

// 2. Scroll Reveal Logic
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.initial-hide').forEach(el => observer.observe(el));

// 3. 3D Tilt for Pricing Cards
const cards = document.querySelectorAll('.pricing-card');

cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        
        card.style.transform = `perspective(1000px) rotateY(${x * 20}deg) rotateX(${y * -20}deg) scale3d(1.05, 1.05, 1.05)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)`;
    });
});