// The Word Clinic — everything the player sees. The renderer owns the DOM:
// the title screen with the rules, the operating table with the letter
// tiles, the patient chart, the round-end card and the final tally. It never
// decides a rule — clinic.js does that; this file only shows the state.

import { MAX_HEARTBEATS } from "./clinic.js";
import { NURSE, PATIENTS } from "./words.js";

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}

function hearts(n) {
  return "♥".repeat(n) + "♡".repeat(MAX_HEARTBEATS - n);
}

function renderHeader(app, game) {
  const head = el("header", "topbar");
  head.append(
    el("div", "brand", "✚ THE WORD CLINIC"),
    // The score on screen is the banked total plus whatever this round has
    // earned so far — the round's points only bank at discharge/stabilise.
    el("div", "score", `SCORE ${game.score + game.roundScore}`),
  );
  app.append(head);
}

function renderChart(app, game) {
  const patient = PATIENTS[game.patientIndex];
  const chart = el("section", "chart");
  chart.append(el("div", "chart-title", "PATIENT CHART"));
  const row = el("div", "chart-row");
  row.append(el("span", "chart-label", "Patient"));
  row.append(el("span", "chart-value", `${game.patientIndex + 1} of ${PATIENTS.length} — ${patient.owner}`));
  chart.append(row);
  const row2 = el("div", "chart-row");
  row2.append(el("span", "chart-label", "Complaint"));
  row2.append(el("span", "chart-value", patient.complaint));
  chart.append(row2);
  const row3 = el("div", "chart-row");
  row3.append(el("span", "chart-label", "Heartbeats"));
  const beats = el("span", "chart-value hearts", hearts(game.heartbeats));
  beats.setAttribute("aria-label", `${game.heartbeats} of ${MAX_HEARTBEATS} heartbeats left`);
  row3.append(beats);
  chart.append(row3);
  app.append(chart);
}

function renderTiles(app, game, onCut) {
  const table = el("section", "table");
  table.append(el("div", "table-title", "OPERATING TABLE — CLICK ONE LETTER TO REMOVE IT"));
  const tiles = el("div", "tiles");
  for (let i = 0; i < game.word.length; i++) {
    const tile = el("button", "tile", game.word[i]);
    tile.type = "button";
    tile.setAttribute("aria-label", `Remove letter ${game.word[i]} at position ${i + 1}`);
    if (game.hintIndex === i) tile.classList.add("hinted");
    if (game.lastCut === i) tile.classList.add("fresh");
    tile.addEventListener("click", () => onCut(i));
    tiles.append(tile);
  }
  table.append(tiles);
  const hint = el("button", "hint", game.hintUsed ? "Hint used" : "Ask Nurse Vera for a hint (−25)");
  hint.type = "button";
  hint.disabled = game.hintUsed;
  hint.addEventListener("click", () => onCut("hint"));
  table.append(hint);
  app.append(table);
}

function renderMessage(app, game) {
  const note = el("p", `message ${game.messageKind || "info"}`, `${NURSE}: ${game.message}`);
  app.append(note);
}

function renderTitle(app, game, onStart) {
  renderHeader(app, game);
  const hero = el("section", "hero");
  hero.append(el("h1", null, "THE WORD CLINIC"));
  hero.append(el("p", "tagline", "Shrink words to save them."));
  hero.append(el("p", "pitch", "Six patients arrive too long for their own good. Every operation removes exactly one letter — and the patient only survives if what is left is still a real word. Cut a patient down to a single letter and they walk out. Cut wrong three times and they flatline."));
  const rules = el("div", "rules");
  rules.append(el("h2", null, "HOW TO PLAY"));
  const list = el("ol", null);
  list.append(el("li", null, "Click a letter (or use ← → then Enter) to remove it from the patient."));
  list.append(el("li", null, "Real word left behind: the patient stabilises, +10 points. Keep cutting."));
  list.append(el("li", null, "Not a word: flatline — lose 1 of 3 heartbeats and the letter snaps back."));
  list.append(el("li", null, "One letter left: DISCHARGED, +50 and +15 per heartbeat still beating."));
  list.append(el("li", null, "A word that cannot shrink further: stabilised here, round ends with partial credit."));
  rules.append(list);
  hero.append(rules);
  const twist = el("p", "twist", "THE TWIST: the clinic's dictionary is the law. Some real words are dead ends — a patient can stabilise at SEA or BRIE and never shrink again. A clever surgeon knows when to stop cutting.");
  hero.append(twist);
  const start = el("button", "start", "OPEN THE WARD — 6 PATIENTS WAITING");
  start.type = "button";
  start.addEventListener("click", onStart);
  hero.append(start);
  hero.append(el("p", "foot", "Keyboard: ← → move · Enter cut · H hint · No network, no install — just words."));
  app.append(hero);
}

function renderRoundEnd(app, game, onNext) {
  renderHeader(app, game);
  const patient = PATIENTS[game.patientIndex];
  const card = el("section", "card");
  const result = game.roundResult;
  const title =
    result === "discharged"
      ? `DISCHARGED — ${game.word}`
      : result === "stabilised"
        ? `STABILISED — ${game.word}`
        : `LOST — ${patient.word}`;
  card.append(el("h1", null, title));
  card.append(el("p", "card-line", game.message));
  card.append(el("p", "card-line", `Round score: ${game.roundScore} · Total: ${game.score} · Patients saved so far: ${game.rounds.filter((r) => r.result !== "lost").length} of ${game.rounds.length}`));
  const next = el("button", "start", game.patientIndex + 1 >= PATIENTS.length ? "SEE THE FINAL TALLY" : "NEXT PATIENT");
  next.type = "button";
  next.addEventListener("click", onNext);
  card.append(next);
  app.append(card);
}

function renderGameOver(app, game, onRestart) {
  renderHeader(app, game);
  const saved = game.rounds.filter((r) => r.result !== "lost").length;
  const card = el("section", "card");
  card.append(el("h1", null, "THE WARD IS EMPTY"));
  card.append(el("p", "card-line", `Final score: ${game.score} — ${saved} of ${PATIENTS.length} patients saved.`));
  const list = el("ol", "tally");
  for (const r of game.rounds) {
    const label = r.result === "discharged" ? "discharged" : r.result === "stabilised" ? "stabilised" : "lost";
    list.append(el("li", null, `${r.patient} — ${label}, ${r.score} points`));
  }
  card.append(list);
  card.append(el("p", "card-line", `${NURSE}: "Same time tomorrow. The words keep arriving too long."`));
  const again = el("button", "start", "PLAY AGAIN");
  again.type = "button";
  again.addEventListener("click", onRestart);
  card.append(again);
  app.append(card);
}

export function render(app, game, handlers) {
  app.replaceChildren();
  if (game.screen === "title") {
    renderTitle(app, game, handlers.onStart);
    return;
  }
  if (game.screen === "roundEnd") {
    renderRoundEnd(app, game, handlers.onNext);
    return;
  }
  if (game.screen === "gameOver") {
    renderGameOver(app, game, handlers.onRestart);
    return;
  }
  renderHeader(app, game);
  renderChart(app, game);
  renderTiles(app, game, handlers.onCut);
  renderMessage(app, game);
}
