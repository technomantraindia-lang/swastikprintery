/* Shade card: numbers and colours are read from the printed fabric card. */
(function () {
  const shades = [[1,'#b43733'],[2,'#323a61'],[3,'#036b56'],[4,'#f0cb55'],[5,'#155593'],[6,'#eee8e8'],[7,'#7d7c83'],[8,'#39383a'],[9,'#7ebad5'],[10,'#e45e4b'],[11,'#723336'],[12,'#523341'],[13,'#31323c'],[14,'#8a8180'],[15,'#47464d'],[16,'#2d2c2c'],[17,'#bb9f90'],[19,'#03657f'],[20,'#f7f36d'],[21,'#923537'],[22,'#3a4546'],[24,'#3c4052'],[25,'#8e8e95'],[26,'#907155'],[27,'#04689f'],[28,'#c13b60'],[29,'#d14352'],[30,'#7fca8e'],[38,'#2d4552'],[40,'#d9d6d6'],[45,'#ed9b52'],[46,'#5ab0d5'],[48,'#a4cacd'],[49,'#374559'],[51,'#eee7de'],[52,'#eee7d8'],[53,'#ebaec8'],[54,'#c3c3b9'],[55,'#a86940'],[56,'#7d4a53'],[57,'#8b5944'],[58,'#ae868e'],[59,'#7e8779']];
  const chips = document.getElementById('chips');
  const body = document.getElementById('shade-body');
  const label = document.getElementById('shade-no');
  const link = document.getElementById('shade-link');
  const print = document.getElementById('shade-print');
  const isLight = h => { const n = parseInt(h.slice(1), 16); return (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11 > 150; };

  chips.innerHTML = shades.map(([n, c]) =>
    `<li><button type="button" data-n="${n}" data-c="${c}" aria-label="Shade ${n}"><svg viewBox="0 0 60 44" aria-hidden="true"><path fill="${c}" d="M24 2h12l5 4h18v10H45v26H15V16H1V6h18z"/></svg>${n}</button></li>`).join('');

  function pick(b) {
    chips.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    const { n, c } = b.dataset;
    body.style.fill = c;
    print.style.setProperty('--c1', isLight(c) ? '#26241a' : '#ffffff');
    print.style.setProperty('--c3', isLight(c) ? '#26241a' : '#ffffff');
    label.textContent = 'Shade ' + n;
    link.href = 'contact.html?item=' + encodeURIComponent('Corporate T-shirts') + '&shade=' + n;
  }
  chips.addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(b); });
  pick(chips.querySelector('[data-n="19"]'));
})();
