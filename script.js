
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


// =========================================
// WRITTEN IN THE STARS — PERSONAL CONSTELLATION
// =========================================
const constellationForm = document.getElementById("constellationForm");
const constellationInput = document.getElementById("constellationName");
const constellationSvgName = document.getElementById("constellationSvgName");
const constellationLines = document.getElementById("constellationLines");
const constellationStars = document.getElementById("constellationStars");
const constellationCaption = document.getElementById("constellationCaption");
const constellationMessage = document.getElementById("constellationMessage");
const svgNamespace = "http://www.w3.org/2000/svg";

function createConstellation(name) {
    const cleanName = name.trim().replace(/\s+/g, " ");
    if (!cleanName) return;

    const displayName = cleanName.toUpperCase();
    constellationSvgName.textContent = displayName;
    constellationCaption.textContent = displayName + " — a little universe of her own";
    constellationMessage.textContent =
        cleanName + ", your name is one of a kind. Like the stars, your light has its own place in the universe. Never forget how wonderfully unique you are.";

    constellationLines.replaceChildren();
    constellationStars.replaceChildren();

    // A repeatable seed makes the same name produce the same star pattern.
    let seed = 0;
    for (const character of cleanName) {
        seed = (seed * 31 + character.charCodeAt(0)) >>> 0;
    }
    function random() {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        return seed / 4294967296;
    }

    const points = [];
    const count = Math.max(22, Math.min(54, cleanName.length * 7));
    const usableWidth = Math.min(650, Math.max(300, cleanName.length * 92));
    const left = (800 - usableWidth) / 2;

    for (let i = 0; i < count; i++) {
        const x = left + (i / (count - 1)) * usableWidth + (random() - .5) * 22;
        const y = 55 + random() * 160;
        points.push({ x, y, size: 1.5 + random() * 2.8 });
    }

    // Join each star to the next, creating a connected constellation.
    points.forEach((point, index) => {
        if (index < points.length - 1) {
            const next = points[index + 1];
            const line = document.createElementNS(svgNamespace, "line");
            line.setAttribute("x1", point.x);
            line.setAttribute("y1", point.y);
            line.setAttribute("x2", next.x);
            line.setAttribute("y2", next.y);
            line.setAttribute("class", "constellation-line");
            constellationLines.appendChild(line);
        }

        const star = document.createElementNS(svgNamespace, "circle");
        star.setAttribute("cx", point.x);
        star.setAttribute("cy", point.y);
        star.setAttribute("r", point.size);
        star.setAttribute("class", "constellation-star");
        constellationStars.appendChild(star);
    });

    // Add a few brighter guiding stars.
    [2, Math.floor(points.length / 2), points.length - 3].forEach(index => {
        const point = points[index];
        if (!point) return;
        const glow = document.createElementNS(svgNamespace, "circle");
        glow.setAttribute("cx", point.x);
        glow.setAttribute("cy", point.y);
        glow.setAttribute("r", 5.5);
        glow.setAttribute("class", "constellation-star");
        constellationStars.appendChild(glow);
    });
}

const initialConstellationName = constellationInput.value || "Cheryl";
createConstellation(initialConstellationName);

const constellationName = new URLSearchParams(window.location.search).get("name");
if (constellationName && constellationName.trim()) {
    constellationInput.value = constellationName.trim().slice(0, 18);
    createConstellation(constellationInput.value);
}

constellationForm.addEventListener("submit", event => {
    event.preventDefault();
    createConstellation(constellationInput.value);
    if (typeof confetti === "function") {
        confetti({
            particleCount: 55,
            spread: 65,
            startVelocity: 22,
            origin: { y: 0.68 },
            colors: ["#fff0c2", "#f6d58a", "#ffb6d2", "#ffffff"]
        });
    }
});


// =========================================
// BLOW OUT CHERYL'S BIRTHDAY CANDLES
// =========================================
const cakeStage = document.querySelector(".cake-stage");
const blowCandlesBtn = document.getElementById("blowCandlesBtn");
const relightCandlesBtn = document.getElementById("relightCandlesBtn");
const cakeWish = document.getElementById("cakeWish");

blowCandlesBtn.addEventListener("click", () => {
    cakeStage.classList.add("blown-out");
    blowCandlesBtn.hidden = true;
    cakeWish.hidden = false;
    relightCandlesBtn.hidden = false;

    if (typeof confetti === "function") {
        confetti({
            particleCount: 180,
            spread: 110,
            startVelocity: 34,
            origin: { y: 0.58 },
            colors: ["#ffe8b0", "#ffb6d2", "#ffffff", "#e77ca9", "#f6d58a"]
        });
        setTimeout(() => confetti({
            particleCount: 85,
            angle: 60,
            spread: 65,
            origin: { x: 0, y: 0.65 },
            colors: ["#ffe8b0", "#ffb6d2", "#ffffff"]
        }), 250);
        setTimeout(() => confetti({
            particleCount: 85,
            angle: 120,
            spread: 65,
            origin: { x: 1, y: 0.65 },
            colors: ["#ffe8b0", "#ffb6d2", "#ffffff"]
        }), 450);
    }
});

relightCandlesBtn.addEventListener("click", () => {
    cakeStage.classList.remove("blown-out");
    cakeWish.hidden = true;
    relightCandlesBtn.hidden = true;
    blowCandlesBtn.hidden = false;
});


// =========================================
// OPEN CHERYL'S HANDWRITTEN-STYLE LETTER
// =========================================
const openLetterBtn = document.getElementById("openLetterBtn");
const letterPaper = document.getElementById("letterPaper");
const letterTypedText = document.getElementById("letterTypedText");
const letterSignoff = document.getElementById("letterSignoff");
const replayLetterBtn = document.getElementById("replayLetterBtn");

const birthdayLetterMessage =
    "On your special day, I just want you to know that I hope life gives you every reason to smile. Keep believing in yourself, keep chasing the things that make your heart happy, and never forget how much beauty you bring into the world.\n\nMay this new chapter be filled with genuine happiness, unexpected blessings, beautiful memories, and people who remind you how loved and appreciated you are. You deserve all the good things coming your way.\n\nHappy Birthday, Cheryl. Keep being wonderfully you. ❤️";

let letterTypingTimer;

function revealBirthdayLetter() {
    window.clearInterval(letterTypingTimer);
    letterTypedText.textContent = "";
    letterSignoff.hidden = true;
    letterPaper.hidden = false;
    replayLetterBtn.hidden = true;
    openLetterBtn.classList.add("open");
    openLetterBtn.setAttribute("aria-expanded", "true");

    let characterIndex = 0;
    letterTypingTimer = window.setInterval(() => {
        letterTypedText.textContent += birthdayLetterMessage.charAt(characterIndex);
        characterIndex += 1;
        if (characterIndex >= birthdayLetterMessage.length) {
            window.clearInterval(letterTypingTimer);
            letterSignoff.hidden = false;
            replayLetterBtn.hidden = false;
        }
    }, 28);
}

openLetterBtn.addEventListener("click", () => {
    if (letterPaper.hidden) revealBirthdayLetter();
});
replayLetterBtn.addEventListener("click", revealBirthdayLetter);


// =========================================
// CHERYL'S MIDNIGHT UNLOCK — AFRICA/LAGOS
// Birthday: 19 December 2026, 12:00 AM WAT
// =========================================
(() => {
    // Midnight in Lagos (UTC+1) is 23:00 UTC on 18 December 2026.
    const unlockAt = Date.parse("2026-12-18T23:00:00Z");
    const lockScreen = document.getElementById("birthdayLockScreen");
    const hoursNode = document.getElementById("countdownHours");
    const minutesNode = document.getElementById("countdownMinutes");
    const secondsNode = document.getElementById("countdownSeconds");

    if (!lockScreen || !hoursNode || !minutesNode || !secondsNode) return;

    let countdownInterval;

    function unlockBirthdayWorld() {
        window.clearInterval(countdownInterval);
        document.body.classList.remove("birthday-locked");
        lockScreen.classList.add("unlocking");
        window.setTimeout(() => lockScreen.remove(), 650);

        if (typeof confetti === "function") {
            confetti({
                particleCount: 180,
                spread: 110,
                startVelocity: 36,
                origin: { y: 0.58 },
                zIndex: 11000,
                colors: ["#ffe8b0", "#ffb6d2", "#ffffff", "#e77ca9", "#f6d58a"]
            });
        }
    }

    function updateCountdown() {
        const remaining = unlockAt - Date.now();

        if (remaining <= 0) {
            hoursNode.textContent = "00";
            minutesNode.textContent = "00";
            secondsNode.textContent = "00";
            unlockBirthdayWorld();
            return;
        }

        const totalSeconds = Math.floor(remaining / 1000);
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        hoursNode.textContent = String(hours).padStart(2, "0");
        minutesNode.textContent = String(minutes).padStart(2, "0");
        secondsNode.textContent = String(seconds).padStart(2, "0");
    }

    updateCountdown();
    if (Date.now() < unlockAt) {
        countdownInterval = window.setInterval(updateCountdown, 1000);
    }
})();
