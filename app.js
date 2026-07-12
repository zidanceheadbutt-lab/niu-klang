document.addEventListener('DOMContentLoaded', () => {
    const counterDisplay = document.getElementById('counter');
    const fingerBtn = document.getElementById('fingerBtn');
    const resetBtn = document.getElementById('resetBtn');

    // Load initial count from localStorage or default to 0
    let count = parseInt(localStorage.getItem('middleFingerCount')) || 0;
    counterDisplay.textContent = count;

    // Increment count and trigger animations
    fingerBtn.addEventListener('click', (e) => {
        count++;
        localStorage.setItem('middleFingerCount', count);
        counterDisplay.textContent = count;

        // Bump animation for the counter
        counterDisplay.classList.remove('bump');
        void counterDisplay.offsetWidth; // Trigger reflow to restart animation
        counterDisplay.classList.add('bump');

        // Remove bump class after animation ends
        setTimeout(() => {
            counterDisplay.classList.remove('bump');
        }, 150);

        // Spawn particles
        createParticles(e);
    });

    // Reset count
    resetBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to reset the counter?')) {
            count = 0;
            localStorage.setItem('middleFingerCount', count);
            counterDisplay.textContent = count;
            
            // Subtle pop on reset
            counterDisplay.classList.remove('bump');
            void counterDisplay.offsetWidth;
            counterDisplay.classList.add('bump');
            setTimeout(() => {
                counterDisplay.classList.remove('bump');
            }, 150);
        }
    });

    // Create particle explosion effect on click
    function createParticles(e) {
        // Get coordinates of the click or center of the button if clicked via keyboard
        let x, y;
        if (e.clientX && e.clientY) {
            x = e.clientX;
            y = e.clientY;
        } else {
            const rect = fingerBtn.getBoundingClientRect();
            x = rect.left + rect.width / 2;
            y = rect.top + rect.height / 2;
        }

        const particleCount = 12;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            // Random size between 4px and 10px
            const size = Math.random() * 6 + 4;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            
            // Color variations (shades of orange/yellow)
            const colors = ['#ff5e36', '#f97316', '#ff8b6e', '#ffaa00'];
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            
            // Position particle at click coordinates
            particle.style.left = `${x}px`;
            particle.style.top = `${y}px`;
            
            // Calculate a random angle and distance for velocity
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 80 + 40; // Travel distance
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;
            
            // Set custom properties for CSS animation
            particle.style.setProperty('--tx', `${tx}px`);
            particle.style.setProperty('--ty', `${ty}px`);
            
            document.body.appendChild(particle);
            
            // Remove particle after animation completes
            particle.addEventListener('animationend', () => {
                particle.remove();
            });
        }
    }
});
