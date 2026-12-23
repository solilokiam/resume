// Turns the timeline into tabs on wide screens. On phones, in print and without
// JavaScript, every role is simply shown.
const wide = matchMedia("(min-width: 44.01rem)");
const experience = document.querySelector(".experience");
const list = document.querySelector(".blocks");
const tabs = [...list.querySelectorAll("a")];
const panels = tabs.map((tab) => document.querySelector(tab.hash));
const skills = [...document.querySelectorAll("[data-tool]")];
const tiles = [...document.querySelectorAll(".tile")];
// The colored block that sits on the selected role and slides between roles.
const marker = document.createElement("div");
marker.className = "marker";
marker.setAttribute("aria-hidden", "true");
marker.hidden = true;
list.after(marker);
const latestJob = document.querySelector(".panel").id;

function select(index) {
  tabs.forEach((tab, i) => {
    const on = i === index;
    tab.setAttribute("aria-selected", on);
    tab.tabIndex = on ? 0 : -1;
    if (on) {
      panels[i].removeAttribute("hidden");
      panels[i].tabIndex = 0;
    } else {
      // "until-found" keeps the text reachable with the browser's page search.
      panels[i].setAttribute("hidden", "until-found");
      panels[i].removeAttribute("tabindex");
    }
  });
  marker.style.left = tabs[index].style.left;
  marker.style.width = tabs[index].style.width;
  marker.classList.toggle("side", tabs[index].classList.contains("side"));
  const used = panels[index].dataset.tools.split(" ");
  for (const skill of skills) {
    skill.classList.toggle("used", used.includes(skill.dataset.tool));
  }
}

// Reserve room for the longest role so the page never jumps between roles.
function reserveHeight() {
  if (!wide.matches) return;
  const current = tabs.findIndex((tab) => tab.tabIndex === 0);
  experience.style.minHeight = "";
  let tallest = 0;
  for (let i = 0; i < tabs.length; i++) {
    select(i);
    const style = getComputedStyle(experience);
    const padding =
      Number.parseFloat(style.paddingTop) +
      Number.parseFloat(style.paddingBottom);
    panels[i].style.height = "auto";
    tallest = Math.max(tallest, panels[i].offsetHeight + padding);
    panels[i].style.height = "";
  }
  experience.style.minHeight = `${Math.ceil(tallest)}px`;
  select(current);
}

function enable() {
  document.documentElement.classList.add("tabbed");
  marker.hidden = false;
  list.setAttribute("role", "tablist");
  tabs.forEach((tab, i) => {
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", panels[i].id);
    panels[i].setAttribute("role", "tabpanel");
  });
  const linked = tabs.findIndex((tab) => tab.hash === location.hash);
  const latest = tabs.findIndex((tab) => tab.hash === `#${latestJob}`);
  select(linked >= 0 ? linked : latest);
  reserveHeight();
}

function disable() {
  document.documentElement.classList.remove("tabbed");
  marker.hidden = true;
  experience.style.minHeight = "";
  list.removeAttribute("role");
  tabs.forEach((tab, i) => {
    for (const name of ["role", "aria-controls", "aria-selected", "tabindex"]) {
      tab.removeAttribute(name);
    }
    panels[i].setAttribute("role", "group");
    panels[i].removeAttribute("hidden");
    panels[i].removeAttribute("tabindex");
  });
  for (const skill of skills) skill.classList.remove("used");
}

function choose(index) {
  const previous = tabs.findIndex((tab) => tab.tabIndex === 0);
  if (index === previous) return;
  const direction = Math.sign(index - previous);
  const wasUsed = skills.map((skill) => skill.classList.contains("used"));
  window.motion.slide(marker, () => select(index));
  window.motion.nudge(
    experience,
    tiles.filter((tile) => tile !== experience),
    direction,
  );
  window.motion.reveal(panels[index], direction);
  const isUsed = (skill) => skill.classList.contains("used");
  window.motion.popSkills(
    skills.filter((skill, i) => isUsed(skill) && !wasUsed[i]),
    skills.filter((skill, i) => !isUsed(skill) && wasUsed[i]),
  );
  history.replaceState(null, "", tabs[index].hash);
}

tabs.forEach((tab, i) => {
  tab.addEventListener("click", (event) => {
    if (!wide.matches || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    choose(i);
  });
  tab.addEventListener("keydown", (event) => {
    if (!wide.matches) return;
    const target = {
      ArrowRight: (i + 1) % tabs.length,
      ArrowLeft: (i - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
      " ": i,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    choose(target);
    tabs[target].focus();
  });
  panels[i].addEventListener("beforematch", () => select(i));
});

const update = () => (wide.matches ? enable() : disable());
wide.addEventListener("change", update);
addEventListener("hashchange", update);
addEventListener("resize", reserveHeight);
addEventListener("beforeprint", disable);
addEventListener("afterprint", update);
update();
window.motion.arrive(tiles);
document.fonts.ready.then(reserveHeight);

// Switching language keeps the role you were reading: ids are the same in all.
for (const link of document.querySelectorAll(".switcher a")) {
  link.addEventListener("click", () => {
    link.hash = location.hash;
  });
}
