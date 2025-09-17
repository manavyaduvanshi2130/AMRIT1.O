// Background images array
const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

// Function to change background slide
function changeSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}

// Change slide every 5 seconds
setInterval(changeSlide, 5000);

// Login validation
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const username = loginForm.username.value.trim();
        const password = loginForm.password.value;
        const userType = loginForm.userType.value;

        if (userType === 'admin') {
            if (username === 'ADMIN' && password === '2130') {
                localStorage.setItem('amritAdminLoggedIn', 'true');
                window.location.href = 'adminDashboard.html';
            } else {
                alert('Invalid admin username or password.');
            }
        } else if (userType === 'user') {
            if (username === 'PEGASUS' && password === '2130') {
                localStorage.setItem('amritLoggedIn', 'true');
                window.location.href = 'home.html';
            } else {
                alert('Invalid username or password. Please try again.');
            }
        } else {
            alert('Please select a user type.');
        }
    });
}

// Logout button toggle on all pages
const loginLogoutBtn = document.getElementById('loginLogoutBtn');
if (loginLogoutBtn) {
    if (localStorage.getItem('amritLoggedIn') === 'true') {
        loginLogoutBtn.textContent = 'Logout';
        loginLogoutBtn.href = '#';
        loginLogoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('amritLoggedIn');
            window.location.href = 'index.html';
        });
    } else {
        loginLogoutBtn.textContent = 'Login';
        loginLogoutBtn.href = 'index.html';
    }
}
