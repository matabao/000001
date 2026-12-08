const viewer = document.querySelector('.image-viewer');
const viewport = viewer.querySelector('.image-viewer-scroll');
const image = viewer.querySelector('img');
const zoomOut = viewer.querySelector('#zoom-out');
const zoomIn = viewer.querySelector('#zoom-in');
const zoomLevels = [1, 1.5, 2, 3, 4];

let trigger;
let zoomStep = 0;

function updateZoom() {
  const originalWidth = Number(image.getAttribute('width'));
  const originalHeight = Number(image.getAttribute('height'));
  const fitWidth = Math.min(
    originalWidth,
    viewport.clientWidth,
    viewport.clientHeight * originalWidth / originalHeight,
  );
  const frame = image.parentElement;
  const centerX = (viewport.scrollLeft + viewport.clientWidth / 2) / frame.offsetWidth;
  const centerY = (viewport.scrollTop + viewport.clientHeight / 2) / frame.offsetHeight;

  image.style.width = `${fitWidth * zoomLevels[zoomStep]}px`;
  viewport.scrollLeft = centerX * frame.offsetWidth - viewport.clientWidth / 2;
  viewport.scrollTop = centerY * frame.offsetHeight - viewport.clientHeight / 2;
  zoomOut.disabled = zoomStep === 0;
  zoomIn.disabled = zoomStep === zoomLevels.length - 1;
}

document.querySelector('main').addEventListener('click', event => {
  const link = event.target.closest('.source-document .source-section a');
  if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  if (typeof viewer.showModal !== 'function') return;

  event.preventDefault();
  trigger = link;
  zoomStep = 0;
  const thumbnail = link.querySelector('img');
  image.width = Number(thumbnail.getAttribute('width'));
  image.height = Number(thumbnail.getAttribute('height'));
  image.alt = thumbnail.alt;
  image.src = link.href;
  updateImageState(image);
  viewer.showModal();
  updateZoom();
  viewport.scrollLeft = 0;
  viewport.scrollTop = 0;
});

zoomIn.addEventListener('click', () => {
  zoomStep += 1;
  updateZoom();
});

zoomOut.addEventListener('click', () => {
  zoomStep -= 1;
  updateZoom();
});

window.addEventListener('resize', () => {
  if (viewer.open) updateZoom();
});

viewer.addEventListener('close', () => {
  trigger.focus({ preventScroll: true });
});
