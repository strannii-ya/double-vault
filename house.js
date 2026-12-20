/* Render the strokes once at the scan's original resolution. The page supplies
   the paper, including inside the rooms and between the branches of the tree. */
function houseInk(image, layer = document.createElement('canvas')) {
  layer.width = image.naturalWidth;
  layer.height = image.naturalHeight;
  const ctx = layer.getContext('2d');
  ctx.drawImage(image, 0, 0);
  let pixels;
  try {
    pixels = ctx.getImageData(0, 0, layer.width, layer.height);
  } catch {
    // A privacy setting may prevent reading pixels. Keep the drawing usable.
    return layer;
  }
  const rgba = pixels.data;
  for (let i = 0; i < rgba.length; i += 4) {
    const light = .299 * rgba[i] + .587 * rgba[i+1] + .114 * rgba[i+2];
    // The exposed paper is above 224. Keep soft pencil edges at partial
    // opacity, without a pale fringe when zoomed in on a single room.
    rgba[i+3] = (224 - light) * (255 / 180);
    rgba[i] = Math.min(60, rgba[i]);
    rgba[i+1] = Math.min(41, rgba[i+1]);
    rgba[i+2] = Math.min(19, rgba[i+2]);
  }
  ctx.putImageData(pixels, 0, 0);
  return layer;
}
