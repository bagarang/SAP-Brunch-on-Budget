// js/auth.js

// Fungsi Login (sudah ada di index.html, kita satukan di sini agar bersih)
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const user = document.getElementById('username').value;
        const pass = document.getElementById('password').value;

        // Dummy Login logic (Akan diganti integrasi API Google Sheets nanti)
        if(user === 'admin' && pass === 'admin123') {
            sessionStorage.setItem('role', 'admin');
            sessionStorage.setItem('isLoggedIn', 'true');
            window.location.href = 'dashboard.html';
        } else if(user === 'kasir' && pass === 'kasir123') {
            sessionStorage.setItem('role', 'kasir');
            sessionStorage.setItem('isLoggedIn', 'true');
            window.location.href = 'dashboard.html';
        } else {
            alert('Akses Ditolak: Username atau Password salah!');
        }
    });
}

/**
 * Fungsi untuk memvalidasi apakah user sudah login.
 * Jika belum, akan dilempar kembali ke halaman login.
 */
function checkAccess() {
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    const role = sessionStorage.getItem('role');

    if (isLoggedIn !== 'true') {
        window.location.href = 'index.html';
        return null;
    }
    return role;
}