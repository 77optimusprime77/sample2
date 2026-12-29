async function download() {
  const o = cart.length
    ? {
        id: 'Not ordered yet',
        when: new Date(),
        items: cart,
        tip,
        name: customer.trim(),
        t: totals(cart),
      }
    : last;
  const r = (a, b) => a.padEnd(26) + b.padStart(12);
  const text = [
    'PEACH & BEAN CAFE',
    o.when.toLocaleString('en-IN'),
    'Order ID: ' + o.id,
    o.name ? 'Customer: ' + o.name : '',
    o.method ? 'Payment: ' + o.method + ' (demo)' : 'Unpaid estimate',
    '-'.repeat(38),
    ...o.items.flatMap((l) => [
      l.name,
      r(`  ${l.qty} x Rs ${l.price}`, 'Rs ' + (l.qty * l.price).toFixed(2)),
      ...l.adds.map((a) => `    + ${a[0]} (Rs ${a[1]})`),
      ...(l.note ? ['    Note: ' + l.note] : []),
    ]),
    '-'.repeat(38),
    r('Subtotal', 'Rs ' + o.t.sub.toFixed(2)),
    r('GST 5%', 'Rs ' + o.t.gst.toFixed(2)),
    r(`Tip ${o.tip}%`, 'Rs ' + o.t.tip.toFixed(2)),
    r('GRAND TOTAL', 'Rs ' + o.t.total.toFixed(2)),
    '',
    'Thank you for visiting!',
  ]
    .filter((x, i) => x || i > 5)
    .join('\n');
  const filename = `peach-and-bean-${cart.length ? 'estimate' : o.id}.txt`;
  try {
    if (window.claude && claude.use) {
      const d = await claude.use('downloads');
      if (d) await d.save({ filename, data: text });
      else alertLine('Downloads aren’t available in this view.');
    } else {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
      a.download = filename;
      a.click();
    }
  } catch (e) {
    alertLine('The bill wasn’t saved. Tap Download Bill to try again.');
  }
}
function alertLine(m) {
  const p = document.createElement('p');
  p.textContent = m;
  p.setAttribute('role', 'alert');
  (dlg.open ? dlg : $('#bill')).append(p);
}
