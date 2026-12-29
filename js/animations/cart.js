// The grand total pulses when it changes
const baseBill = bill;
bill = function () {
  baseBill();
  const t = totals(cart).total;
  if (t !== shownTotal) {
    anim(
      [...document.querySelectorAll('#bill h3')].pop(),
      [
        { transform: 'scale(1)' },
        { transform: 'scale(1.12)', color: '#A85C43' },
        { transform: 'scale(1)' },
      ],
      { duration: 450 },
    );
    anim(
      $('#bar'),
      [
        { transform: 'translateY(0)' },
        { transform: 'translateY(-8px)' },
        { transform: 'translateY(0)' },
      ],
      { duration: 350 },
    );
  }
  shownTotal = t;
};

// The food flies to the order panel
function fly(emoji, from) {
  if (calm.matches) return;
  const box = (innerWidth <= 760 ? $('#bar') : $('#bill h2')).getBoundingClientRect();
  const el = document.createElement('span');
  el.textContent = emoji;
  el.style.cssText = `position:fixed;left:${from.x - 18}px;top:${from.y - 18}px;font-size:36px;z-index:50;pointer-events:none`;
  document.body.append(el);
  const dx = box.left + 40 - from.x,
    dy = box.top + box.height / 2 - from.y;
  el.animate(
    [
      { transform: 'none' },
      { transform: `translate(${dx / 2}px,${dy / 2 - 90}px) scale(1.3) rotate(180deg)` },
      { transform: `translate(${dx}px,${dy}px) scale(.3) rotate(360deg)`, opacity: 0.3 },
    ],
    { duration: 700, easing: 'ease-in-out' },
  ).onfinish = () => el.remove();
}
const baseAdd = addItem;
addItem = function (i, adds, note) {
  const from = { ...point },
    wait = dlg.open ? 220 : 0;
  baseAdd(i, adds, note);
  setTimeout(() => fly(MENU[i][0], from), wait);
};
