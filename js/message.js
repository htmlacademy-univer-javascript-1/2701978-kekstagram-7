import { isEscapeKey } from './util.js';

const body = document.body;
const successTemplate = document.querySelector('#success').content.querySelector('.success');
const errorTemplate = document.querySelector('#error').content.querySelector('.error');

const showMessage = (template, buttonSelector) => {
  const message = template.cloneNode(true);
  message.style.zIndex = '10000';
  body.appendChild(message);

  const button = message.querySelector(buttonSelector);
  const onMessageClick = (evt) => {
    if (evt.target === message || evt.target === button || evt.target.closest(buttonSelector)) {
      removeMessage();
    }
  };
  const onDocumentKeydown = (evt) => {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      removeMessage();
    }
  };
  function removeMessage() {
    message.remove();
    document.removeEventListener('click', onMessageClick);
    document.removeEventListener('keydown', onDocumentKeydown);
  }

  document.addEventListener('click', onMessageClick);
  document.addEventListener('keydown', onDocumentKeydown);
};

const showSuccessMessage = () => showMessage(successTemplate, '.success__button');
const showErrorMessage = () => showMessage(errorTemplate, '.error__button');

export { showSuccessMessage, showErrorMessage };
