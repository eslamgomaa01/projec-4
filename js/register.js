// ================== REGISTER.JS ==================
let users = JSON.parse(localStorage.getItem('users')) || [];

const registerBtn = document.getElementById('registerBtn');

registerBtn.addEventListener('click', () => {
    const username = document.getElementById('regUsername').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value.trim();

    if(!username || !email || !password) {
        alert('Please fill all fields');
        return;
    }

    const exists = users.some(u => u.username === username || u.email === email);
    if(exists) {
        alert('Username or Email already exists');
        return;
    }

    const newUser = {username,email,password};
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    alert('Account created successfully!');
    window.location.href = 'login.html';
});