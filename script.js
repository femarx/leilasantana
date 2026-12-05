// Menu no celular
const btn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
btn.addEventListener('click', () => {
  const aberto = menu.classList.toggle('aberto');
  btn.setAttribute('aria-expanded', aberto);
});
menu.addEventListener('click', e => {
  if (e.target.tagName === 'A') {
    menu.classList.remove('aberto');
    btn.setAttribute('aria-expanded', 'false');
  }
});

// Copiar chave Pix
const copiar = document.querySelector('.copiar');
copiar.addEventListener('click', async () => {
  const chave = document.getElementById('pix').textContent;
  try {
    await navigator.clipboard.writeText(chave);
    copiar.textContent = 'Chave copiada';
  } catch {
    copiar.textContent = 'Copie manualmente';
  }
  setTimeout(() => (copiar.textContent = 'Copiar chave'), 2500);
});

// Ano no rodapé
document.getElementById('ano').textContent = new Date().getFullYear();
