'use strict';
// Fixed prices, exact quantities. All examples run on the visitor’s device.
(() => {
  const english = document.documentElement.lang === 'en';
  const number = new Intl.NumberFormat(english ? 'en-US' : 'id-ID');
  const get = id => document.getElementById(id);
  let count = 4;
  const render = () => {
    const packs = Math.floor(count / 3);
    const singles = count % 3;
    const result = [];
    if (packs) result.push(packs + (english ? (packs === 1 ? ' pack' : ' packs') : ' paket'));
    if (singles) result.push(singles + (english ? (singles === 1 ? ' single' : ' singles') : ' botol satuan'));
    get('qty').textContent = String(count);
    get('cost').textContent = 'Rp' + number.format(packs * 12000 + singles * 5000);
    get('packs').textContent = result.join(' + ');
    get('less').disabled = count <= 1;
    get('more').disabled = count >= 30;
  };
  get('less').addEventListener('click', () => { count = Math.max(1, count - 1); render(); });
  get('more').addEventListener('click', () => { count = Math.min(30, count + 1); render(); });
  render();
})();
