const PICTURES_CONTAINER = document.querySelector('.pictures');
const PICTURE_TEMPLATE = document.querySelector('#picture').content.querySelector('.picture');

let pictures = [];

const renderMiniatures = (data) => {
  pictures = data;
  const oldMiniatures = PICTURES_CONTAINER.querySelectorAll('.picture');
  oldMiniatures.forEach((miniature) => miniature.remove());

  const fragment = document.createDocumentFragment();
  data.forEach((picture) => {
    const pictureElement = PICTURE_TEMPLATE.cloneNode(true);
    pictureElement.dataset.id = picture.id;

    const image = pictureElement.querySelector('.picture__img');
    image.src = picture.url;
    image.alt = picture.description;

    pictureElement.querySelector('.picture__likes').textContent = picture.likes;
    pictureElement.querySelector('.picture__comments').textContent = picture.comments.length;

    fragment.appendChild(pictureElement);
  });
  PICTURES_CONTAINER.appendChild(fragment);
};

const getPictureById = (id) => pictures.find((picture) => picture.id === id);

export { renderMiniatures, getPictureById };
