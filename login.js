document.addEventListener('DOMContentLoaded', function () {
    const loginForm = document.getElementById('login-form');
    const errorMessage = document.getElementById('error-message');

    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        if (username === 'masanori' && password === 'masanori2025') {
            window.location.href = 'tools.html';
        } else {
            errorMessage.textContent = 'Invalid username or password.';
        }
    });
});