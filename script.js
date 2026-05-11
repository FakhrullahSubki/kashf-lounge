document.addEventListener('DOMContentLoaded', () => {
    // Initialize AOS
    AOS.init();

    // Hide Preloader
    window.onload = () => {
        document.getElementById('preloader').style.display = 'none';
    };

    // Countdown Logic
    const targetDate = new Date("May 14, 2026 10:30:00").getTime();
    
    setInterval(() => {
        const now = new Date().getTime();
        const diff = targetDate - now;

        document.getElementById('days').innerText = Math.floor(diff / (1000 * 60 * 60 * 24));
        document.getElementById('hours').innerText = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        document.getElementById('minutes').innerText = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        document.getElementById('seconds').innerText = Math.floor((diff % (1000 * 60)) / 1000);
    }, 1000);

    // Slide to Register Interaction
    const handle = document.getElementById('sliderHandle');
    const container = document.getElementById('sliderContainer');
    const guestInput = document.getElementById('guestName');
    let isDragging = false;

    const startDrag = (e) => {
        if (guestInput.value.trim() === "") {
            alert("Please enter your name first.");
            return;
        }
        isDragging = true;
    };

    const moveDrag = (e) => {
        if (!isDragging) return;
        let x = (e.type === 'touchmove') ? e.touches[0].clientX : e.clientX;
        let rect = container.getBoundingClientRect();
        let position = x - rect.left - 25;

        if (position >= 0 && position <= rect.width - 60) {
            handle.style.left = position + 'px';
            let opacity = 1 - (position / rect.width);
            document.querySelector('.slider-text').style.opacity = opacity;
        }

        if (position > rect.width - 70) {
            completeRegistration();
        }
    };

    const endDrag = () => {
        if (!isDragging) return;
        isDragging = false;
        if (parseInt(handle.style.left) < (container.offsetWidth - 70)) {
            handle.style.left = '5px';
            document.querySelector('.slider-text').style.opacity = 1;
        }
    };

    function completeRegistration() {
        isDragging = false;
        document.getElementById('reg-form-container').classList.add('d-none');
        document.getElementById('success-state').classList.remove('d-none');
        document.getElementById('displayName').innerText = guestInput.value;
        
        // Confetti effect
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#c5a059', '#ffffff', '#000000']
        });
    }

    handle.addEventListener('mousedown', startDrag);
    window.addEventListener('mousemove', moveDrag);
    window.addEventListener('mouseup', endDrag);

    handle.addEventListener('touchstart', startDrag);
    window.addEventListener('touchmove', moveDrag);
    window.addEventListener('touchend', endDrag);
});