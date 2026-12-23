/* Full-screen photo viewer. */
(function () {
  const box = document.getElementById('box');
  const img = document.getElementById('box-img');
  const cap = document.getElementById('box-cap');
  const wall = document.getElementById('wall');
  let list = [], at = 0;
  function show(i) {
    at = (i + list.length) % list.length;
    const src = list[at].querySelector('img');
    img.src = src.currentSrc || src.src;
    img.alt = src.alt;
    cap.textContent = list[at].querySelector('span').textContent;
  }
  wall.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    list = [...wall.querySelectorAll('li:not([hidden]) button')];
    show(list.indexOf(b));
    box.showModal();
  });
  document.getElementById('box-prev').addEventListener('click', () => show(at - 1));
  document.getElementById('box-next').addEventListener('click', () => show(at + 1));
  document.getElementById('box-close').addEventListener('click', () => box.close());
  box.addEventListener('click', e => { if (e.target === box || e.target === img) box.close(); });
  box.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
  });
})();
