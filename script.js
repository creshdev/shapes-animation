document.addEventListener('DOMContentLoaded', function() {
    const shapes = document.querySelectorAll('.shape');
    const showPasswordCheckbox = document.getElementById('show-password');
    const passwordInput = document.getElementById('password');
    const emailInput = document.getElementById('email');
    const passwordInput2 = document.getElementById('password');
    const leftHalf = document.querySelector('.left-half');

    function isValidEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    function isValidPassword(password) {
        return password.length >= 6;
    }

    function updateShapes() {
        const email = emailInput.value;
        const password = passwordInput2.value;
        const emailValid = isValidEmail(email);
        const passwordValid = isValidPassword(password);

        shapes.forEach(shape => {
            shape.classList.remove('sad', 'frightened', 'surprised');
            if (!emailValid || !passwordValid) {
                shape.classList.add('sad', 'surprised');
            }
        });
    }

    emailInput.addEventListener('input', updateShapes);
    passwordInput2.addEventListener('input', updateShapes);

    // Prevent form submission if invalid
    const form = document.querySelector('.login-form');
    form.addEventListener('submit', function(event) {
        const email = emailInput.value;
        const password = passwordInput2.value;
        if (!isValidEmail(email) || !isValidPassword(password)) {
            event.preventDefault();
            alert('Invalid email or password (password must be at least 6 characters)');
            updateShapes(); // ensure emotions are shown
        }
    });

    // Animate shapes leaning towards cursor

    document.addEventListener('mousemove', function(event) {
        const mouseX = event.clientX;
        const mouseY = event.clientY;

        shapes.forEach(shape => {
            const rect = shape.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            const dx = mouseX - centerX;
            const dy = mouseY - centerY;
            const angle = Math.atan2(dy, dx);

            // Small lean angle
            const leanAngle = angle * 0.1; // small factor

            shape.style.transform = `rotate(${leanAngle}rad)`;
        });
    });

    // Come back when mouse leaves
    leftHalf.addEventListener('mouseleave', function() {
        shapes.forEach(shape => {
            shape.style.transform = 'rotate(0rad)';
        });
    });

    // Eyes following cursor
    const pupils = document.querySelectorAll('.pupil');

    document.addEventListener('mousemove', function(event) {
        pupils.forEach(pupil => {
            const eye = pupil.parentElement;
            const eyeRect = eye.getBoundingClientRect();
            const eyeCenterX = eyeRect.left + eyeRect.width / 2;
            const eyeCenterY = eyeRect.top + eyeRect.height / 2;

            const mouseX = event.clientX;
            const mouseY = event.clientY;

            const dx = mouseX - eyeCenterX;
            const dy = mouseY - eyeCenterY;
            const distance = Math.sqrt(dx * dx + dy * dy);

            const maxMove = 7.5;
            let moveX = 0;
            let moveY = 0;
            if (distance > 0) {
                moveX = (dx / distance) * maxMove;
                moveY = (dy / distance) * maxMove;
            }

            pupil.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    });
});