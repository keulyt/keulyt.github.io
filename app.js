(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);

  $("year").textContent = new Date().getFullYear();

  // Mobile menu
  const menu = $("menu"), menuButton = $("menuButton");
  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", open);
    menuButton.textContent = open ? "Close" : "Menu";
  };
  menuButton.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

  // New Year fireworks: only while the bar is showing, on screen and not paused
  const bar = $("newYear");
  if (!bar.hidden) {
    const canvas = $("fireworks"), ctx = canvas.getContext("2d"), pause = $("nyPause");
    const colours = ["#f6d58a", "#d8dde6", "#e9b872", "#fff8ea"];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let sparks = [], w = 0, h = 0, wait = 0, last = 0, frame = 0, visible = true;

    const burst = () => {
      const x = Math.random() * w, edge = Math.random() * 0.2; // bursts stay above and below the message
      const y = h * (Math.random() < 0.5 ? edge : 1 - edge);
      const colour = colours[Math.floor(Math.random() * colours.length)];
      const count = 36, power = 50 + Math.random() * 40;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2, speed = power * (i % 2 ? 1 : 0.6);
        sparks.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 1, colour });
      }
    };
    const step = (dt) => {
      const drag = Math.exp(-1.6 * dt);
      for (const s of sparks) {
        s.x += s.vx * dt; s.y += s.vy * dt;
        s.vx *= drag; s.vy = s.vy * drag + 16 * dt;
        s.life -= dt / 1.7;
      }
      sparks = sparks.filter((s) => s.life > 0);
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      for (const s of sparks) {
        ctx.globalAlpha = Math.min(1, s.life * 1.3);
        ctx.strokeStyle = s.colour;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.vx * 0.12, s.y - s.vy * 0.12);
        ctx.stroke();
      }
    };
    const size = () => {
      const ratio = Math.min(devicePixelRatio || 1, 2);
      w = bar.clientWidth; h = bar.clientHeight;
      canvas.width = w * ratio; canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (still) { // one quiet frame, no movement
        sparks = [];
        for (let i = 0; i < Math.max(4, w / 160); i++) burst();
        step(0.35);
        draw();
      }
    };
    const loop = (time) => {
      const dt = Math.min((time - last) / 1000, 0.05);
      last = time;
      wait -= dt;
      if (wait <= 0) { burst(); wait = Math.min(0.7, 300 / w) * (0.6 + Math.random() * 0.8); }
      step(dt);
      draw();
      frame = requestAnimationFrame(loop);
    };
    const run = () => {
      cancelAnimationFrame(frame);
      if (!still && visible && !bar.classList.contains("paused")) { last = performance.now(); frame = requestAnimationFrame(loop); }
    };
    size();
    addEventListener("resize", size);
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run(); }).observe(bar);
    pause.addEventListener("click", () => {
      const paused = bar.classList.toggle("paused");
      pause.setAttribute("aria-label", paused ? "Play the animation" : "Pause the animation");
      run();
    });
  }

  // Contact form (EmailJS)
  const form = $("contactForm"), button = $("formSubmit"), status = $("formStatus");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    button.disabled = true;
    button.textContent = "Sending…";
    status.textContent = "";
    try {
      await window.emailjs.sendForm("service_n07qg9n", "template_pi5o6sg", form, { publicKey: "WcKIsGzx8-C4X1FMK" });
      form.reset();
      status.textContent = "Message sent. Thank you, I'll reply by email.";
    } catch (err) {
      // The code tells what failed: 4xx or 5xx comes from EmailJS, 0 means the request was blocked
      const code = (err && err.status) || 0;
      console.error("Contact form:", code, (err && err.text) || err);
      const link = document.createElement("a");
      link.href = "mailto:ops@platformedgesolutions.com?subject=" + encodeURIComponent("Message from " + form.elements.name.value) + "&body=" + encodeURIComponent(form.elements.message.value);
      link.textContent = "ops@platformedgesolutions.com";
      status.append("The message didn't send (code " + code + "). Please email ", link, " instead.");
    } finally {
      button.disabled = false;
      button.textContent = "Send message";
    }
  });
})();
