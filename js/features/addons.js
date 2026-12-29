function addItem(i, adds, note) {
  const m = MENU[i],
    key = i + JSON.stringify([adds, note]);
  let k = cart.findIndex((l) => l.key === key);
  if (k < 0)
    k =
      cart.push({
        key,
        name: m[1],
        price: m[3] + adds.reduce((a, x) => a + x[1], 0),
        adds,
        note,
        qty: 0,
      }) - 1;
  cart[k].qty++;
  bumped = k;
  bill();
}
function custom(i) {
  const m = MENU[i];
  open(
    head(m[0] + ' ' + m[1]) +
      ADD[m[5]]
        .map(
          (a, j) =>
            `<label class="opt"><input type="checkbox" value="${j}">${a[0]} (+₹${a[1]})</label>`,
        )
        .join('') +
      `<p><input id="note" maxlength="80" placeholder="Special note, e.g. less sugar" aria-label="Special note"></p><button class="main wide" id="ok">Add to Order: ₹${m[3]}</button>`,
  );
  const picked = () =>
    [...dlg.querySelectorAll(':checked')].map((c) => ADD[m[5]][c.value]);
  dlg.onchange = () => {
    const b = $('#ok');
    if (b) b.textContent = 'Add to Order: ₹' + picked().reduce((a, x) => a + x[1], m[3]);
  };
  $('#ok').onclick = () => {
    addItem(i, picked(), $('#note').value.trim());
    close();
  };
}
