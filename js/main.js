import { renderMiniatures, getPictureById } from './miniatures.js';
import { initBigPicture, open as openBigPicture } from './big-picture.js';
import { initForm } from './form.js';
import { getData } from './api.js';
import { showErrorMessage } from './message.js';
import { initFilters } from './filters.js';

initBigPicture();
initForm();

getData()
  .then((data) => {
    renderMiniatures(data);
    initFilters(data);
  })
  .catch((err) => {
    showErrorMessage();
    const dataError = document.createElement('section');
    dataError.className = 'data-error';
    dataError.innerHTML = '<h2 class="data-error__title">Не удалось загрузить данные</h2>';
    document.body.appendChild(dataError);
    // eslint-disable-next-line no-console
    console.error(err.message);
  });

const picturesContainer = document.querySelector('.pictures');
picturesContainer.addEventListener('click', (evt) => {
  const pictureElement = evt.target.closest('.picture');
  if (!pictureElement) {
    return;
  }
  evt.preventDefault();

  const pictureId = Number(pictureElement.dataset.id);
  const picture = getPictureById(pictureId);

  if (picture) {
    openBigPicture(picture);
  }
});
