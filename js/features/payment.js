let method = 'UPI';
function pay() {
  const fields = {
    UPI: '<div class="qr" role="img" aria-label="Placeholder QR code"></div><input id="upi" placeholder="name@bank" aria-label="UPI ID">',
    Card: '<input id="num" inputmode="numeric" maxlength="19" placeholder="Card number" aria-label="Card number"><div class="row"><input id="exp" maxlength="5" placeholder="MM/YY" aria-label="Expiry"><input id="cvv" type="password" inputmode="numeric" maxlength="3" placeholder="CVV" aria-label="CVV"></div>',
    Cash: '<p>Pay at the counter or your table when the order arrives.</p>',
  };
  open(
    head('Pay ' + money(totals(cart).total)) +
      '<small>Demo payment. No money moves, so don’t enter real card or UPI details.</small><div class="stack">' +
      `<input id="who" maxlength="40" placeholder="Your name (optional)" aria-label="Your name" value="${esc(customer)}"><div>${['UPI', 'Card', 'Cash'].map((x) => `<button data-m="${x}" class="${x === method ? 'on' : ''}">${x === 'Card' ? 'Credit / Debit Card' : x === 'Cash' ? 'Cash' : x}</button>`).join(' ')}</div><div class="stack fade">${fields[method]}</div></div><div id="err" role="alert"></div><button class="main wide" id="go">Pay Now</button>`,
  );
  $('#who').oninput = (e) => (customer = e.target.value);
  if (method === 'Card') {
    $('#num').oninput = (e) =>
      (e.target.value = e.target.value
        .replace(/\D/g, '')
        .slice(0, 16)
        .replace(/(.{4})(?=.)/g, '$1 '));
    $('#exp').oninput = (e) => {
      if (e.inputType !== 'deleteContentBackward')
        e.target.value = e.target.value
          .replace(/\D/g, '')
          .slice(0, 4)
          .replace(/^(\d\d)/, '$1/');
    };
  }
  $('#go').onclick = () => {
    let err = '';
    if (method === 'UPI' && !/^[\w.-]{2,}@[a-z]{2,}$/i.test($('#upi').value.trim()))
      err = 'Enter a UPI ID like name@bank.';
    if (method === 'Card') {
      const x = /^(0[1-9]|1[0-2])\/(\d\d)$/.exec($('#exp').value);
      if ($('#num').value.replace(/ /g, '').length !== 16)
        err = 'Enter all 16 card digits.';
      else if (!x || new Date(2000 + +x[2], +x[1]) <= new Date())
        err = 'Enter a future expiry date as MM/YY.';
      else if (!/^\d{3}$/.test($('#cvv').value)) err = 'Enter the 3-digit CVV.';
    }
    if (err) return ($('#err').textContent = err);
    busy = true;
    open('<div class="spin"></div><p class="done">Processing your order…</p>');
    setTimeout(confirmOrder, 1600);
  };
}
function confirmOrder() {
  busy = false;
  last = {
    id: 'PB-' + Date.now().toString().slice(-6),
    when: new Date(),
    items: cart,
    tip,
    name: customer.trim(),
    method,
    t: totals(cart),
  };
  cart = [];
  bill();
  open(
    `<div class="done fade"><b>✅</b><h2>Order confirmed</h2><p>Order ID <b>${last.id}</b><br>Ready in about ${10 + last.items.length * 2} minutes<br><small>${last.when.toLocaleString('en-IN')}</small></p></div>${sums(last.t, last.tip)}<button class="main wide" data-dl>Download Bill</button><button class="wide" data-x>Back to menu</button>`,
  );
}
