// The Word Clinic — bootstrap. Wires the clinic's rules to the renderer
// and the input, and nothing else.
//
// ?shot= states (for the maker's screenshots — deterministic, no randomness):
//   ?shot=start  — the title screen with the rules
//   ?shot=play   — a round in progress (PLANTS, two cuts made, score 20)
//   ?shot=end    — the final tally after all six patients

import { createGame, nextPatient, removeLetter, startGame, useHint } from "./clinic.js";
import { bindInput } from "./input.js";
import { render } from "./render.js";
import { PATIENTS } from "./words.js";

const app = document.getElementById("app");
const status = document.getElementById("status");
const game = createGame();

function draw() {
  render(app, game, handlers);
  status.textContent =
    game.screen === "play"
      ? `Patient ${PATIENTS[game.patientIndex].word}, now ${game.word}. Score ${game.score}, ${game.heartbeats} heartbeats. ${game.message}`
      : game.screen === "title"
        ? "The Word Clinic. Six patients wait. Read the rules, then open the ward."
        : game.screen === "roundEnd"
          ? game.message
          : `Final score ${game.score}.`;
}

const handlers = {
  onStart() {
    startGame(game);
    draw();
  },
  onCut(target) {
    if (target === "hint") {
      useHint(game);
    } else {
      removeLetter(game, target);
    }
    draw();
  },
  onNext() {
    nextPatient(game);
    draw();
  },
  onRestart() {
    startGame(game);
    draw();
  },
};

function applyShot() {
  const shot = new URLSearchParams(location.search).get("shot");
  if (shot === "start") {
    game.screen = "title";
    return;
  }
  if (shot === "play") {
    // A round already under way: PLANTS lost its S and its T (PLANT, then
    // PLAN), 20 points banked, all three heartbeats still beating.
    startGame(game);
    removeLetter(game, 5); // PLANTS -> PLANT
    removeLetter(game, 4); // PLANT -> PLAN
    game.message = `"PLAN" is a real word — the patient stabilises. Keep cutting.`;
    game.messageKind = "ok";
    return;
  }
  if (shot === "end") {
    // The whole ward, played through: every patient discharged or
    // stabilised, final tally on screen.
    startGame(game);
    const scripted = [
      [5, 4, 1, 2, 0], // PLANTS -> PLANT -> PLAN -> PAN -> PA -> A
      [2, 0, 1, 0, 0], // STREAM -> STEAM -> TEAM -> TAM -> AM -> M
      [5, 0, 0], // CLOUDS -> CLOUD -> LOUD -> OUD (stabilised)
      [0, 3, 3, 0, 1], // BRIDGE -> RIDGE -> RIDE -> RID -> ID -> I
      [4, 2, 3, 0, 1], // CASTLE -> CASTE -> CATE -> CAT -> AT -> A
      [0, 1, 2, 0, 0], // SPRINT -> PRINT -> PINT -> PIT -> IT -> T
    ];
    for (let p = 0; p < scripted.length; p++) {
      for (const cut of scripted[p]) {
        removeLetter(game, cut);
        if (game.screen !== "play") break;
      }
      if (game.screen === "roundEnd") nextPatient(game);
    }
    return;
  }
}

applyShot();
bindInput(game, handlers);
draw();
