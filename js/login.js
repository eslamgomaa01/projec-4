// ================== LOGIN.JS ==================
let users = JSON.parse(localStorage.getItem('users')) || [];
let loggedInUser = JSON.parse(localStorage.getItem('loggedInUser')) || null;

const loginBtn = document.getElementById('loginBtn');

loginBtn.addEventListener('click', () => {
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    if(!username || !password) {
        alert('Please fill all fields');
        return;
    }

    const user = users.find(u => u.username === username && u.password === password);

    if(user) {
        loggedInUser = user;
        localStorage.setItem('loggedInUser', JSON.stringify(loggedInUser));
        window.location.href = 'index.html';
    } else {
        alert('Username or Password is incorrect');
    }
});