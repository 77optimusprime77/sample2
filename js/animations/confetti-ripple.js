// Confetti when the order is confirmed
const baseConfirm = confirmOrder;
confirmOrder = function () {
  baseConfirm();
  if (calm.matches) return;
  const colors = ['#A85C43', '#C9A46A', '#F4A28C', '#7FA98B'];
  for (let i = 0; i < 60; i++) {
    const p = document.createElement('i');
    p.style.cssText = `position:fixed;top:-12px;left:${Math.random() * 100}vw;width:8px;height:12px;background:${colors[i % 4]};pointer-events:none`;
    dlg.append(p);
    p.animate(
      [
        { transform: 'none', opacity: 1 },
        {
          transform: `translate(${Math.random() * 120 - 60}px,105vh) rotate(${Math.random() * 720}deg)`,
          opacity: 0.4,
        },
      ],
      {
        duration: 1600 + Math.random() * 1400,
        delay: Math.random() * 400,
        fill: 'forwards',
      },
    ).onfinish = () => p.remove();
  }
};

// Ripple on button press, and remember where the press happened
document.addEventListener(
  'click',
  (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const r = b.getBoundingClientRect();
    point = e.clientX
      ? { x: e.clientX, y: e.clientY }
      : { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    anim(b, [{ boxShadow: '0 0 0 0 #a85c4388' }, { boxShadow: '0 0 0 12px #a85c4300' }], {
      duration: 500,
    });
  },
  true,
);
