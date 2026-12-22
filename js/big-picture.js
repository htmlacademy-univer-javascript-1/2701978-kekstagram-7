const COMMENTS_PER_PAGE = 5;

const bigPicture = document.querySelector('.big-picture');
const bigPictureImg = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const socialComments = bigPicture.querySelector('.social__comments');
const socialCaption = bigPicture.querySelector('.social__caption');
const commentCountBlock = bigPicture.querySelector('.social__comment-count');
const shownCountElement = bigPicture.querySelector('.social__comment-shown-count');
const totalCountElement = bigPicture.querySelector('.social__comment-total-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const closeButton = bigPicture.querySelector('.big-picture__cancel');

const COMMENT_TEMPLATE = document.querySelector('#comment').content.querySelector('.social__comment');

let currentComments = [];
let shownCommentsCount = 0;

const createCommentElement = (comment) => {
  const commentElement = COMMENT_TEMPLATE.cloneNode(true);
  const img = commentElement.querySelector('.social__picture');
  img.src = comment.avatar;
  img.alt = comment.name;
  commentElement.querySelector('.social__text').textContent = comment.message;
  return commentElement;
};

const renderComments = () => {
  const nextComments = currentComments.slice(shownCommentsCount, shownCommentsCount + COMMENTS_PER_PAGE);
  const fragment = document.createDocumentFragment();

  nextComments.forEach((comment) => {
    fragment.appendChild(createCommentElement(comment));
  });

  socialComments.appendChild(fragment);
  shownCommentsCount += nextComments.length;

  shownCountElement.textContent = shownCommentsCount;
  totalCountElement.textContent = currentComments.length;

  if (shownCommentsCount >= currentComments.length) {
    commentsLoader.classList.add('hidden');
  } else {
    commentsLoader.classList.remove('hidden');
  }
};

const resetComments = () => {
  socialComments.innerHTML = '';
  shownCommentsCount = 0;
};

const openBigPicture = (picture) => {
  bigPictureImg.src = picture.url;
  likesCount.textContent = picture.likes;
  socialCaption.textContent = picture.description;

  currentComments = picture.comments.slice();
  resetComments();
  renderComments();

  commentCountBlock.classList.remove('hidden');
};

const closeBigPicture = () => {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
  resetComments();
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

const onCommentsLoaderClick = () => {
  renderComments();
};

const initBigPicture = () => {
  bigPicture.addEventListener('click', onBigPictureClick);
  commentsLoader.addEventListener('click', onCommentsLoaderClick);
};

const open = (picture) => {
  openBigPicture(picture);
  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
};

export { initBigPicture, open };
