/* Depth for the original constellation, portrait and project banners. */
(() => {
  const canvas = document.querySelector("#constellation-canvas");
  const ctx = canvas.getContext("2d"),
    motion = matchMedia("(prefers-reduced-motion: reduce)");
  const photo = document.querySelector(".photo-frame"),
    hero = document.querySelector("#hero");
  let w,
    h,
    stars = [],
    rgb = "",
    pointer = null,
    frame,
    last = 0,
    dx = 0,
    dy = 0;
  function resize() {
    w = innerWidth;
    h = innerHeight;
    const scale = Math.min(2, devicePixelRatio || 1);
    canvas.width = w * scale;
    canvas.height = h * scale;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    let seed = 75;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    stars = Array.from({ length: Math.min(145, Math.max(46, Math.ceil((w * h) / 10700))) }, () => ({
      x: rnd() * (w + 90) - 45,
      y: rnd() * (h + 90) - 45,
      z: rnd(),
      angle: rnd() * Math.PI * 2,
    }));
    palette();
  }
  function palette() {
    rgb = getComputedStyle(document.documentElement).getPropertyValue("--color-accent-rgb");
    draw(0);
  }
  function draw(delta) {
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);
    const dark = document.documentElement.dataset.theme === "dark";
    ctx.lineWidth = 0.85;
    const zone = w < 650 ? 115 : 157;
    dx += ((pointer ? pointer.x / w - 0.5 : 0) - dx) * 0.07;
    dy += ((pointer ? pointer.y / h - 0.5 : 0) - dy) * 0.07;
    for (const s of stars) {
      const step = delta * (0.004 + s.z * 0.008);
      s.x += Math.cos(s.angle) * step;
      s.y += Math.sin(s.angle) * step;
      if (s.x < -45 || s.x > w + 45) s.angle = Math.PI - s.angle;
      if (s.y < -45 || s.y > h + 45) s.angle = -s.angle;
      s.u = s.x + (s.z - 0.45) * dx * 68;
      s.v = s.y + (s.z - 0.45) * dy * 68;
    }
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      for (let j = i + 1; j < stars.length; j++) {
        const q = stars[j],
          x = s.u - q.u,
          y = s.v - q.v,
          z = (s.z - q.z) * 105;
        if (Math.abs(x) > zone || Math.abs(y) > zone) continue;
        const r = Math.sqrt(x * x + y * y + z * z) / zone;
        if (r >= 1) continue;
        ctx.strokeStyle = "rgba(" + rgb + "," + 0.22 * (1 - r) + ")";
        ctx.beginPath();
        ctx.moveTo(s.u, s.v);
        ctx.lineTo(q.u, q.v);
        ctx.stroke();
      }
      const near = pointer ? Math.max(0, 1 - Math.hypot(s.u - pointer.x, s.v - pointer.y) / zone) : 0;
      if (near) {
        ctx.strokeStyle = "rgba(" + rgb + "," + 0.45 * near + ")";
        ctx.beginPath();
        ctx.moveTo(s.u, s.v);
        ctx.lineTo(pointer.x, pointer.y);
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(" + rgb + "," + ((dark ? 0.23 : 0.15) + s.z * 0.29 + near * 0.35) + ")";
      ctx.beginPath();
      ctx.arc(s.u, s.v, 0.75 + s.z * 1.5 + near, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // Project illustrations are projected from 3D points. Render on demand, not continuously.
  const tau = Math.PI * 2,
    { sin, cos } = Math;
  function illustration(cv, index, x, y) {
    const c = cv.getContext("2d");
    if (!c) return;
    c.clearRect(0, 0, cv.width, cv.height);
    c.save();
    c.translate(180, 110);
    const yaw = x * 0.7 - 0.38,
      pitch = 0.24 + y * 0.5;
    function project([a, b, d]) {
      const u = a * cos(yaw) + d * sin(yaw),
        z = d * cos(yaw) - a * sin(yaw);
      const depth = b * sin(pitch) + z * cos(pitch);
      const k = 1 / (1 - depth * 0.00165);
      return [u * k, (b * cos(pitch) - z * sin(pitch)) * k, depth];
    }
    function path(points, alpha = 0.72, width = 1.7, fill = 0) {
      c.beginPath();
      points.forEach((p, i) => {
        const [a, b] = project(p);
        if (!i) c.moveTo(a, b);
        else c.lineTo(a, b);
      });
      c.lineWidth = width;
      c.strokeStyle = "rgba(255,255,255," + alpha + ")";
      c.stroke();
      if (fill) {
        c.fillStyle = "rgba(243,248,255," + fill + ")";
        c.fill();
      }
    }
    const series = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const dot = (point, r) => {
      const [a, b] = project(point);
      c.fillStyle = "white";
      c.beginPath();
      c.arc(a, b, r, 0, tau);
      c.fill();
    };
    if (index === 0) {
      for (let j = 0; j < 3; j++) {
        const b = 49 - j * 47;
        path(
          [
            [-91, b, -56],
            [91, b, -56],
            [91, b, 56],
            [-91, b, 56],
            [-91, b, -56],
          ],
          0.85,
          2.4,
          0.12,
        );
        for (let k = 0; k < 4; k++)
          path(
            [
              [-60, b, k * 19 - 30],
              [k === 3 ? 10 : 55, b, k * 19 - 30],
            ],
            0.7,
            2.3,
          );
        dot([-91, b, 56], 4);
        dot([91, b, -56], 4);
      }
    } else if (index === 1) {
      const p = (i, side) => [(i - 24) * 4.7, side * 43 * cos(i * 0.19), side * 43 * sin(i * 0.19)];
      for (const side of [-1, 1])
        path(
          series(49, (i) => p(i, side)),
          0.86,
          2.8,
        );
      for (let i = 0; i <= 48; i += 3) {
        path([p(i, 1), p(i, -1)], 0.64, 1.5);
        dot(p(i, 1), 3);
        dot(p(i, -1), 3);
      }
    } else if (index === 2) {
      const layer = (j, i) => [
        (j - 1.5) * 56,
        (i - ([3, 5, 5, 2][j] - 1) / 2) * 32,
        18 * sin(i * 2 + j),
      ];
      let prev = [];
      [3, 5, 5, 2].forEach((n, j) => {
        const now = series(n, (i) => layer(j, i));
        now.forEach((p) => {
          prev.forEach((q) => path([p, q], 0.38, 1.25));
          dot(p, 5);
        });
        prev = now;
      });
    } else if (index === 3) {
      for (let j = -8; j <= 8; j++) {
        path(
          series(65, (i) => [68 * cos((tau * i) / 64), 68 * sin((tau * i) / 64), j * 4]),
          0.57,
          1.4,
        );
      }
      for (let i = 0; i < 32; i++) {
        path(
          [-32, 32].map((z) => [68 * cos((i * tau) / 32), 68 * sin((i * tau) / 32), z]),
          0.47,
          1.25,
        );
      }
      path(
        [
          [-48, 0, 44],
          [-24, 0, 44],
          [-10, -30, 44],
          [6, 24, 44],
          [21, -9, 44],
          [27, 0, 44],
          [51, 0, 44],
        ],
        1,
        4,
      );
    } else if (index === 4) {
      const rect = (a, b, d, r, l) => [
        [a, b, d],
        [a + r, b, d],
        [a + r, b, d + l],
        [a, b, d + l],
        [a, b, d],
      ];
      path(rect(-105, 40, -65, 210, 130), 0.8, 2.5, 0.12);
      for (let i = 0; i < 4; i++) path(rect(-96 + 50 * i, 40, -55, 40, 75), 0.73, 2, 0.1);
      path(
        [
          [-72, 40, 51],
          [-72, -29, 51],
          [72, -60, 51],
        ],
        0.95,
        6,
      );
      for (let i = 0; i < 6; i++) dot([-72 + 27 * i, -29 - 5.9 * i, 51], 5);
    } else {
      for (let j = 0; j < 3; j++) {
        const z = 38 - j * 48;
        path(
          [
            [-79, -58, z],
            [79, -58, z],
            [79, 58, z],
            [-79, 58, z],
            [-79, -58, z],
          ],
          0.86,
          2,
          0.09,
        );
        path(
          [
            [-79, -35, z],
            [79, -35, z],
          ],
          0.63,
        );
      }
      for (let i = 0; i < 3; i++) dot([-64 + i * 10, -47, 38], 2.6);
      path(
        [
          [-19, -10, 38],
          [-39, 7, 38],
          [-19, 24, 38],
        ],
        1,
        4,
      );
      path(
        [
          [19, -10, 38],
          [39, 7, 38],
          [19, 24, 38],
        ],
        1,
        4,
      );
      path(
        [
          [9, -18, 38],
          [-9, 32, 38],
        ],
        1,
        4,
      );
    }
    c.restore();
  }
  document.querySelectorAll(".model").forEach((cv, i) => {
    illustration(cv, i, 0, 0);
    const card = cv.closest(".project-card");
    card.onpointermove = (e) => {
      if (motion.matches || e.pointerType !== "mouse") return;
      const box = card.getBoundingClientRect();
      illustration(
        cv,
        i,
        (e.clientX - box.left) / box.width - 0.5,
        (e.clientY - box.top) / box.height - 0.5,
      );
    };
    card.onpointerleave = () => illustration(cv, i, 0, 0);
  });
  function reset() {
    pointer = null;
    photo.style.removeProperty("--tilt");
  }
  addEventListener(
    "pointermove",
    (e) => {
      if (motion.matches || e.pointerType !== "mouse") return;
      pointer = { x: e.clientX, y: e.clientY };
      const b = hero.getBoundingClientRect();
      if (b.bottom < 0) return;
      const x = e.clientX / w - 0.5,
        y = (e.clientY - b.top) / b.height - 0.5;
      photo.style.setProperty(
        "--tilt",
        -y + " " + x + " 0 " + Math.min(6, Math.hypot(x, y) * 10) + "deg",
      );
    },
    { passive: true },
  );
  document.documentElement.addEventListener("pointerleave", reset);
  window.addEventListener("blur", reset);
  if (!ctx) {
    document.documentElement.classList.add("no-canvas");
    return;
  }
  function loop(now) {
    if (now - last >= 32) {
      draw(Math.min(55, now - last));
      last = now;
    }
    frame = requestAnimationFrame(loop);
  }
  function animate() {
    cancelAnimationFrame(frame);
    reset();
    if (!motion.matches && !document.hidden) frame = requestAnimationFrame(loop);
    else draw(0);
  }
  new MutationObserver(palette).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  addEventListener("resize", resize);
  document.addEventListener("visibilitychange", animate);
  motion.addEventListener("change", animate);
  resize();
  animate();
})();
