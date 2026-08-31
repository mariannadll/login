const email = document.getElementById('email');
const senha = document.getElementById('senha');
const btnMostrar = document.getElementById('btnMostrar');
const form = document.getElementById('loginForm');

btnMostrar.addEventListener('click', () => {
  if (senha.type === 'password') {
    senha.type = 'text';
  } else {
    senha.type = 'password';
  }
});

form.addEventListener('submit', (e) => {
  e.preventDefault(); 
  
  let valido = true;
  

  document.getElementById('emailMsg').textContent = '';
  document.getElementById('senhaMsg').textContent = '';

  if (!email.value.includes('@') || !email.value.includes('.')) {
    document.getElementById('emailMsg').textContent = 'Digite um e-mail válido!';
    valido = false;
  }

  if (senha.value.trim() === '') {
    document.getElementById('senhaMsg').textContent = 'Digite sua senha!';
    valido = false;
  }

  if (valido) {
    alert('Login realizado com sucesso!');
  }
});