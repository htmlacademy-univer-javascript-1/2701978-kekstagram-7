export const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

export const getRandomElement = (arr) => arr[Math.floor(Math.random() * arr.length)];

export const isEscapeKey = (evt) => evt.key === 'Escape';
