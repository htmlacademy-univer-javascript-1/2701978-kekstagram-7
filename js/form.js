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
const submitButton = form.querySelector('.img-upload__submit');

const previewImage = form.querySelector('.img-upload__preview img');
const effectPreviews = form.querySelectorAll('.effects__preview');

let objectUrl = null;

const pristine = new Pristine(form, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__error',
});

const HASHTAG_REGEXP = /^#[a-zа-яё0-9]{1,19}$/i;
const MAX_HASHTAGS = 5;
const MAX_COMMENT_LENGTH = 140;

const getHashtags = (value) =>
  value.trim().split(/\s+/).filter((tag) => tag.length > 0);

pristine.addValidator(hashtagInput, (v) => getHashtags(v).every((t) => HASHTAG_REGEXP.test(t)), 'Невалидный хэштег');
pristine.addValidator(hashtagInput, (v) => { const h = getHashtags(v).map((t) => t.toLowerCase()); return h.length === new Set(h).size; }, 'Хэштеги повторяются');
pristine.addValidator(hashtagInput, (v) => getHashtags(v).length <= MAX_HASHTAGS, `Нельзя больше ${MAX_HASHTAGS} хэштегов`);
pristine.addValidator(commentInput, (v) => v.length <= MAX_COMMENT_LENGTH, `Длина комментария не больше ${MAX_COMMENT_LENGTH} символов`);

hashtagInput.addEventListener('input', () => {
  pristine.validate(hashtagInput);
});

commentInput.addEventListener('input', () => {
  pristine.validate(commentInput);
});

const showPreview = (file) => {
  if (objectUrl) {
    URL.revokeObjectURL(objectUrl);
  }
  objectUrl = URL.createObjectURL(file);
  previewImage.src = objectUrl;
  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = `url(${objectUrl})`;
  });
};

const onFileInputChange = () => {
  const file = fileInput.files[0];
  if (!file) {
    return;
  }
  const name = file.name.toLowerCase();
  if (FILE_TYPES.some((type) => name.endsWith(type))) {
    showPreview(file);
    overlay.classList.remove('hidden');
    body.classList.add('modal-open');
    document.addEventListener('keydown', onDocumentKeydown);
  }
};

const closeForm = () => {
  overlay.classList.add('hidden');
  body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  form.reset();
  pristine.reset();
  resetScale();
  resetEffects();
  if (objectUrl) {
    URL.revokeObjectURL(objectUrl);
    objectUrl = null;
  }
};

const onCancelButtonClick = () => {
  closeForm();
};

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    if (document.activeElement === hashtagInput || document.activeElement === commentInput) {
      return;
    }
    if (!document.querySelector('.error')) {
      closeForm();
    }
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
