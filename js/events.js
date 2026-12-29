document.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (d.cat) {
    cat = +d.cat;
    menu();
  } else if (d.add) {
    MENU[d.add][5] ? custom(+d.add) : addItem(+d.add, [], '');
  } else if (d.q) {
    const [i, s] = d.q.split(',').map(Number);
    cart[i].qty += s;
    if (!cart[i].qty) cart.splice(i, 1);
    else bumped = i;
    bill();
  } else if (d.del) {
    cart.splice(d.del, 1);
    bill();
  } else if (d.tip) {
    tip = +d.tip;
    bill();
  } else if ('pay' in d) pay();
  else if (d.m) {
    method = d.m;
    pay();
  } else if ('x' in d) close();
  else if ('dl' in d) download();
  else if (b.id === 'bar') $('#bill').scrollIntoView({ behavior: 'smooth' });
});
