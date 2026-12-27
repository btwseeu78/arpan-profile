/* Mounts the module drawing on the page and keeps its note and buttons in step. Loaded after kernel.js and before module.js, which calls hairline(). */
(() => {
  const stage = document.getElementById("stage");
  const title = document.getElementById("layer-note-title");
  const text = document.getElementById("layer-note-text");
  const buttons = [...document.querySelectorAll("[data-layer]")];
  const HOME = "kubernetes";

  const show = (name) => {
    const button = buttons.find((b) => b.dataset.layer === name);
    title.textContent = button.dataset.title;
    text.textContent = button.dataset.text;
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
  };

  window.hairline = (figure) => {
    HL.inject(document);
    stage.replaceChildren();
    const svg = HL.mk("svg", { viewBox: "0 0 400 320", "aria-hidden": "true" }, stage);
    let current = "";
    const read = {
      get textContent() { return current; },
      set textContent(value) { current = value; show(value === "rest" ? HOME : value); },
    };
    const handle = figure.mount({ stage, svg, read }, figure.range[1]);
    buttons.forEach((b) => b.addEventListener("click", () => { handle.pick(b.dataset.layer); show(b.dataset.layer); }));
    show(HOME);
    document.documentElement.classList.add("js");
  };
})();
