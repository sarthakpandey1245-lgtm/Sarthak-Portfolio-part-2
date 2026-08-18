/* =====================================================
   TAB NAVIGATION
   Only the selected tab is visible.
===================================================== */

const tabs = document.querySelectorAll(".tab");
const pages = document.querySelectorAll(".page");
const progress = document.getElementById("tabProgress");
const transition = document.getElementById("pageTransition");

const pageNames = ["home", "about", "skills", "projects", "contact"];
let currentPage = "home";
let isChangingPage = false;

function updateProgress(pageName) {
    const index = pageNames.indexOf(pageName);
    progress.style.width = ((index + 1) / pageNames.length) * 100 + "%";
}

function showPage(pageName) {
    if (!pageNames.includes(pageName) || pageName === currentPage || isChangingPage) {
        return;
    }

    isChangingPage = true;
    transition.classList.add("active");
    playWhoosh();

    setTimeout(function () {

        /* Hide every page first */
        pages.forEach(function (page) {
            page.classList.remove("active");
        });

        /* Remove active state from every tab */
        tabs.forEach(function (tab) {
            tab.classList.remove("active");
        });

        /* Show ONLY the selected page */
        document.getElementById(pageName).classList.add("active");
        document.querySelector('[data-tab="' + pageName + '"]').classList.add("active");

        currentPage = pageName;
        updateProgress(pageName);

        /* Keep URL useful without reloading the page */
        history.replaceState(null, "", "#" + pageName);
        window.scrollTo(0, 0);

    }, 380);

    setTimeout(function () {
        transition.classList.remove("active");
        isChangingPage = false;
    }, 820);
}

/* Header tabs */
tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
        showPage(tab.dataset.tab);
    });
});

/* Logo and buttons that use data-tab */
document.querySelectorAll("[data-tab]:not(.tab)").forEach(function (button) {
    button.addEventListener("click", function () {
        showPage(button.dataset.tab);
    });
});

/* Open a tab directly if the URL contains #about, #skills etc. */
const startingPage = window.location.hash.replace("#", "");
if (pageNames.includes(startingPage)) {
    pages.forEach(function (page) {
        page.classList.remove("active");
    });
    document.getElementById(startingPage).classList.add("active");
    tabs.forEach(function (tab) {
        tab.classList.toggle("active", tab.dataset.tab === startingPage);
    });
    currentPage = startingPage;
}
updateProgress(currentPage);


/* =====================================================
   BACKGROUND VIDEO
   The uploaded project currently contains background1.mp4.
   Keep this simple until more background files are added.
===================================================== */

const video = document.getElementById("bg-video");
const changeBg = document.getElementById("changeBg");

changeBg.addEventListener("click", function () {
    makeTransition();

    /* Replays the existing background without inventing files. */
    setTimeout(function () {
        video.currentTime = 0;
        video.play().catch(function () {});
    }, 380);
});


/* =====================================================
   SOUND BUTTON
===================================================== */

const soundBtn = document.getElementById("soundBtn");

soundBtn.addEventListener("click", function () {
    if (video.muted) {
        video.muted = false;
        soundBtn.textContent = "🔊 Sound On";
        playWhoosh();
    } else {
        video.muted = true;
        soundBtn.textContent = "🔇 Sound Off";
    }
});


/* =====================================================
   CINEMATIC SOUND EFFECT
   Generated in browser — no extra audio file needed.
===================================================== */

let audioContext;

function playWhoosh() {
    try {
        if (!audioContext) {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }

        if (audioContext.state === "suspended") {
            audioContext.resume();
        }

        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(650, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(90, audioContext.currentTime + 0.35);

        gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.10, audioContext.currentTime + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.4);

        oscillator.connect(gain);
        gain.connect(audioContext.destination);
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.4);
    } catch (error) {
        console.log("Sound effect unavailable.");
    }
}

function makeTransition() {
    transition.classList.add("active");
    playWhoosh();

    setTimeout(function () {
        transition.classList.remove("active");
    }, 820);
}


/* =====================================================
   SMALL 3D MOUSE EFFECT ON PROFILE
===================================================== */

const orb = document.getElementById("heroOrb");

if (orb) {
    document.addEventListener("mousemove", function (event) {
        const x = (event.clientX / window.innerWidth - 0.5) * 18;
        const y = (event.clientY / window.innerHeight - 0.5) * -18;
        orb.style.transform = "translate(" + x + "px," + y + "px)";
    });
}

// Visitor contact form
const visitorForm = document.getElementById("visitorForm");
const formStatus = document.getElementById("formStatus");
const FORM_ENDPOINT = "1ZmtdCzhiv5lBsIqZ15zrdU3WMCkwvHZ542Sx18YHMBQ";

if (visitorForm) {
    visitorForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        if (FORM_ENDPOINT.includes("PASTE_YOUR")) {
            formStatus.textContent = "Backend is not connected yet. Add your Google Apps Script Web App URL in script.js.";
            formStatus.classList.add("error");
            return;
        }

        const button = visitorForm.querySelector("button[type=submit]");
        const honeypot = visitorForm.querySelector('[name="website"]');

        if (honeypot && honeypot.value.trim() !== "") {
            return;
        }

        button.disabled = true;
        button.textContent = "Sending...";
        formStatus.textContent = "";
        formStatus.classList.remove("error");

        const data = new URLSearchParams(new FormData(visitorForm));
        const params = new URLSearchParams(window.location.search);
        data.append("source", params.get("from") || document.referrer || "direct");
        data.append("page", window.location.href);

        try {
            await fetch(FORM_ENDPOINT, {
                method: "POST",
                mode: "no-cors",
                body: data
            });

            visitorForm.reset();
            formStatus.textContent = "Message sent. Thank you for visiting!";
        } catch (error) {
            formStatus.textContent = "Something went wrong. Please try again.";
            formStatus.classList.add("error");
        } finally {
            button.disabled = false;
            button.textContent = "Send Message ↗";
        }
    });
}
