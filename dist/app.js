const $ = (s) => document.querySelector(s);
const tabs = [...document.querySelectorAll("nav button")];
let mode = 0;
function read(key) {
  try {
    const data = JSON.parse(localStorage.getItem("jam." + key));
    if (Array.isArray(data))
      return data.filter((id) => games.some((g) => g.id === id));
  } catch {}
  return [];
}
function save(key, ids) {
  try {
    localStorage.setItem("jam." + key, JSON.stringify(ids));
  } catch {}
}
let favourites = read("stars"),
  recent = read("recent");
function render() {
  const q = $("input").value.toLowerCase().trim();
  const list = (
    mode === 2 ? recent.map((id) => games.find((g) => g.id === id)) : games
  ).filter(
    (g) =>
      (mode !== 1 || favourites.includes(g.id)) &&
      [g.title, g.ru, g.genre, g.id, ...(g.aliases || [])]
        .join(" ").toLowerCase().includes(q),
  );
  tabs.forEach((b, i) => b.setAttribute("aria-pressed", String(i === mode)));
  $("section").replaceChildren();
  $("#empty").hidden = !!list.length;
  $("#empty span").textContent = q
    ? "No matching games."
    : mode === 1
      ? "Tap a heart to save a game here."
      : "Games you open will appear here.";
  for (const g of list) {
    const card = document.createElement("article");
    card.innerHTML =
      '<a><canvas width="192" height="108" aria-hidden="true"></canvas><strong></strong><small></small></a><button></button>';
    const link = card.querySelector("a"),
      heart = card.querySelector("button");
    link.href = g.url;
    link.querySelector("strong").textContent = g.title;
    link.querySelector("small").textContent = g.genre + " · " + g.ru;
    link.onclick = () => {
      recent = [g.id, ...recent.filter((id) => id !== g.id)];
      save("recent", recent);
    };
    function sync() {
      const on = favourites.includes(g.id);
      heart.textContent = on ? "♥" : "♡";
      heart.setAttribute("aria-label", "Favourite " + g.title);
      heart.setAttribute("aria-pressed", String(on));
    }
    heart.onclick = () => {
      favourites = favourites.includes(g.id)
        ? favourites.filter((id) => id !== g.id)
        : [...favourites, g.id];
      save("stars", favourites);
      if (mode === 1) render();
      else sync();
    };
    sync();
    drawCover(link.querySelector("canvas"), g.id);
    $("section").append(card);
  }
}
tabs.forEach(
  (b, i) =>
    (b.onclick = () => {
      mode = i;
      render();
    }),
);
$("input").oninput = render;
$("#empty button").onclick = () => {
  mode = 0;
  $("input").value = "";
  render();
};
window.addEventListener("pageshow", render);
render();
