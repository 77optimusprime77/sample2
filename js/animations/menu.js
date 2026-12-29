// Menu cards rise in one after another
const baseMenu = menu;
menu = function () {
  baseMenu();
  document.querySelectorAll('.item').forEach((c, i) => {
    anim(
      c,
      [
        { opacity: 0, transform: 'translateY(24px) scale(.95)' },
        { opacity: 1, transform: 'none' },
      ],
      {
        duration: 450,
        delay: i * 55,
        easing: 'cubic-bezier(.2,.8,.3,1.2)',
        fill: 'backwards',
      },
    );
  });
};
