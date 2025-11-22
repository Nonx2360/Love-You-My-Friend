document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const btn = document.getElementById('intervention-btn');
    const btnText = btn.querySelector('.btn-text');
    const timeCounter = document.getElementById('time-counter');

    // Timer Logic
    let seconds = 0;
    let milliseconds = 0;

    function updateTimer() {
        milliseconds += 10;
        if (milliseconds >= 1000) {
            seconds++;
            milliseconds = 0;
        }

        // Reset randomly to simulate them talking about it again
        if (Math.random() > 0.995) {
            seconds = 0;
            milliseconds = 0;
            triggerGlitch();
        }

        const s = seconds.toString().padStart(2, '0');
        const ms = Math.floor(milliseconds / 10).toString().padStart(2, '0');
        timeCounter.textContent = `00:00:${s}.${ms}`;
    }

    setInterval(updateTimer, 10);

    // Button Interaction
    btn.addEventListener('click', () => {
        const btnSubtext = btn.querySelector('.btn-subtext');

        btnText.textContent = "We Don't Believe You";
        btnSubtext.textContent = "(Seriously, we don't)";

        btn.style.borderColor = "#ef4444";
        btn.style.color = "#ef4444";

        setTimeout(() => {
            btnText.textContent = "Try Harder";
            btnSubtext.textContent = "(Liar)";
        }, 2000);
    });

    // Random Glitch Effect on Title
    function triggerGlitch() {
        const title = document.querySelector('h1');
        title.classList.add('glitch-active');
        setTimeout(() => {
            title.classList.remove('glitch-active');
        }, 200);
    }

    // Scroll Reveal
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.card, .grid-item').forEach(el => {
        el.style.opacity = 0;
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
        observer.observe(el);
    });
});
