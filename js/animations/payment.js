// Proceed to Payment: the window flips up, its rows slide in and a card swoops past
const basePay = pay;
pay = function () {
  const opening = !dlg.open;
  basePay();
  if (!opening || calm.matches) return;
  dlg.animate(
    [
      {
        opacity: 0,
        transform: 'perspective(800px) translateY(60vh) rotateX(50deg) scale(.7)',
      },
      { opacity: 1, transform: 'none' },
    ],
    { duration: 600, easing: 'cubic-bezier(.2,.9,.3,1.15)' },
  );
  dlg.querySelectorAll('.stack>*, #go').forEach((el, i) =>
    el.animate(
      [
        { opacity: 0, transform: 'translateX(30px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 400, delay: 250 + i * 90, fill: 'backwards' },
    ),
  );
  const card = document.createElement('span');
  card.textContent = '💳';
  card.style.cssText =
    'position:fixed;left:0;top:40%;font-size:72px;pointer-events:none;z-index:50';
  dlg.append(card);
  card.animate(
    [
      { transform: 'translateX(-100px) rotate(-30deg)', opacity: 0 },
      { transform: 'translateX(45vw) rotate(0) scale(1.4)', opacity: 1 },
      { transform: 'translateX(110vw) rotate(30deg)', opacity: 0 },
    ],
    { duration: 900, easing: 'ease-in-out', fill: 'forwards' },
  ).onfinish = () => card.remove();
};

// Switching payment method: the chosen tab bounces and its fields flip in
const openPay = pay;
pay = function () {
  const switching = dlg.open;
  openPay();
  if (!switching || calm.matches) return;
  const panel = dlg.querySelector('.stack.fade');
  panel.classList.remove('fade');
  anim(
    dlg.querySelector('[data-m].on'),
    [{ transform: 'scale(.8)' }, { transform: 'scale(1.15)' }, { transform: 'scale(1)' }],
    { duration: 450 },
  );
  [...panel.children].forEach((el, i) =>
    anim(
      el,
      [
        { opacity: 0, transform: 'perspective(600px) rotateY(-80deg) translateX(40px)' },
        { opacity: 1, transform: 'none' },
      ],
      {
        duration: 500,
        delay: i * 120,
        easing: 'cubic-bezier(.2,.8,.3,1.2)',
        fill: 'backwards',
      },
    ),
  );
  const icon = document.createElement('div');
  icon.textContent = { UPI: '📱', Card: '💳', Cash: '💵' }[method];
  icon.style.cssText = 'text-align:center;font-size:44px';
  panel.prepend(icon);
  anim(
    icon,
    [{ transform: 'translateY(-20px) scale(0) rotate(-40deg)' }, { transform: 'none' }],
    { duration: 500, easing: 'cubic-bezier(.3,1.8,.5,1)' },
  );
};
