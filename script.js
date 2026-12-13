const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? '×' : '☰';
});

navigation.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', event => {
  event.preventDefault();
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();

  if (!name || !email || !message) {
    status.textContent = 'Пожалуйста, заполните все поля.';
    return;
  }
  if (!email.includes('@') || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    status.textContent = 'Введите корректный адрес электронной почты.';
    form.elements.email.focus();
    return;
  }

  status.textContent = 'Открываем почтовую программу…';
  const subject = encodeURIComponent('Сообщение с сайта COFFEE HOUSE');
  const body = encodeURIComponent(`Имя: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:hello@coffeehouse.example?subject=${subject}&body=${body}`;
});
