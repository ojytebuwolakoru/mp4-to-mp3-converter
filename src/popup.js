'use strict';
document.querySelector('#scope-toggle').addEventListener('click', event => {
  const choices = document.querySelector('#scope');
  choices.hidden = !choices.hidden;
  event.currentTarget.setAttribute('aria-expanded', String(!choices.hidden));
  event.currentTarget.querySelector('span').textContent = choices.hidden ? '+' : '−';
});
document.querySelector('[data-demo-primary]').addEventListener('click', () => {
  const selectedScope = document.querySelector('input[name="scope"]:checked').value;
  const bitrate = document.querySelector('#flow-quality').value;
  document.querySelector('[data-demo-status]').textContent = `MP4 → MP3 · ${bitrate} · ${selectedScope}. Settings preview only; no audio processing.`;
});
