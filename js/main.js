import { createPhotos } from './photos.js';
import { renderMiniatures } from './miniatures.js';
import { initBigPicture, open as openBigPicture } from './big-picture.js';
import { initForm } from './form.js';

const pictures = createPhotos(25);

initBigPicture();
renderMiniatures(pictures);

const picturesContainer = document.querySelector('.pictures');

picturesContainer.addEventListener('click', (evt) => {
  const pictureElement = evt.target.closest('.picture');
  if (!pictureElement) {
    return;
  }
  evt.preventDefault();

  const pictureId = Number(pictureElement.dataset.id);
  const picture = pictures.find((p) => p.id === pictureId);

  if (picture) {
    openBigPicture(picture);
  }
});

initForm();
