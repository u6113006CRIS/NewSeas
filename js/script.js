
document.addEventListener("DOMContentLoaded", function () {

    // REQUIREMENTS POP-UP
    const requirementsBtn = document.getElementById("requirementsBtn");
    const requirementsInfo = document.getElementById("requirementsInfo");

    if (requirementsBtn && requirementsInfo) {
        requirementsBtn.addEventListener("click", function () {
            requirementsInfo.showModal();
        });
    }


    // DONATION POP-UP
    const donateBtn = document.getElementById("donateBtn");
    const donateDialog = document.getElementById("donateDialog");
    const donationForm = document.getElementById("donationForm");

    if (donateBtn && donateDialog) {
        donateBtn.addEventListener("click", function (event) {
            event.preventDefault();
            donateDialog.showModal();
        });
    }

    if (donationForm && donateDialog) {
        donationForm.addEventListener("submit", function (event) {
            event.preventDefault();

            alert("Thank you for supporting NewSeas!");

            donationForm.reset();
            donateDialog.close();
        });
    }


    // SIGN UP POP-UP
    const signupBtn = document.getElementById("signupBtn");
    const signupDialog = document.getElementById("signupDialog");
    const registrationForm = document.getElementById("registrationForm");

    if (signupBtn && signupDialog) {
        signupBtn.addEventListener("click", function () {
            signupDialog.showModal();
        });
    }

    if (registrationForm && signupDialog) {
        registrationForm.addEventListener("submit", function (event) {
            event.preventDefault();

            alert("Thank you for your interest in NewSeas!");

            registrationForm.reset();
            signupDialog.close();
        });
    }
    // ANIMATED ACHIEVEMENT COUNTERS
    const counters = document.querySelectorAll(".counter");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = Number(counter.dataset.target);
                const duration = 1500;
                const startTime = performance.now();

                function updateCounter(currentTime) {
                    const progress = Math.min(
                        (currentTime - startTime) / duration, 1
                    );

                    counter.textContent = Math.floor(progress * target);

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                }

                requestAnimationFrame(updateCounter);
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach((counter) => {
        observer.observe(counter);
    });
        // SCROLL FADE-IN ANIMATION
    const fadeElements = document.querySelectorAll(".fade-in");

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                fadeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    fadeElements.forEach((element) => {
        fadeObserver.observe(element);
    });
});
