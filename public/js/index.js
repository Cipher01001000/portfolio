const text = document.querySelector('.animation');

const letters = text.textContent.split('');

text.innerHTML = letters
  .map(letter => `<span class="letter">${letter}</span>`)
  .join('');

anime({
  targets: '.letter',

  translateY: [
    { value: -50, duration: 500 },
    { value: 0, duration: 800 }
  ],

  rotate: {
    value: '1turn',
    duration: 1200
  },

  delay: anime.stagger(80),
  easing: 'easeInOutExpo',
  loop: true
});