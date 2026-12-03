// The Word Clinic — the rules. Pure logic, no DOM: every move is decided
// here so the game can be tested without a browser.
//
// How a round works:
// - A patient word arrives too long. Each operation removes exactly ONE
//   letter (click it, or pick it with the keyboard).
// - If what remains is a word in the clinic's dictionary, the patient
//   stabilises: +10 points, and the operation counts.
// - If what remains is not a word, the patient flatlines: lose 1 of 3
//   heartbeats, the letter snaps back, no points.
// - Shrink the patient to a single letter and it is discharged: +50 points
//   and +15 for every heartbeat still beating.
// - Reach a terminal word (a real word with no valid removal left) and the
//   patient stabilises there instead: the round ends with partial credit,
//   +5 for every letter already removed.
// - Lose all 3 heartbeats and the patient is lost: 0 for the round.
// - Six patients, then the final tally.

import { PATIENTS, TERMINAL, WORD_SET } from "./words.js";

export const POINTS_PER_CUT = 10;
export const POINTS_DISCHARGE = 50;
export const POINTS_PER_HEARTBEAT = 15;
export const POINTS_STABILISED_PER_CUT = 5;
export const MAX_HEARTBEATS = 3;
export const HINT_COST = 25;

/** Every index whose removal leaves a word in the dictionary. */
export function validCuts(word) {
  const cuts = [];
  for (let i = 0; i < word.length; i++) {
    const rest = word.slice(0, i) + word.slice(i + 1);
    if (WORD_SET.has(rest)) cuts.push(i);
  }
  return cuts;
}

/** True when the word has no valid removal left (a terminal word). */
export function isTerminal(word) {
  return TERMINAL.has(word) || validCuts(word).length === 0;
}

export function createGame() {
  return {
    screen: "title", // title | play | roundEnd | gameOver
    patientIndex: 0,
    word: "",
    heartbeats: MAX_HEARTBEATS,
    score: 0,
    roundScore: 0,
    cuts: 0,
    message: "",
    messageKind: "", // ok | bad | info
    lastCut: -1,
    roundResult: null, // discharged | stabilised | lost
    rounds: [], // { patient, result, score } per finished patient
    hintUsed: false,
    hintIndex: -1,
  };
}

export function startPatient(game, index) {
  const patient = PATIENTS[index];
  game.patientIndex = index;
  game.word = patient.word;
  game.heartbeats = MAX_HEARTBEATS;
  game.roundScore = 0;
  game.cuts = 0;
  game.message = `${patient.owner} is on the table. Remove one letter at a time — only real words keep them alive.`;
  game.messageKind = "info";
  game.lastCut = -1;
  game.roundResult = null;
  game.hintUsed = false;
  game.hintIndex = -1;
  game.screen = "play";
  return game;
}

export function startGame(game) {
  game.score = 0;
  game.rounds = [];
  return startPatient(game, 0);
}

/**
 * Remove the letter at `index`. Returns what happened so the renderer can
 * say it out loud. The word only changes on a valid cut.
 */
export function removeLetter(game, index) {
  if (game.screen !== "play") return { kind: "ignored" };
  if (index < 0 || index >= game.word.length) return { kind: "ignored" };
  const rest = game.word.slice(0, index) + game.word.slice(index + 1);
  if (!WORD_SET.has(rest)) {
    game.heartbeats -= 1;
    game.lastCut = -1;
    game.message = `"${rest}" is not a word here — flatline! The letter snaps back.`;
    game.messageKind = "bad";
    if (game.heartbeats <= 0) {
      game.roundResult = "lost";
      game.rounds.push({ patient: PATIENTS[game.patientIndex].word, result: "lost", score: 0 });
      game.screen = "roundEnd";
      return { kind: "lost" };
    }
    return { kind: "flatline", heartbeats: game.heartbeats };
  }
  game.word = rest;
  game.cuts += 1;
  game.roundScore += POINTS_PER_CUT;
  game.lastCut = index;
  game.hintIndex = -1;
  if (rest.length === 1) {
    const bonus = POINTS_DISCHARGE + game.heartbeats * POINTS_PER_HEARTBEAT;
    game.roundScore += bonus;
    game.score += game.roundScore;
    game.roundResult = "discharged";
    game.rounds.push({ patient: PATIENTS[game.patientIndex].word, result: "discharged", score: game.roundScore });
    game.message = PATIENTS[game.patientIndex].discharge;
    game.messageKind = "ok";
    game.screen = "roundEnd";
    return { kind: "discharged", bonus };
  }
  if (isTerminal(rest)) {
    const bonus = game.cuts * POINTS_STABILISED_PER_CUT;
    game.roundScore += bonus;
    game.score += game.roundScore;
    game.roundResult = "stabilised";
    game.rounds.push({ patient: PATIENTS[game.patientIndex].word, result: "stabilised", score: game.roundScore });
    game.message = `"${rest}" is a real word, but it cannot shrink any further — stabilised here.`;
    game.messageKind = "ok";
    game.screen = "roundEnd";
    return { kind: "stabilised", bonus };
  }
  game.message = `"${rest}" is a real word — the patient stabilises. Keep cutting.`;
  game.messageKind = "ok";
  return { kind: "cut", word: rest };
}

/** Reveal one valid cut. Costs points, once per patient. */
export function useHint(game) {
  if (game.screen !== "play" || game.hintUsed) return { kind: "ignored" };
  const cuts = validCuts(game.word);
  if (cuts.length === 0) return { kind: "ignored" };
  game.hintUsed = true;
  game.hintIndex = cuts[0];
  game.score = Math.max(0, game.score - HINT_COST);
  game.message = `Nurse Vera points at the ${game.hintIndex + 1}${ordinal(game.hintIndex + 1)} letter. (−${HINT_COST} points)`;
  game.messageKind = "info";
  return { kind: "hint", index: cuts[0] };
}

function ordinal(n) {
  if (n === 1) return "st";
  if (n === 2) return "nd";
  if (n === 3) return "rd";
  return "th";
}

/** Move to the next patient, or to the final tally when the ward is empty. */
export function nextPatient(game) {
  if (game.patientIndex + 1 >= PATIENTS.length) {
    game.screen = "gameOver";
    return game;
  }
  return startPatient(game, game.patientIndex + 1);
}

export function patientsSaved(game) {
  return game.rounds.filter((r) => r.result !== "lost").length;
}
