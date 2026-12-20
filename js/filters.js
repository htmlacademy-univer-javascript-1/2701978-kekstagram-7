import { renderMiniatures } from './miniatures.js';
import { debounce } from './util.js';

const RANDOM_PICTURES_COUNT = 10;
const DEBOUNCE_DELAY = 500;

const FilterType = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};

const filtersElement = document.querySelector('.img-filters');
let currentFilter = FilterType.DEFAULT;
let pictures = [];

const sortRandom = () => [...pictures].sort(() => Math.random() - 0.5).slice(0, RANDOM_PICTURES_COUNT);

const sortDiscussed = () => [...pictures].sort((a, b) => b.comments.length - a.comments.length);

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
      filteredPictures = sortDiscussed();
      break;
  }

  renderMiniatures(filteredPictures);
};

const debouncedApplyFilter = debounce(applyFilter, DEBOUNCE_DELAY);

const onFilterChange = (evt) => {
  if (!evt.target.matches('button')) {
    return;
  }
  const filterId = evt.target.id;
  if (filterId === currentFilter) {
    return;
  }
  currentFilter = filterId;

  const activeButton = filtersElement.querySelector('.img-filters__button--active');
  if (activeButton) {
    activeButton.classList.remove('img-filters__button--active');
  }
  evt.target.classList.add('img-filters__button--active');
  debouncedApplyFilter();
};

const initFilters = (data) => {
  pictures = data;
  filtersElement.classList.remove('img-filters--inactive');
  filtersElement.addEventListener('click', onFilterChange);
};

export { initFilters };
