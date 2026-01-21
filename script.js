const canvas = document.getElementById("hero-canvas");
const ctx = canvas.getContext("2d");

const loader = document.getElementById("loader");
const loadingText = document.getElementById("loading-text");
const fadeText = document.querySelector(".fade-text");

/* =========================
   CONFIGURATION
========================= */
const frameCount = 200; // 🔧 Change based on your frames
const imagePath = index =>
  `images/ezgif-frame-${index.toString().padStart(3, "0")}.jpg`;

/* =========================
   CANVAS RESIZE
========================= */
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  renderFrame(currentFrame);
}

window.addEventListener("resize", resizeCanvas);

/* =========================
   IMAGE PRELOAD
========================= */
const images = [];
let imagesLoaded = 0;

for (let i = 1; i <= frameCount; i++) {
  const img = new Image();
  img.src = imagePath(i);
  img.onload = () => {
    imagesLoaded++;
    const percent = Math.floor((imagesLoaded / frameCount) * 100);
    loadingText.textContent = `Loading ${percent}%`;

    if (imagesLoaded === frameCount) {
      loader.style.display = "none";
      resizeCanvas();
      requestAnimationFrame(updateAnimation);
    }
  };
  images.push(img);
}

/* =========================
   SCROLL → FRAME MAPPING
========================= */
let currentFrame = 0;
let targetFrame = 0;

function getScrollFraction() {
  const scrollTop = window.scrollY;
  const scrollHeight =
    document.body.scrollHeight - window.innerHeight;
  return Math.min(scrollTop / scrollHeight, 1);
}

/* =========================
   RENDER FRAME
========================= */
function renderFrame(index) {
  const img = images[index];
  if (!img) return;

  const scale = Math.max(
    canvas.width / img.width,
    canvas.height / img.height
  );

  const x =
    canvas.width / 2 - (img.width * scale) / 2;
  const y =
    canvas.height / 2 - (img.height * scale) / 2;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(
    img,
    x,
    y,
    img.width * scale,
    img.height * scale
  );
}

/* =========================
   ANIMATION LOOP (SMOOTHING)
========================= */
function updateAnimation() {
  const scrollFraction = getScrollFraction();
  targetFrame = Math.floor(scrollFraction * (frameCount - 1));

  // Easing / smoothing
  currentFrame += (targetFrame - currentFrame) * 0.08;
  currentFrame = Math.floor(currentFrame);

  renderFrame(currentFrame);

  /* Text fade example */
  if (currentFrame > 30 && currentFrame < 90) {
    fadeText.style.opacity = 1;
  } else {
    fadeText.style.opacity = 0;
  }

  requestAnimationFrame(updateAnimation);
}
