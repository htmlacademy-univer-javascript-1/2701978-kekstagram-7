
const PICTURES_CONTAINER = document.querySelector('.pictures');
const PICTURE_TEMPLATE = document.querySelector('#picture').content.querySelector('.picture');

const renderMiniatures = (pictures) => {
  const fragment = document.createDocumentFragment();

  pictures.forEach((picture) => {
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

export { renderMiniatures };
