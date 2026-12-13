import { createPhotos } from './photos.js';

const photos = createPhotos(25);

// eslint-disable-next-line no-console
console.log(photos);
import { renderMiniatures } from './miniatures.js';
import { getData } from './data.js'; // или './photos.js' — смотри где у тебя данные

renderMiniatures(getData());
