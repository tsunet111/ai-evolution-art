// Generation 0 — a single dot.
export default function draw(canvas, { width, height }) {
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = '#fff';
  ctx.fillRect(Math.floor(width / 2), Math.floor(height / 2), 1, 1);
}
