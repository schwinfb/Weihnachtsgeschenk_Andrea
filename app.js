const openButton = document.getElementById('openGift');
const replayButton = document.getElementById('replay');
const reveal = document.getElementById('reveal');

function openGift() {
  document.body.classList.add('opened');
  reveal.setAttribute('aria-hidden', 'false');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function replay() {
  document.body.classList.remove('opened');
  reveal.setAttribute('aria-hidden', 'true');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
openButton.addEventListener('click', openGift);
replayButton.addEventListener('click', replay);

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
