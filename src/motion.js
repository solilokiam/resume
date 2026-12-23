// Springy motion for the dashboard. Nothing here changes state: the page is
// already correct before an animation starts, so skipping one is always safe.
const calm = matchMedia("(prefers-reduced-motion: reduce)");

// Samples a damped spring into a CSS linear() easing. Lower damping, more bounce.
function spring(stiffness, damping) {
  const frequency = Math.sqrt(stiffness);
  const ratio = damping / (2 * frequency);
  const damped = frequency * Math.sqrt(1 - ratio * ratio);
  const seconds = 6.9 / (ratio * frequency);
  const points = Array.from({ length: 41 }, (_, i) => {
    const t = (i / 40) * seconds;
    const swing =
      Math.cos(damped * t) +
      ((ratio * frequency) / damped) * Math.sin(damped * t);
    return (1 - Math.exp(-ratio * frequency * t) * swing).toFixed(4);
  });
  points[40] = "1";
  const easing = `linear(${points.join(",")})`;
  return CSS.supports("transition-timing-function", easing)
    ? { duration: seconds * 1000, easing }
    : { duration: 250, easing: "ease-out" };
}

const glide = spring(260, 26);
const soft = spring(190, 23);
const pop = spring(480, 30);

function play(element, from, timing, delay = 0) {
  for (const animation of element.getAnimations()) animation.cancel();
  // Only a start frame: the browser animates to wherever the element belongs.
  element.animate([from, {}], { ...timing, delay, fill: "backwards" });
}

// Tiles rise into place once, on load. They stay visible throughout.
function arrive(tiles) {
  if (calm.matches) return;
  tiles.forEach((tile, i) => {
    play(tile, { transform: `translateY(${12 + i * 4}px)` }, soft, i * 35);
  });
}

// Runs `change`, then slides the marker from where it was, even mid-flight.
function slide(marker, change) {
  const before = marker.getBoundingClientRect();
  for (const animation of marker.getAnimations()) animation.cancel();
  change();
  if (calm.matches) return;
  const parent = marker.offsetParent.getBoundingClientRect();
  const from = {
    left: `${before.left - parent.left}px`,
    top: `${before.top - parent.top}px`,
    width: `${before.width}px`,
    height: `${before.height}px`,
  };
  play(marker, from, glide);
}

// The dashboard leans the way you moved along the timeline: the role tile most,
// its neighbours a little, each a beat later.
function nudge(main, others, direction) {
  if (calm.matches) return;
  play(
    main,
    {
      transform: `translateX(${direction * 14}px) rotate(${direction * 0.2}deg)`,
    },
    soft,
  );
  others.forEach((tile, i) => {
    play(
      tile,
      { transform: `translateX(${direction * 5}px)` },
      soft,
      30 + i * 30,
    );
  });
}

function reveal(panel, direction) {
  if (calm.matches) return;
  const lines = panel.querySelectorAll(".dates, h3, .job-title, .work li");
  lines.forEach((line, i) => {
    const distance = line.matches("h3") ? 40 : 20;
    play(
      line,
      { transform: `translateX(${direction * distance}px)`, opacity: 0 },
      glide,
      i * 30,
    );
  });
  panel.querySelectorAll(".tools li").forEach((tool, i) => {
    play(tool, { transform: "scale(0.8)", opacity: 0 }, pop, 140 + i * 35);
  });
}

function popSkills(added, removed) {
  if (calm.matches) return;
  added.forEach((skill, i) => {
    play(skill, { transform: "scale(0.8)" }, pop, 60 + i * 45);
  });
  for (const skill of removed) play(skill, { transform: "scale(1.05)" }, pop);
}

// A global, not a module: browsers block modules on pages opened from disk.
window.motion = { arrive, nudge, popSkills, reveal, slide };
