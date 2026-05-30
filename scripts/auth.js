let users = JSON.parse(localStorage.getItem('users')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

document.addEventListener('DOMContentLoaded', function() {
    initAuth();
});

function initAuth() {
    document.getElementById('showRegister').addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('registerForm').style.display = 'block';
    });
    
    document.getElementById('showLogin').addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('registerForm').style.display = 'none';
        document.getElementById('loginForm').style.display = 'block';
    });
    
    document.querySelector('#loginForm form').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        const password = this.querySelector('input[type="password"]').value;
        
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            currentUser = { email: user.email, name: user.name };
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            updateUserUI();
            closeModal();
            showNotification('Đăng nhập thành công!');
        } else {
            alert('Email hoặc mật khẩu không đúng!');
        }
    });
    
    document.querySelector('#registerForm form').addEventListener('submit', function(e) {
        e.preventDefault();
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const password = this.querySelectorAll('input[type="password"]')[0].value;
        const confirmPassword = this.querySelectorAll('input[type="password"]')[1].value;
        
        if (password !== confirmPassword) {
            alert('Mật khẩu xác nhận không khớp!');
            return;
        }
        
        if (users.find(u => u.email === email)) {
            alert('Email đã được sử dụng!');
            return;
        }
        
        users.push({ name, email, password });
        localStorage.setItem('users', JSON.stringify(users));
        
        currentUser = { email, name };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateUserUI();
        closeModal();
        showNotification('Đăng ký thành công!');
        
        this.reset();
    });
    
    if (currentUser) {
        updateUserUI();
    }
}

function updateUserUI() {
    const loginBtn = document.getElementById('loginBtn');
    if (currentUser) {
        loginBtn.innerHTML = `<i class="fas fa-user-circle"></i> ${currentUser.name}`;
        loginBtn.onclick = logout;
    } else {
        loginBtn.innerHTML = `<i class="fas fa-user"></i> Đăng nhập`;
        loginBtn.onclick = function() {
            document.getElementById('authModal').style.display = 'block';
        };
    }
}

function logout() {
    if (confirm('Bạn có muốn đăng xuất?')) {
        currentUser = null;
        localStorage.removeItem('currentUser');
        updateUserUI();
        showNotification('Đã đăng xuất!');
    }
}

function closeModal() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.style.display = 'none';
    });
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: 0 3px 10px rgba(0,0,0,0.3);
        z-index: 10000;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => notification.remove(), 2000);
}