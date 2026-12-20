import { isEscapeKey } from './util.js';
import { initScale, resetScale } from './scale.js';
import { initEffects, resetEffects } from './effects.js';
import { sendData } from './api.js';
import { showSuccessMessage, showErrorMessage } from './message.js';

const FILE_TYPES = ['jpg', 'jpeg', 'png'];

const body = document.body;
const form = document.querySelector('.img-upload__form');
const overlay = form.querySelector('.img-upload__overlay');
const cancelButton = form.querySelector('.img-upload__cancel');
const fileInput = form.querySelector('.img-upload__input');
const hashtagInput = form.querySelector('.text__hashtags');
const commentInput = form.querySelector('.text__description');

const pristine = new Pristine(form, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__error',
});

const HASHTAG_REGEXP = /^#[a-zа-яё0-9]{1,19}$/i;
const MAX_HASHTAGS = 5;
const MAX_COMMENT_LENGTH = 140;

const getHashtags = (value) =>
  value
    .trim()
    .split(/\s+/)
    .filter((tag) => tag.length > 0);

const hasValidHashtags = (value) => {
  const hashtags = getHashtags(value);
  return hashtags.every((tag) => HASHTAG_REGEXP.test(tag));
};

const hasUniqueHashtags = (value) => {
  const hashtags = getHashtags(value).map((tag) => tag.toLowerCase());
  return hashtags.length === new Set(hashtags).size;
};

const hasValidHashtagsCount = (value) =>
  getHashtags(value).length <= MAX_HASHTAGS;

const hasValidComment = (value) => value.length <= MAX_COMMENT_LENGTH;

pristine.addValidator(
  hashtagInput,
  hasValidHashtags,
  'Невалидный хэштег. Хэштег должен начинаться с # и содержать только буквы и цифры (1-19 символов)',
  2,
  true
);

pristine.addValidator(
  hashtagInput,
  hasUniqueHashtags,
  'Хэштеги повторяются',
  1,
  true
);

pristine.addValidator(
  hashtagInput,
  hasValidHashtagsCount,
  `Нельзя указать больше ${MAX_HASHTAGS} хэштегов`,
  3,
  true
);

pristine.addValidator(
  commentInput,
  hasValidComment,
  `Длина комментария не может быть больше ${MAX_COMMENT_LENGTH} символов`,
  1,
  true
);

const onFileInputChange = () => {
  const file = fileInput.files[0];
  if (!file) {
    return;
  }

  const fileName = file.name.toLowerCase();
  const matches = FILE_TYPES.some((type) => fileName.endsWith(type));

  if (matches) {
    overlay.classList.remove('hidden');
    body.classList.add('modal-open');
    document.addEventListener('keydown', onDocumentKeydown);
  }
};

// Закрытие формы
const closeForm = () => {
  overlay.classList.add('hidden');
  body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  form.reset();
  pristine.reset();
  resetScale();
  resetEffects();
};

const onCancelButtonClick = () => {
  closeForm();
};

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    // Не закрываем, если фокус в поле ввода
    if (
      document.activeElement === hashtagInput ||
      document.activeElement === commentInput
    ) {
      evt.stopPropagation();
      return;
    }
    closeForm();
  }
}

const initForm = () => {
  fileInput.addEventListener('change', onFileInputChange);
  cancelButton.addEventListener('click', onCancelButtonClick);
  initScale();
  initEffects();

  form.addEventListener('submit', (evt) => {
    evt.preventDefault();

    if (pristine.validate()) {
      const submitButton = form.querySelector('.img-upload__submit');
      submitButton.disabled = true;

      sendData(new FormData(form))
        .then(() => {
          closeForm();
          showSuccessMessage();
        })
        .catch(() => {
          showErrorMessage();
        })
        .finally(() => {
          submitButton.disabled = false;
        });
    }
  });
};

export { initForm };
