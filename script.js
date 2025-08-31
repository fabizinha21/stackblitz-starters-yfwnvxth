// Pega o botão de alternar modo e o ícone dentro dele
const toggleBtn = document.getElementById('dark-mode-toggle');
const toggleIcon = toggleBtn.querySelector('i');
const body = document.body;

// Função para aplicar o modo escuro e mudar o ícone para lua
function applyDarkMode() {
  body.classList.add('dark-mode');
  toggleIcon.classList.remove('bi-brightness-high');
  toggleIcon.classList.add('bi-moon-stars');
  localStorage.setItem('theme', 'dark');
}

// Função para remover o modo escuro e mudar o ícone para sol
function removeDarkMode() {
  body.classList.remove('dark-mode');
  toggleIcon.classList.remove('bi-moon-stars');
  toggleIcon.classList.add('bi-brightness-high');
  localStorage.setItem('theme', 'light');
}

// Verifica a preferência do usuário salva no navegador
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  applyDarkMode();
} else if (savedTheme === 'light') {
  removeDarkMode();
} else if (
  window.matchMedia &&
  window.matchMedia('(prefers-color-scheme: dark)').matches
) {
  applyDarkMode();
} else {
  removeDarkMode();
}

// Adiciona o evento de clique ao botão
toggleBtn.addEventListener('click', () => {
  if (body.classList.contains('dark-mode')) {
    removeDarkMode();
  } else {
    applyDarkMode();
  }
});
