export function initFormValidation() {  
  const form = document.getElementsByClassName('contacts__form')[0];
  const nameInput = document.querySelector('input[name="name"]');
  const emailInput = document.querySelector('input[name="email"]');
  const messageTextarea = document.querySelector('textarea[name="message"]');

  console.log(form);

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let hasErrors = false;
    const nameError = document.getElementById('error-name');
    const emailError = document.getElementById('error-email');
    const messageError = document.getElementById('error-message');

    console.log(emailError);
    
    emailError.classList.remove('send-message__error--email-visible');
    nameError.classList.remove('send-message__error--name-visible');
    messageError.classList.remove('send-message__error--message-visible');

    if (nameInput.value.trim() === '' || nameInput.value.length < 3) {
      nameError.classList.add('send-message__error--name-visible');
      hasErrors = true;
    }

    const emailRegex = /^\S+@\S+\.\S+$/;
  
    if (!emailRegex.test(emailInput.value.trim())) {
      emailError.classList.add('send-message__error--email-visible');
      hasErrors = true;
    }

    if (messageTextarea.value.trim() === '' || messageTextarea.value.length < 10) {
      messageError.classList.add('send-message__error--message-visible');
      hasErrors = true;
    }

    if (hasErrors) {
      return;
    }

    document.querySelector('input[name="name"]').value = '';
    document.querySelector('input[name="email"]').value = '';
    document.querySelector('textarea[name="message"]').value = '';

    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
