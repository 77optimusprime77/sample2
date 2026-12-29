function totals(items) {
  const sub = items.reduce((a, l) => a + l.price * l.qty, 0),
    gst = Math.round(sub * 5) / 100,
    t = Math.round(sub * tip) / 100;
  return { sub, gst, tip: t, total: sub + gst + t };
}
const sums = (t, p) =>
  `<div class="row sum"><span>Subtotal</span><span>${money(t.sub)}</span></div><div class="row sum"><span>GST 5%</span><span>${money(t.gst)}</span></div><div class="row sum"><span>Tip ${p}%</span><span>${money(t.tip)}</span></div><div class="row sum"><h3>Grand total</h3><h3>${money(t.total)}</h3></div>`;
function bill() {
  const t = totals(cart),
    n = cart.reduce((a, l) => a + l.qty, 0);
  $('#bill').innerHTML =
    '<h2>Your order</h2>' +
    (cart.length
      ? cart
          .map(
            (l, i) =>
              `<div class="line ${i === bumped ? 'pop' : ''}"><div class="row"><b>${l.name}</b><span>${money(l.price * l.qty)}</span></div><small>${l.adds.map((a) => a[0] + ' +₹' + a[1]).join(', ')}${l.note ? '<br>Note: ' + esc(l.note) : ''}</small><div class="row qty"><span><button data-q="${i},-1" aria-label="Fewer">−</button> <b>${l.qty}</b> <button data-q="${i},1" aria-label="More">+</button></span><button data-del="${i}">Remove</button></div></div>`,
          )
          .join('') +
        `<p>Add a tip<br>${[0, 5, 10].map((p) => `<button data-tip="${p}" class="${p === tip ? 'on' : ''}">${p}%</button>`).join(' ')}</p>${sums(t, tip)}`
      : '<p style="text-align:center">☕<br>Your tray is empty.<br><small>Add something from the menu.</small></p>') +
    `<button class="main wide" data-pay ${cart.length ? '' : 'disabled'}>Proceed to Payment</button>` +
    (cart.length || last ? '<button class="wide" data-dl>Download Bill</button>' : '');
  $('#bar').textContent = `View bill: ${n} item${n === 1 ? '' : 's'}, ${money(t.total)}`;
  bumped = -1;
}
