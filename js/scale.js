const SCALE_STEP = 25;
const SCALE_MIN = 25;
const SCALE_MAX = 100;
const SCALE_DEFAULT = 100;

const form = document.querySelector('.img-upload__form');
const image = form.querySelector('.img-upload__preview img');
const scaleControl = form.querySelector('.scale__control--value');
const scaleSmaller = form.querySelector('.scale__control--smaller');
const scaleBigger = form.querySelector('.scale__control--bigger');

const updateScale = (value) => {
  const percent = Math.max(SCALE_MIN, Math.min(SCALE_MAX, value));
  scaleControl.value = `${percent}%`;
  image.style.transform = `scale(${percent / 100})`;
};

const onSmallerClick = () => {
  updateScale(parseInt(scaleControl.value, 10) - SCALE_STEP);
};

const onBiggerClick = () => {
  updateScale(parseInt(scaleControl.value, 10) + SCALE_STEP);
};

const resetScale = () => {
  updateScale(SCALE_DEFAULT);
};

const initScale = () => {
  scaleSmaller.addEventListener('click', onSmallerClick);
  scaleBigger.addEventListener('click', onBiggerClick);
};

export { initScale, resetScale };
