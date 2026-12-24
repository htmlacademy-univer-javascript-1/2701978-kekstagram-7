const EFFECTS = [
  { name: 'none', filter: 'none', min: 0, max: 100, step: 1, unit: '' },
  { name: 'chrome', filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: '' },
  { name: 'sepia', filter: 'sepia', min: 0, max: 1, step: 0.1, unit: '' },
  { name: 'marvin', filter: 'invert', min: 0, max: 100, step: 1, unit: '%' },
  { name: 'phobos', filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px' },
  { name: 'heat', filter: 'brightness', min: 1, max: 3, step: 0.1, unit: '' },
];

const form = document.querySelector('.img-upload__form');
const image = form.querySelector('.img-upload__preview img');
const effectsList = form.querySelector('.effects__list');
const effectLevel = form.querySelector('.img-upload__effect-level');
const effectSlider = effectLevel.querySelector('.effect-level__slider');
const effectValue = effectLevel.querySelector('.effect-level__value');
const effectNone = form.querySelector('#effect-none');

let currentEffect = EFFECTS[0];

noUiSlider.create(effectSlider, {
  range: { min: 0, max: 100 },
  start: 100,
  step: 1,
  connect: 'lower',
});

const applyEffect = (value) => {
  if (currentEffect.name === 'none') {
    image.style.filter = 'none';
    effectLevel.classList.add('hidden');
    effectValue.value = 0;
    return;
  }
  effectLevel.classList.remove('hidden');
  image.style.filter = `${currentEffect.filter}(${value}${currentEffect.unit})`;
  effectValue.value = value;
};

const onEffectChange = (evt) => {
  const selectedEffect = evt.target.closest('.effects__item');
  if (!selectedEffect) {
    return;
  }
  const effectName = selectedEffect.querySelector('.effects__radio').value;
  currentEffect = EFFECTS.find((effect) => effect.name === effectName);

  effectSlider.noUiSlider.updateOptions({
    range: { min: currentEffect.min, max: currentEffect.max },
    step: currentEffect.step,
    start: currentEffect.max,
  });

  if (currentEffect.name === 'none') {
    applyEffect(0);
  } else {
    applyEffect(currentEffect.max);
  }
};

effectSlider.noUiSlider.on('update', (values) => {
  const value = parseFloat(values[0]);
  applyEffect(value);
});

const resetEffects = () => {
  currentEffect = EFFECTS[0];
  effectNone.checked = true;
  effectSlider.noUiSlider.set(100);
  applyEffect(0);
};

const initEffects = () => {
  effectsList.addEventListener('change', onEffectChange);
  effectNone.checked = true;
  applyEffect(0);
};

const destroyEffects = () => {
  effectsList.removeEventListener('change', onEffectChange);
};

export { initEffects, destroyEffects, resetEffects };
