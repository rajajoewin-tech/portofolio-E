// Add subtle mouse tracking for the glass cards and nebula
document.addEventListener('DOMContentLoaded', () => {

    // Project Card Hover Effects
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // Nebula mouse follow
    const nebulas = document.querySelectorAll('.nebula-bg');

    window.addEventListener('mousemove', (e) => {
        const xOffset = (e.clientX / window.innerWidth - 0.5) * 50;
        const yOffset = (e.clientY / window.innerHeight - 0.5) * 50;

        nebulas.forEach((nebula, index) => {
            // Apply a slight parallax effect based on mouse movement
            const factor = index === 0 ? 1 : -1;
            nebula.style.transform = `translate(${xOffset * factor}px, ${yOffset * factor}px) scale(${1 + 0.1 * index})`;
        });
    });

    // Position orbit icons evenly
    const orbitContainer = document.querySelector('.orbit-container');
    const icons = document.querySelectorAll('.orbit-icon');

    // The CSS transform approach works much better than setting left/top
    // See styles.css for the implementation

    // --- 3D Sakura Petals Animation ---
    function createPetal() {
        const petal = document.createElement('div');
        petal.classList.add('sakura-petal');

        // Randomize properties
        const size = Math.random() * 12 + 10; // 10px to 22px
        const startPositionLeft = Math.random() * 100; // 0vw to 100vw
        const fallDuration = Math.random() * 6 + 7; // 7s to 13s
        const swayDuration = Math.random() * 3 + 3; // 3s to 6s
        const rotDuration = Math.random() * 4 + 3; // 3s to 7s
        const swayAnim = Math.random() > 0.5 ? 'sway-left' : 'sway-right';

        // Create inner div for 3D rotation
        const inner = document.createElement('div');
        inner.classList.add('petal-inner');

        // Randomize colors slightly for depth
        const colors = [
            'linear-gradient(135deg, rgba(255, 182, 193, 0.8) 0%, rgba(255, 105, 180, 0.6) 100%)',
            'linear-gradient(135deg, rgba(255, 192, 203, 0.9) 0%, rgba(255, 20, 147, 0.6) 100%)',
            'linear-gradient(135deg, rgba(250, 240, 246, 0.9) 0%, rgba(255, 182, 193, 0.7) 100%)'
        ];
        inner.style.background = colors[Math.floor(Math.random() * colors.length)];

        petal.style.width = `${size}px`;
        petal.style.height = `${size * 1.2}px`;
        petal.style.left = `${startPositionLeft}vw`;

        petal.style.animationName = `fall, ${swayAnim}`;
        petal.style.animationDuration = `${fallDuration}s, ${swayDuration}s`;

        inner.style.animationDuration = `${rotDuration}s`;

        petal.appendChild(inner);

        const container = document.getElementById('sakura-container');
        if (container) {
            container.appendChild(petal);

            // Remove petal after it falls to prevent memory leak
            setTimeout(() => {
                petal.remove();
            }, fallDuration * 1000);
        }
    }

    // Initial batch of petals
    for (let i = 0; i < 30; i++) {
        setTimeout(createPetal, Math.random() * 5000);
    }

    // Continuous falling
    setInterval(createPetal, 400);
});
