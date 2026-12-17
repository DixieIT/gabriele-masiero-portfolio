// Modal preview for the thesis video. No dependencies.
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('preview-modal');
  if (!modal) return;

  const video = modal.querySelector('video');
  const source = modal.querySelector('source');
  let opener = null;

  const open = (button) => {
    opener = button;
    const src = button.dataset.preview;
    const poster = button.dataset.poster;
    source.src = src;
    if (poster) video.poster = poster;
    else video.removeAttribute('poster');
    video.load();
    modal.hidden = false;
    document.body.classList.add('modal-open');
    video.play().catch(() => {});
  };

  const close = () => {
    modal.hidden = true;
    video.pause();
    source.removeAttribute('src');
    video.load();
    document.body.classList.remove('modal-open');
    if (opener) opener.focus();
  };

  document.querySelectorAll('[data-preview]').forEach((button) => {
    button.addEventListener('click', () => open(button));
  });

  modal.querySelectorAll('[data-close]').forEach((element) => {
    element.addEventListener('click', close);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) close();
  });
});
