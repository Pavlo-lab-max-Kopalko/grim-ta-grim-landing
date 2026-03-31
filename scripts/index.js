import { initFormValidation } from './formValidate.js';

const modal = document.getElementsByClassName('modal-overlay')[0];
const openButtons = document.querySelectorAll('.js-open-modal');
const closeButton = document.querySelector('.js-close-modal');

console.log(modal);

openButtons.forEach(button => {
  button.addEventListener('click', () => {
    const row = button.closest('tr');

    if (row) {
      const place = row.cells[0].innerText;
      const date = row.cells[2].innerText;

      document.getElementsByClassName('modal-place')[0].innerText = `Місце проведення: ${place}`;
      document.getElementsByClassName('modal-date')[0].innerText = `Час проведення: ${date}`;
    }

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  });
});

closeButton.addEventListener('click', () => {
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
});

window.addEventListener('click', (event) => {
  if (event.target === modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
});

initFormValidation();
