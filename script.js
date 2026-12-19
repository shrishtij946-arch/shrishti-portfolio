// Dark Mode Toggle
const themeBtn = document.getElementById('theme-toggle');

if (themeBtn) {
    themeBtn.addEventListener('click', function () {
        document.body.classList.toggle('dark-theme');
    });
}

// Typing Animation
const roles = [
    "Aspiring Web Developer",
    "CSE Diploma Graduate",
    "Frontend Learner"
];

const typingText = document.getElementById('typing-text');

if (typingText) {
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {
        const currentRole = roles[roleIndex];

        if (!deleting) {
            typingText.textContent =
                currentRole.substring(0, charIndex + 1);
            charIndex++;

            if (charIndex === currentRole.length) {
                deleting = true;
                setTimeout(typeEffect, 1200);
                return;
            }
        } else {
            typingText.textContent =
                currentRole.substring(0, charIndex - 1);
            charIndex--;

            if (charIndex === 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
            }
        }

        setTimeout(typeEffect, deleting ? 50 : 100);
    }

    typeEffect();
}
