
/* =========================================
   1. GET HTML ELEMENTS
========================================= */

const giftButton = document.getElementById("giftButton");

const welcomeScreen = document.getElementById("welcomeScreen");
const announcementScreen = document.getElementById("announcementScreen");
const loadingScreen = document.getElementById("loadingScreen");
const envelopeScreen = document.getElementById("envelopeScreen");
const letterScreen = document.getElementById("letterScreen");

const announcementContinue = document.getElementById("announcementContinue");

const loadingProgress = document.getElementById("loadingProgress");
const loadingPercent = document.getElementById("loadingPercent");
const loadingMessage = document.getElementById("loadingMessage");

const envelope = document.getElementById("envelope");

const backToWelcome = document.getElementById("backToWelcome");
const backToEnvelope = document.getElementById("backToEnvelope");


/* =========================================
   2. TRANSITION SETTINGS
========================================= */

let isTransitioning = false;


/* =========================================
   3. CHANGE SCREEN WITH ANIMATION
========================================= */

function changeScreen(currentScreen, nextScreen) {

    if (isTransitioning) return;

    isTransitioning = true;

    currentScreen.style.transition = "opacity 0.5s ease";
    currentScreen.style.opacity = "0";

    setTimeout(() => {

        currentScreen.classList.add("hidden");
        currentScreen.style.opacity = "";

        nextScreen.classList.remove("hidden");

        nextScreen.style.opacity = "0";
        nextScreen.style.transform = "translateY(20px)";

        void nextScreen.offsetWidth;

        nextScreen.style.transition =
            "opacity 0.7s ease, transform 0.7s ease";

        nextScreen.style.opacity = "1";
        nextScreen.style.transform = "translateY(0)";

        window.scrollTo(0, 0);

        setTimeout(() => {

            nextScreen.style.transition = "";
            nextScreen.style.opacity = "";
            nextScreen.style.transform = "";

            isTransitioning = false;

        }, 750);

    }, 500);
}


/* =========================================
   4. OPEN YOUR GIFT
========================================= */

giftButton.addEventListener("click", function () {

    changeScreen(welcomeScreen, announcementScreen);

});


/* =========================================
   5. CONTINUE TO FAKE LOADING SCREEN
========================================= */

announcementContinue.addEventListener("click", function () {

    changeScreen(announcementScreen, loadingScreen);

    loadingProgress.style.width = "0%";
    loadingPercent.textContent = "0%";

    const messages = [
        "Checking if you are qualified to receive this gift...",
        "Consulting the management...",
        "Reviewing your application...",
        "Asking the cat for approval...",
        "Approval granted. (Wala ka namang choice.)"
    ];

    let progress = 0;

    const loadingInterval = setInterval(function () {

        progress++;

        loadingProgress.style.width = progress + "%";
        loadingPercent.textContent = progress + "%";

        if (progress === 20) {
            loadingMessage.textContent = messages[1];
        }

        if (progress === 40) {
            loadingMessage.textContent = messages[2];
        }

        if (progress === 60) {
            loadingMessage.textContent = messages[3];
        }

        if (progress === 80) {
            loadingMessage.textContent = messages[4];
        }

        if (progress >= 100) {

            clearInterval(loadingInterval);

            setTimeout(function () {

                changeScreen(loadingScreen, envelopeScreen);

            }, 300);

        }

    }, 50);

});


/* =========================================
   6. OPEN ENVELOPE
========================================= */

envelope.addEventListener("click", function () {

    if (isTransitioning) return;

    isTransitioning = true;

    envelope.classList.add("opening");

    setTimeout(function () {

        envelopeScreen.classList.add("zoom-background");

        envelope.classList.add("paper-zoom");

        setTimeout(function () {

            letterScreen.classList.remove("hidden");
            letterScreen.classList.add("paper-reveal");

            setTimeout(function () {

                envelopeScreen.classList.add("hidden");
                envelopeScreen.classList.remove("zoom-background");

                envelope.classList.remove("opening", "paper-zoom");

                window.scrollTo(0, 0);

                setTimeout(function () {

                    letterScreen.classList.remove("paper-reveal");
                    isTransitioning = false;

                }, 650);

            }, 650);

        }, 1400);

    }, 1150);

});


/* =========================================
   7. BACK TO WELCOME PAGE
========================================= */

backToWelcome.addEventListener("click", function () {

    changeScreen(envelopeScreen, welcomeScreen);

});


/* =========================================
   8. BACK TO ENVELOPE
========================================= */

backToEnvelope.addEventListener("click", function () {

    envelope.classList.remove("opening");

    changeScreen(letterScreen, envelopeScreen);

});
