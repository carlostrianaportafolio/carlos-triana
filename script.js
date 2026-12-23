// Año automático en el pie de página
document.getElementById('year').textContent = new Date().getFullYear();

// Esfera de líneas animada
const canvas = document.getElementById('esfera');
const ctx = canvas.getContext('2d');
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SIZE = 600;               // resolución interna
canvas.width = canvas.height = SIZE;

const unit = v => { const n = Math.hypot(...v); return v.map(x => x / n); };
const cross = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];

// Eje inclinado: define la abertura diagonal de la esfera
const eje = unit([-0.55, 0.65, 0.52]);
const e1 = unit(cross(eje, [0, 0, 1]));
const e2 = cross(eje, e1);

function dibujar(t) {
  ctx.clearRect(0, 0, SIZE, SIZE);
  ctx.strokeStyle = 'rgba(236,233,226,.42)';
  const R = SIZE / 2 - 4, lineas = 36, alfa = 1.13;

  for (let i = 0; i < lineas; i++) {
    const g = (i / lineas) * Math.PI * 2 + t * 0.00012;
    // Cada línea es un círculo máximo cuya normal gira alrededor del eje
    const n = eje.map((a, k) =>
      a * Math.cos(alfa) + (e1[k] * Math.cos(g) + e2[k] * Math.sin(g)) * Math.sin(alfa));
    const u = unit(cross(n, eje));
    const v = cross(n, u);

    ctx.beginPath();
    for (let j = 0; j <= 90; j++) {
      const a = (j / 90) * Math.PI * 2;
      const x = u[0] * Math.cos(a) + v[0] * Math.sin(a);
      const y = u[1] * Math.cos(a) + v[1] * Math.sin(a);
      ctx.lineTo(SIZE / 2 + x * R, SIZE / 2 - y * R);
    }
    ctx.stroke();
  }
  if (!quieto) requestAnimationFrame(dibujar);
}
ctx.lineWidth = 1.5;
requestAnimationFrame(dibujar);
