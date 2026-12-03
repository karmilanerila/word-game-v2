// The Word Clinic — keyboard and mouse input. Clicking a tile cuts that
// letter; the keyboard moves a focus across the tiles and cuts with Enter.
// H asks Nurse Vera for a hint. Nothing here decides a rule — it only turns
// a key or a click into a call the main loop handles.

export function bindInput(game, handlers) {
  const app = document.getElementById("app");
  let focus = 0;

  function tiles() {
    return [...app.querySelectorAll(".tile")];
  }

  function showFocus() {
    tiles().forEach((t, i) => t.classList.toggle("focused", i === focus));
  }

  document.addEventListener("keydown", (event) => {
    if (game.screen !== "play") return;
    const letters = tiles();
    if (letters.length === 0) return;
    if (event.key === "ArrowLeft") {
      focus = (focus - 1 + letters.length) % letters.length;
      showFocus();
      event.preventDefault();
    } else if (event.key === "ArrowRight") {
      focus = (focus + 1) % letters.length;
      showFocus();
      event.preventDefault();
    } else if (event.key === "Enter" || event.key === " ") {
      handlers.onCut(focus);
      focus = 0;
      event.preventDefault();
    } else if (event.key === "h" || event.key === "H") {
      handlers.onCut("hint");
      event.preventDefault();
    }
  });

  // Keep the focus ring honest after every re-render.
  const observer = new MutationObserver(() => {
    focus = 0;
    showFocus();
  });
  observer.observe(app, { childList: true, subtree: true });
}
