const cur = document.getElementById("cur"),
  crr = document.getElementById("crr");
let mx = 0,
  my = 0,
  rx = 0,
  ry = 0;
document.addEventListener("mousemove", (e) => {
  mx = e.clientX;
  my = e.clientY;
  cur.style.left = mx + "px";
  cur.style.top = my + "px";
});
(function loop() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  crr.style.left = rx + "px";
  crr.style.top = ry + "px";
  requestAnimationFrame(loop);
})();
document.querySelectorAll("a,button,.sc2,.pc,.tag,.av-dot").forEach((el) => {
  el.addEventListener("mouseenter", () => {
    crr.classList.add("hov");
    cur.style.transform = "translate(-50%,-50%) scale(1.5)";
    cur.style.background = "var(--p)";
  });
  el.addEventListener("mouseleave", () => {
    crr.classList.remove("hov");
    cur.style.transform = "translate(-50%,-50%) scale(1)";
    cur.style.background = "var(--c)";
  });
});

/* AVATAR CYCLE */
const slots = [
  document.getElementById("s0"),
  document.getElementById("s1"),
  document.getElementById("s2"),
];
const dots = document.querySelectorAll(".av-dot");
const avl = document.getElementById("avl");
const lbls = ["Photo Mode", "Wireframe Mode", "Pixel Mode"];
let cur_ = 0,
  timer;
function gs(n) {
  slots[cur_].classList.add("off");
  dots[cur_].classList.remove("on");
  cur_ = n;
  slots[cur_].classList.remove("off");
  dots[cur_].classList.add("on");
  clearInterval(timer);
  const delay = cur_ === 0 ? 6000 : 2500;
  timer = setTimeout(() => gs((cur_ + 1) % 2), delay);
}
timer = setTimeout(() => gs(1), 5000);

/* BACKGROUND: fireflies + pulse rings */
(function () {
  const cv = document.getElementById("bgc"),
    c = cv.getContext("2d");
  let W, H;
  function rsz() {
    W = cv.width = window.innerWidth;
    H = cv.height = window.innerHeight;
  }
  rsz();
  window.addEventListener("resize", rsz);
  const flies = Array.from({ length: 50 }, () => ({
    x: Math.random() * 1920,
    y: Math.random() * 1080,
    r: Math.random() * 1.6 + 0.5,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3,
    col:
      Math.random() > 0.55
        ? "0,245,255"
        : Math.random() > 0.5
          ? "191,0,255"
          : "255,0,110",
    a: Math.random() * 0.45 + 0.12,
    ph: Math.random() * Math.PI * 2,
  }));
  const rings = [0, 0.33, 0.66].map((t) => ({ t }));
  let tk = 0;
  function draw() {
    c.clearRect(0, 0, W, H);
    tk += 0.011;
    flies.forEach((f) => {
      f.x += f.vx;
      f.y += f.vy;
      if (f.x < 0) f.x = W;
      if (f.x > W) f.x = 0;
      if (f.y < 0) f.y = H;
      if (f.y > H) f.y = 0;
      const a = f.a * (0.55 + 0.45 * Math.sin(tk * 1.3 + f.ph));
      c.beginPath();
      c.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      c.fillStyle = `rgba(${f.col},${a})`;
      c.shadowBlur = 7;
      c.shadowColor = `rgb(${f.col})`;
      c.fill();
      c.shadowBlur = 0;
    });
    rings.forEach((rng) => {
      rng.t += 0.0016;
      if (rng.t > 1) rng.t = 0;
      const rad = rng.t * Math.max(W, H) * 0.6;
      const op = (1 - rng.t) * 0.055;
      c.beginPath();
      c.arc(W / 2, H / 2, rad, 0, Math.PI * 2);
      c.strokeStyle = `rgba(0,245,255,${op})`;
      c.lineWidth = 1;
      c.stroke();
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

/* NAV */
window.addEventListener("scroll", () =>
  document.getElementById("nav").classList.toggle("sc", scrollY > 50),
);
function tm() {
  document.getElementById("mn").classList.toggle("open");
}
function cm() {
  document.getElementById("mn").classList.remove("open");
}

/* REVEAL */
const obs = new IntersectionObserver(
  (en) => {
    en.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("vis");
      e.target.querySelectorAll(".sb").forEach((b) => b.classList.add("on"));
      obs.unobserve(e.target);
    });
  },
  { threshold: 0.13 },
);
document.querySelectorAll(".rv,.rvl,.ti").forEach((el) => obs.observe(el));

/* TYPING */
const et = document.getElementById("et");
const txt = "Software Developer Intern— Impact Program 2026";
let i = 0;
function tp() {
  if (i < txt.length) {
    et.textContent += txt[i++];
    setTimeout(tp, 62);
  }
}
setTimeout(tp, 500);
