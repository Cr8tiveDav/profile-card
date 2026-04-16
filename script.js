'use strict';

const timeMs = document.querySelector('.timeMs');
const anchor = document.querySelectorAll('a');

// Get the current epoch time in milliseconds
const displayTimeMs = function () {
  const now = Date.now();
  timeMs.textContent = now;
  timeMs.style.color = '#6c757d';
  timeMs.style.fontSize = '.9rem';
};

// Update every 1000 milliseconds (1000 === 1s)
setInterval(displayTimeMs, 1000);
