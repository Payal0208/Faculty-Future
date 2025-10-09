// frontend/script.js
const modal = document.getElementById('authModal');
const authBtn = document.getElementById('authBtn');
const closeBtn = document.getElementsByClassName('close')[0];
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const authTabs = document.querySelectorAll('.auth-tab');

// Check authentication status on page load
document.addEventListener('DOMContentLoaded', function() {
    checkAuthStatus();
});

// Check if user is authenticated
function checkAuthStatus() {
    const token = localStorage.getItem('token');
    if (token && authBtn) {
        authBtn.textContent = 'Logout';
        authBtn.onclick = function() {
            localStorage.removeItem('token');
            window.location.reload();
        };
    }
}

authBtn.onclick = function() {
    const token = localStorage.getItem('token');
    if (token) {
        localStorage.removeItem('token');
        window.location.reload();
    } else {
        modal.style.display = 'block';
    }
}

closeBtn.onclick = function() {
    modal.style.display = 'none';
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// Tab functionality
authTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        authTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        if (tab.dataset.tab === 'login') {
            loginForm.classList.add('active');
            signupForm.classList.remove('active');
        } else {
            signupForm.classList.add('active');
            loginForm.classList.remove('active');
        }
    });
});

// Handle signup form submission
signupForm.onsubmit = async function (e) {
    e.preventDefault();

    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;

    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    try {
        const response = await fetch('http://localhost:5000/auth/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, password })
        });

        const data = await response.json();
        
        if (response.ok) {
            alert(data.message);
            modal.style.display = 'none';
            // Switch to login tab after successful signup
            document.querySelector('[data-tab="login"]').click();
        } else {
            alert(data.error);
        }
    } catch (error) {
        console.error('Signup error:', error);
        alert('An error occurred during signup. Please try again.');
    }
};

// Handle login form submission
loginForm.onsubmit = async function (e) {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    try {
        const response = await fetch('http://localhost:5000/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();
        
        if (response.ok && data.token) {
            // Store token in local storage
            localStorage.setItem('token', data.token);
            alert('Login successful!');
            modal.style.display = 'none';
            
            // Update auth button to logout
            if (authBtn) {
                authBtn.textContent = 'Logout';
                authBtn.onclick = function() {
                    localStorage.removeItem('token');
                    window.location.reload();
                };
            }
            
            // Redirect or reload based on current page
            if (window.location.pathname.includes('faculty.html')) {
                window.location.reload();
            } else if (window.location.pathname.includes('vacancies.html')) {
                window.location.reload();
            } else if (window.location.pathname.includes('add-vacancy.html')) {
                window.location.reload();
            } else {
                window.location.href = 'faculty.html';
            }
        } else {
            alert(data.error || 'Login failed');
        }
    } catch (error) {
        console.error('Login error:', error);
        alert('An error occurred during login. Please try again.');
    }
};