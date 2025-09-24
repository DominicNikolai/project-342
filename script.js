const textElement = document.querySelector('.text');
const textContent = textElement.textContent;
textElement.textContent = '';

textContent.split('').forEach((char, index) => {
  const span = document.createElement('span');
  span.textContent = char === ' ' ? '\u00A0' : char;
  textElement.appendChild(span);
});

gsap.fromTo(
  '.text span',
  {
    y: 100,
    opacity: 0,
    rotationX: -90,
    scale: 0
  },
  {
    y: 0,
    opacity: 1,
    rotationX: 0,
    scale: 1,
    ease: 'elastic.out(2, 1)',
    stagger: 0.1,
    duration: 1,
    repeat: -1,
    repeatDelay: 2,
    yoyo: true
  }
);

gsap.to('.text span', {
  color: '#f5f5f5',
  scale: 1.2,
  duration: 1,
  stagger: 0.1,
  repeat: -1,
  repeatDelay: 2,
  yoyo: true,
  ease: 'power1.inOut'
});
