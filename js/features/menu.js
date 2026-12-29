function menu() {
  const q = $('#q').value.trim().toLowerCase();
  const list = MENU.map((m, i) => [m, i]).filter(
    ([m]) => (!cat || m[4] === cat) && (m[1] + ' ' + m[2]).toLowerCase().includes(q),
  );
  $('#tabs').innerHTML = CATS.map(
    (c, i) =>
      `<button data-cat="${i}" class="${i === cat ? 'on' : ''}">${esc(c)}</button>`,
  ).join('');
  const g = $('#grid');
  g.innerHTML =
    list
      .map(
        ([m, i]) =>
          `<article class="item"><div class="pic">${m[0]}</div><h3>${m[1]}</h3><p>${m[2]}</p><div class="row"><b>₹${m[3]}</b><button class="main" data-add="${i}">${m[5] ? '+ Customize' : 'Add'}</button></div></article>`,
      )
      .join('') || '<p>No items match. Try another search or tab.</p>';
  g.classList.remove('fade');
  void g.offsetWidth;
  g.classList.add('fade');
}
