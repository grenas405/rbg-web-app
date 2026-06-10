/* app.js — scroll reveals + the speed-bag workout. Small, composable, no deps. */

const COLORS = ["#C8102E", "#E8B23A", "#F2EDE4", "#8E0B20"];

/** Reveal sections as they scroll into view. */
function watchReveals() {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.15 },
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

/** Throw one sweat spark out from (x, y). */
function throwSpark(layer, x, y) {
  const piece = document.createElement("div");
  piece.className = "spark";
  piece.style.left = `${x}px`;
  piece.style.top = `${y}px`;
  piece.style.background = COLORS[Math.floor(Math.random() * COLORS.length)];
  piece.style.setProperty("--dur", `${0.7 + Math.random() * 0.9}s`);
  piece.style.setProperty("--dx", `${(Math.random() - 0.5) * 320}px`);
  piece.style.setProperty("--dy", `${-40 - Math.random() * 220}px`);
  piece.style.setProperty("--spin", `${180 + Math.random() * 720}deg`);
  if (Math.random() > 0.5) piece.style.borderRadius = "50%";
  layer.appendChild(piece);
  piece.addEventListener("animationend", () => piece.remove());
}

/** Burst a handful of sparks around a point. */
function burst(layer, x, y, count = 30) {
  for (let i = 0; i < count; i++) {
    throwSpark(layer, x + (Math.random() - 0.5) * 80, y + (Math.random() - 0.5) * 60);
  }
}

/** Flash "DING! DING! DING!" at a point — end of the round. */
function ringBell(layer, x, y) {
  const flash = document.createElement("div");
  flash.className = "bell-flash";
  flash.textContent = "DING! DING! DING!";
  flash.style.left = `${x}px`;
  flash.style.top = `${y}px`;
  layer.appendChild(flash);
  flash.addEventListener("animationend", () => flash.remove());
}

/** Wire the speed bag: every third hit ends the round with the bell. */
function wireSpeedBag() {
  const bag = document.querySelector(".speedbag");
  const hint = document.getElementById("bag-btn");
  const layer = document.getElementById("spark-layer");
  if (!bag || !layer) return;

  let hits = 0;
  const hit = () => {
    hits += 1;
    bag.classList.remove("is-hit");
    void bag.getBoundingClientRect(); // restart the rattle animation
    bag.classList.add("is-hit");
    const box = bag.getBoundingClientRect();
    const cx = box.left + box.width / 2;
    const cy = box.top + box.height / 2;
    if (hits % 3 === 0) {
      burst(layer, cx, cy, 80);
      ringBell(layer, cx, box.top + 20);
      if (hint) hint.textContent = `🔔 Round ${hits / 3} in the books — keep going!`;
    } else {
      burst(layer, cx, cy, 14);
      if (hint) hint.textContent = `Work the bag! (${3 - (hits % 3)} more to end the round)`;
    }
  };

  bag.addEventListener("click", hit);
  if (hint) hint.addEventListener("click", hit);
}

watchReveals();
wireSpeedBag();
