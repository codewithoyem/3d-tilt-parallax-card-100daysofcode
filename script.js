const MAX_TILT = 12;          // degrees
const GLARE_MOVE = 40;        // px to offset glare center
const REST_EASE = 0.08;       // springy return ease

document.querySelectorAll('[data-tilt]').forEach(initTiltCard);

function initTiltCard(card){
  let rect, cx, cy, rx = 0, ry = 0, vx = 0, vy = 0, anim = null, hovered = false;

  const glare = card.querySelector('.glare');

  const updateRect = () => {
    rect = card.getBoundingClientRect();
    cx = rect.left + rect.width/2;
    cy = rect.top + rect.height/2;
  };
  updateRect();
  window.addEventListener('resize', updateRect);

  const onMove = (x, y) => {
    const dx = x - cx;
    const dy = y - cy;
    const nx = dx / (rect.width/2);
    const ny = dy / (rect.height/2);

    // Clamp normalized –1..1
    const clx = Math.max(-1, Math.min(1, nx));
    const cly = Math.max(-1, Math.min(1, ny));

    rx = (+cly) * MAX_TILT;  // rotateX tilts opposite Y
    ry = (-clx) * MAX_TILT;  // rotateY tilts opposite X

    // Move glare opposite to pointer for shiny look
    const gx = 50 + (-clx * GLARE_MOVE);
    const gy = 50 + (-cly * GLARE_MOVE);
    glare.style.background = `radial-gradient(260px 180px at ${gx}% ${gy}%, rgba(255,255,255,.35), rgba(255,255,255,0) 60%)`;

    if (!anim) animate();
  };

  const animate = () => {
    anim = requestAnimationFrame(animate);
    vx += (rx - vx) * REST_EASE;
    vy += (ry - vy) * REST_EASE;
    card.style.transform = `perspective(900px) rotateX(${vx}deg) rotateY(${vy}deg)`;
  };

  const rest = () => {
    rx = 0; ry = 0;
    if (!anim) animate();
  };

  const pointerMove = e => {
    hovered = true;
    const x = e.touches ? e.touches[0].clientX : e.clientX;
    const y = e.touches ? e.touches[0].clientY : e.clientY;
    onMove(x, y);
  };

  const pointerLeave = () => {
    hovered = false;
    rest();
  };

  // Mouse
  card.addEventListener('mousemove', pointerMove);
  card.addEventListener('mouseleave', pointerLeave);

  // Touch
  card.addEventListener('touchstart', pointerMove, {passive:true});
  card.addEventListener('touchmove', pointerMove, {passive:true});
  card.addEventListener('touchend', pointerLeave);

  // Kick off rest pose
  rest();
}
