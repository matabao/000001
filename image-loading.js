function showImageState(image, state) {
  const frame = image.parentElement;
  frame.dataset.imageState = state;
  frame.querySelector('.image-status').textContent =
    state === 'error' ? '图片加载失败' : '图片加载中';
}

function updateImageState(image) {
  if (!image.complete) {
    showImageState(image, 'loading');
  } else {
    showImageState(image, image.naturalWidth > 0 ? 'loaded' : 'error');
  }
}

document.querySelectorAll('.site-image > img, .image-viewer-frame > img').forEach(image => {
  const update = () => updateImageState(image);
  image.addEventListener('load', update);
  image.addEventListener('error', update);
  if (image.hasAttribute('src')) update();
});
