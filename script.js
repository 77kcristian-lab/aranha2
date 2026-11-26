const canvas = document.getElementById("spiderCanvas");
const ctx = canvas.getContext("2d");

let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

const pointer = {
  x: width / 2,
  y: height / 2,
  active: false,
};

const spider = {
  x: width / 2,
  y: height / 2,
  angle: 0,
  stepPhase: 0,
};

window.addEventListener("resize", () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

function updatePointerPosition(x, y) {
  pointer.x = x;
  pointer.y = y;
  pointer.active = true;
}

// Eventos de Mouse (Desktop)
window.addEventListener("mousemove", (e) => {
  updatePointerPosition(e.clientX, e.clientY);
});

// Eventos de Toque (Celular / Tablet)
window.addEventListener(
  "touchstart",
  (e) => {
    if (e.touches.length > 0) {
      updatePointerPosition(e.touches[0].clientX, e.touches[0].clientY);
    }
  },
  { passive: false }
);

window.addEventListener(
  "touchmove",
  (e) => {
    e.preventDefault(); // Impede que a tela arraste junto com o dedo
    if (e.touches.length > 0) {
      updatePointerPosition(e.touches[0].clientX, e.touches[0].clientY);
    }
  },
  { passive: false }
);

function drawSpider() {
  ctx.save();
  ctx.translate(spider.x, spider.y);
  ctx.rotate(spider.angle);

  // Brilho neon no canvas
  ctx.shadowColor = "#38bdf8";
  ctx.shadowBlur = 18;
  ctx.strokeStyle = "#7dd3fc";
  ctx.lineWidth = 2.5;
  ctx.lineCap = "round";

  // 8 pernas articuladas
  const legAngles = [-1.15, -0.55, 0.55, 1.15];
  legAngles.forEach((baseAngle, idx) => {
    [-1, 1].forEach((side) => {
      const swing = Math.sin(spider.stepPhase + idx * 1.2 + side * 0.6) * 0.22;
      const angle1 = baseAngle * side + swing;
      const jointX = Math.cos(angle1) * 22;
      const jointY = Math.sin(angle1) * 22;

      const tipX = jointX + Math.cos(angle1 + side * 0.65) * 24;
      const tipY = jointY + Math.sin(angle1 + side * 0.65) * 24;

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(jointX, jointY);
      ctx.lineTo(tipX, tipY);
      ctx.stroke();
    });
  });

  // Abdômen brilhante
  ctx.fillStyle = "#0ea5e9";
  ctx.beginPath();
  ctx.ellipse(-18, 0, 14, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  // Cefalotórax (corpo)
  ctx.fillStyle = "#e0f2fe";
  ctx.beginPath();
  ctx.ellipse(2, 0, 9, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Olhos brilhantes
  ctx.shadowColor = "#f472b6";
  ctx.shadowBlur = 12;
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(9, -3, 2, 0, Math.PI * 2);
  ctx.arc(9, 3, 2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function update() {
  ctx.clearRect(0, 0, width, height);

  // Se não houve interação ainda, faz uma órbita suave
  const targetX = pointer.active
    ? pointer.x
    : width / 2 + Math.cos(Date.now() * 0.0015) * 120;
  const targetY = pointer.active
    ? pointer.y
    : height / 2 + Math.sin(Date.now() * 0.0015) * 90;

  const dx = targetX - spider.x;
  const dy = targetY - spider.y;
  const dist = Math.hypot(dx, dy);

  if (dist > 2) {
    spider.x += dx * 0.08;
    spider.y += dy * 0.08;
    spider.angle = Math.atan2(dy, dx);
    spider.stepPhase += 0.25;
  }

  drawSpider();
  requestAnimationFrame(update);
}

update();
