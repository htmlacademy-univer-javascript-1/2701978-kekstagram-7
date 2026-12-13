
const bigPicture = document.querySelector('.big-picture');
const bigPictureImg = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsCount = bigPicture.querySelector('.comments-count');
const socialComments = bigPicture.querySelector('.social__comments');
const socialCaption = bigPicture.querySelector('.social__caption');
const commentCountBlock = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const closeButton = bigPicture.querySelector('.big-picture__cancel');

const COMMENT_TEMPLATE = document.querySelector('#comment').content.querySelector('.social__comment');

const renderComments = (comments) => {
  const fragment = document.createDocumentFragment();

  comments.forEach((comment) => {
    const commentElement = COMMENT_TEMPLATE.cloneNode(true);
    const img = commentElement.querySelector('.social__picture');
    img.src = comment.avatar;
    img.alt = comment.name;
    commentElement.querySelector('.social__text').textContent = comment.message;
    fragment.appendChild(commentElement);
  });

  socialComments.innerHTML = '';
  socialComments.appendChild(fragment);
};

const openBigPicture = (picture) => {
  bigPictureImg.src = picture.url;
  likesCount.textContent = picture.likes;
  commentsCount.textContent = picture.comments.length;
  socialCaption.textContent = picture.description;

  renderComments(picture.comments);

  commentCountBlock.classList.add('hidden');
  commentsLoader.classList.add('hidden');

  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
};

const closeBigPicture = () => {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
};

const onDocumentKeydown = (evt) => {
  if (evt.key === 'Escape') {
    evt.preventDefault();
    closeBigPicture();
    document.removeEventListener('keydown', onDocumentKeydown);
  }
};

const onBigPictureClick = (evt) => {
  if (evt.target === closeButton || evt.target.closest('.big-picture__cancel')) {
    closeBigPicture();
    document.removeEventListener('keydown', onDocumentKeydown);
  }
};

const initBigPicture = () => {
  bigPicture.addEventListener('click', onBigPictureClick);
};

const open = (picture) => {
  openBigPicture(picture);
  document.addEventListener('keydown', onDocumentKeydown);
};

export { initBigPicture, open };
