const dlg = $('#dlg');
function open(html) {
  dlg.classList.remove('closing');
  dlg.innerHTML = html;
  if (!dlg.open) dlg.showModal();
}
function close() {
  if (busy) return;
  dlg.classList.add('closing');
  setTimeout(() => {
    dlg.close();
    dlg.classList.remove('closing');
  }, 200);
}
dlg.addEventListener('cancel', (e) => {
  e.preventDefault();
  close();
});
const head = (t) =>
  `<div class="row"><h2>${t}</h2><button data-x aria-label="Close">✕</button></div>`;
