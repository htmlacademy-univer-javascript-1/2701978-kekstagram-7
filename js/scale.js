const SCALE_STEP = 25;
const SCALE_MIN = 25;
const SCALE_MAX = 100;
const SCALE_DEFAULT = 100;
const form = document.querySelector('.img-upload__form');
const scaleSmaller = form.querySelector('.scale__control--smaller');
const scaleBigger = form.querySelector('.scale__control--bigger');
const scaleValue = form.querySelector('.scale__control--value');
const scaleInput = form.querySelector('[name="scale"]');
const image = form.querySelector('.img-upload__preview img');

const updateScale = (value) => {
  if (value < SCALE_MIN) {
    value = SCALE_MIN;
  }
  if (value > SCALE_MAX) {
    value = SCALE_MAX;
  }
  scaleValue.value = `${value}%`;
  scaleInput.value = `${value}%`;
  image.style.transform = `scale(${value / 100})`;
};

const onSmallerClick = () => {
  updateScale(parseInt(scaleValue.value, 10) - SCALE_STEP);
};

const onBiggerClick = () => {
  updateScale(parseInt(scaleValue.value, 10) + SCALE_STEP);
};

const resetScale = () => {
  updateScale(SCALE_DEFAULT);
};

const initScale = () => {
  scaleSmaller.addEventListener('click', onSmallerClick);
  scaleBigger.addEventListener('click', onBiggerClick);
};

const destroyScale = () => {
  scaleSmaller.removeEventListener('click', onSmallerClick);
  scaleBigger.removeEventListener('click', onBiggerClick);
};

export { initScale, destroyScale, resetScale };
