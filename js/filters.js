import { renderMiniatures } from './miniatures.js';
import { debounce } from './util.js';

const RANDOM_PICTURES_COUNT = 10;
const DEBOUNCE_DELAY = 500;

const FilterType = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};

const filters = document.querySelector('.img-filters');
let currentFilter = FilterType.DEFAULT;
let pictures = [];
let activeButton = filters.querySelector('.img-filters__button--active');
let discussedPictures = [];

const sortRandom = () => [...pictures].sort(() => Math.random() - 0.5).slice(0, RANDOM_PICTURES_COUNT);

const applyFilter = () => {
  let filteredPictures = [];
  switch (currentFilter) {
    case FilterType.DEFAULT:
      filteredPictures = pictures;
      break;
    case FilterType.RANDOM:
      filteredPictures = sortRandom();
      break;
    case FilterType.DISCUSSED:
      filteredPictures = discussedPictures;
      break;
  }
  renderMiniatures(filteredPictures);
};

const debouncedApplyFilter = debounce(applyFilter, DEBOUNCE_DELAY);

const onFiltersClick = (evt) => {
  const button = evt.target.closest('button');
  if (!button) {
    return;
  }
  currentFilter = button.id;
  if (activeButton) {
    activeButton.classList.remove('img-filters__button--active');
  }
  button.classList.add('img-filters__button--active');
  activeButton = button;
  debouncedApplyFilter();
};

const initFilters = (data) => {
  pictures = data;
  discussedPictures = [...pictures].sort((pictureA, pictureB) => pictureB.comments.length - pictureA.comments.length);
  filters.classList.remove('img-filters--inactive');
  filters.addEventListener('click', onFiltersClick);
};

export { initFilters };
