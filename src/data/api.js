import { MENU } from './data.js';

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

export async function fetchMenu() {
  await delay(800);
  if (Math.random() < 0.2) throw new Error('Could not load the menu. Please try again.');
  return MENU;
}

const REVIEWS = {
  1: [{ id: 1, author: 'Linh', stars: 5, text: 'Perfect morning shot.' }],
  2: [{ id: 2, author: 'Minh', stars: 4, text: 'Great foam, a bit sweet.' }],
  4: [{ id: 3, author: 'Hoa',  stars: 5, text: 'Best matcha in town!' },
      { id: 4, author: 'Tuan', stars: 3, text: 'Too much milk for me.' }]
};

export async function fetchReviews(itemId) {
  await delay(300 + Math.random() * 1500);
  return REVIEWS[itemId] ?? [];
}