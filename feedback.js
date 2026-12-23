const form = document.querySelector('#feedback');
const status = document.querySelector('#feedback-status');

form.addEventListener('input', () => {
  status.textContent = '';
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  for (const field of form.querySelectorAll('input, textarea')) {
    field.value = field.value.trim();
  }

  if (form.reportValidity()) {
    status.textContent = 'Форма заполнена.';
  }
});
