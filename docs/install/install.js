'use strict';

const byId = id => document.getElementById(id);
const release = /^([a-z0-9][a-z0-9-]{0,38})\/([a-z0-9][a-z0-9_.-]{0,79})\/((?:0|[1-9]\d{0,5})(?:\.(?:0|[1-9]\d{0,5})){2})$/i;

function render(openApp) {
  const part = window.location.hash.slice(1);
  const match = release.exec(part);
  byId('status').textContent = '';
  byId('release').hidden = !match;
  byId('invalid').hidden = !!match;
  byId('copy').hidden = !match || !navigator.clipboard;
  byId('copy').onclick = null;
  byId('open').removeAttribute('href');
  byId('github').removeAttribute('href');
  if (!match) return;

  const repository = match[1] + '/' + match[2];
  const version = match[3];
  byId('repository').textContent = repository;
  byId('version').textContent = version;
  byId('github').href = 'https://github.com/' + repository + '/releases/tag/v' + version;
  const target = 'wollie://install/' + part;
  byId('open').href = target;
  byId('copy').onclick = async () => {
    const markdown = '[![Install in Wollie](https://simonerom.github.io/Wollie-releases/install/badge.svg)](https://simonerom.github.io/Wollie-releases/install/#' + part + ')';
    try {
      await navigator.clipboard.writeText(markdown);
      byId('status').textContent = 'README button copied.';
    } catch {
      byId('status').textContent = 'Copy the Markdown example from the developer guide.';
    }
  };

  // Keep the manual steps visible if the browser requires a separate tap.
  if (openApp && window.top === window.self && document.visibilityState === 'visible'
      && /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)) {
    window.location.href = target;
  }
}
window.addEventListener('hashchange', () => render(false));
render(true);
