const container = document.querySelector('.container');
const registerBtn = document.querySelector('.register-btn');
const loginBtn = document.querySelector('.login-btn');

registerBtn.addEventListener('click', () => {
    container.classList.add('active');
})

loginBtn.addEventListener('click', () => {
    container.classList.remove('active');
})

// Handle Login submit -> save user and go to products
const loginForm = document.querySelector('.form-box.login form');
if(loginForm){
  loginForm.addEventListener('submit', function(e){
    e.preventDefault();
    const u = loginForm.querySelector('input[type="text"]')?.value.trim();
    const p = loginForm.querySelector('input[type="password"]')?.value.trim();
    if(u && p){
      try{ localStorage.setItem('last_login_user', u); }catch(err){}
      window.location.href = 'product2.html';
    }
  });
}

// Handle Register submit -> save to users, set session, go to products
const registerForm = document.querySelector('.form-box.register form');
if(registerForm){
  registerForm.addEventListener('submit', function(e){
    e.preventDefault();
    const inputs = registerForm.querySelectorAll('input');
    const u = inputs[0]?.value.trim();
    const em = inputs[1]?.value.trim();
    const pw = inputs[2]?.value.trim();
    if(u && em && pw){
      try{
        const users = JSON.parse(localStorage.getItem('users')||'[]');
        if(!users.some(x=>x.username===u)){
          users.push({username:u, email:em, password:pw});
          localStorage.setItem('users', JSON.stringify(users));
        }
        localStorage.setItem('last_login_user', u);
      }catch(err){}
      window.location.href = 'product2.html';
    }
  });
}