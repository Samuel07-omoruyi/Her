
const surpriseBtn = document.getElementById("surpriseBtn");
const videoBtn = document.getElementById("videoBtn");

const surpriseModal = document.getElementById("surpriseModal");
const videoModal = document.getElementById("videoModal");

const closeSurprise = document.getElementById("closeSurprise");
const closeVideo = document.getElementById("closeVideo");

const birthdayVideo = document.getElementById("birthdayVideo");

// Birthday confetti celebration
function launchConfetti() {
    const duration = 6 * 1000;
    const animationEnd = Date.now() + duration;

    const defaults = {
        startVelocity: 35,
        spread: 360,
        ticks: 60,
        zIndex: 2000,
        gravity: 0.9
    };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            clearInterval(interval);
            return;
        }

        const particleCount = 50 * (timeLeft / duration);

        // Left and right confetti bursts
        confetti({
            ...defaults,
            particleCount,
            origin: {
                x: randomInRange(0.1, 0.3),
                y: Math.random() - 0.2
            },
            colors: ["#ff69b4", "#ffb6c1", "#ffd700", "#ffffff", "#c084fc"]
        });

        confetti({
            ...defaults,
            particleCount,
            origin: {
                x: randomInRange(0.7, 0.9),
                y: Math.random() - 0.2
            },
            colors: ["#ff69b4", "#ffb6c1", "#ffd700", "#ffffff", "#c084fc"]
        });

    }, 250);

    // Big celebration burst in the middle
    confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        zIndex: 2000,
        colors: ["#ff69b4", "#ffb6c1", "#ffd700", "#ffffff", "#c084fc"]
    });
}

// Open surprise and celebrate
surpriseBtn.addEventListener("click", () => {
    surpriseModal.style.display = "flex";
    launchConfetti();
});

// Close surprise
closeSurprise.addEventListener("click", () => {
    surpriseModal.style.display = "none";
});

// Open birthday video
videoBtn.addEventListener("click", () => {
    videoModal.style.display = "flex";
    birthdayVideo.play().catch(() => {});
});

// Close birthday video
closeVideo.addEventListener("click", () => {
    videoModal.style.display = "none";
    birthdayVideo.pause();
    birthdayVideo.currentTime = 0;
});

// Close modals when clicking outside
window.addEventListener("click", (event) => {
    if (event.target === surpriseModal) {
        surpriseModal.style.display = "none";
    }

    if (event.target === videoModal) {
        videoModal.style.display = "none";
        birthdayVideo.pause();
        birthdayVideo.currentTime = 0;
    }
});


// =================================
// INTERACTIVE ENVELOPE ANIMATION
// =================================

const envelopes = document.querySelectorAll(".envelope-card");

envelopes.forEach((envelope) => {

    function toggleEnvelope() {
        const isAlreadyOpen = envelope.classList.contains("open");

        // Close all other envelopes first
        envelopes.forEach((item) => {
            item.classList.remove("open");
            item.setAttribute("aria-expanded", "false");
        });

        // Open the selected envelope
        if (!isAlreadyOpen) {
            envelope.classList.add("open");
            envelope.setAttribute("aria-expanded", "true");
        }
    }

    envelope.addEventListener("click", toggleEnvelope);

    // Allow keyboard interaction
    envelope.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            toggleEnvelope();
        }
    });

});



// =========================================
// CHERYL'S WELCOME SCREEN
// =========================================
const welcomeScreen = document.getElementById("welcomeScreen");
const enterBirthdayBtn = document.getElementById("enterBirthdayBtn");

document.body.classList.add("welcome-active");

enterBirthdayBtn.addEventListener("click", () => {
    welcomeScreen.classList.add("leaving");
    document.body.classList.remove("welcome-active");

    // Remove the welcome layer after its fade-out transition.
    window.setTimeout(() => {
        welcomeScreen.remove();
    }, 950);

    // A gentle celebratory burst as Cheryl enters.
    if (typeof confetti === "function") {
        confetti({
            particleCount: 90,
            spread: 75,
            startVelocity: 28,
            origin: { y: 0.65 },
            colors: ["#ffb6d2", "#f6d58a", "#ffffff", "#c084fc"]
        });
    }
});
