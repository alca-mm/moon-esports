import { createRenderer, type SkyMessage } from './renderer';

// The stars go to the page as finished pictures: four more canvases that belong to a worker make scrolling slower.
const stars = Array.from({ length: 4 }, () => new OffscreenCanvas(1, 1));
const receive = createRenderer((answer) => {
  if (answer !== 'stars') return postMessage(answer);
  const pictures = stars.map((canvas) => canvas.transferToImageBitmap());
  postMessage(pictures, { transfer: pictures });
});
addEventListener('message', ({ data }: MessageEvent<SkyMessage>) => receive(data.type === 'start' ? { ...data, stars } : data));
