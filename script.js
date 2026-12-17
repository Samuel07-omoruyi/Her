
const surpriseBtn = document.getElementById("surpriseBtn");
const videoBtn = document.getElementById("videoBtn");

const surpriseModal = document.getElementById("surpriseModal");
const videoModal = document.getElementById("videoModal");

const closeSurprise = document.getElementById("closeSurprise");
const closeVideo = document.getElementById("closeVideo");

const birthdayVideo = document.getElementById("birthdayVideo");

surpriseBtn.addEventListener("click", () => {
    surpriseModal.style.display = "flex";
});

closeSurprise.addEventListener("click", () => {
    surpriseModal.style.display = "none";
});

videoBtn.addEventListener("click", () => {
    videoModal.style.display = "flex";
    birthdayVideo.play().catch(() => {});
});

closeVideo.addEventListener("click", () => {
    videoModal.style.display = "none";
    birthdayVideo.pause();
    birthdayVideo.currentTime = 0;
});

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
