/* The site has no server, so the form hands the message to WhatsApp or the visitor's email app. */
(function () {
  const PHONE = '919328288620', EMAIL = 'psoni348@gmail.com';
  const form = document.getElementById('quote-form');
  const err = document.getElementById('form-err');
  const q = new URLSearchParams(location.search);
  const item = document.getElementById('f-item');
  if ([...item.options].some(o => o.value === q.get('item'))) item.value = q.get('item');
  if (/^\d{1,2}$/.test(q.get('shade') || '')) form.elements.note.value = 'T-shirt shade number: ' + q.get('shade');

  function message() {
    const v = n => form.elements.namedItem(n).value.trim();
    if (!v('name')) {
      err.textContent = 'Please add your name so we know who is asking.';
      form.elements.name.focus();
      return null;
    }
    err.textContent = '';
    return ['Hello Swastik Printery, I would like a quote.', '', 'Name: ' + v('name'),
      v('company') && 'Company: ' + v('company'), 'Item: ' + v('item'),
      v('qty') && 'Quantity: ' + v('qty'), v('note') && 'Details: ' + v('note')]
      .filter((x, i) => x || i === 1).join('\n');
  }
  form.addEventListener('submit', e => {
    e.preventDefault();
    const m = message();
    if (m) window.open('https://wa.me/' + PHONE + '?text=' + encodeURIComponent(m), '_blank', 'noopener');
  });
  document.getElementById('by-email').addEventListener('click', () => {
    const m = message();
    if (m) location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Quote request: ' + item.value) + '&body=' + encodeURIComponent(m);
  });

  const card = document.getElementById('flip');
  const flip = on => card.setAttribute('aria-pressed', on);
  card.addEventListener('click', () => flip(card.getAttribute('aria-pressed') !== 'true'));
  if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 16 + 'deg');
    });
    card.addEventListener('pointerleave', () => card.style.setProperty('--ry', '0deg'));
  }
})();
