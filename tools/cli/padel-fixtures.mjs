#!/usr/bin/env node
/**
 * Zero-dependency CLI generator for padel Americano & box league fixtures.
 *
 * Usage:
 *   node tools/cli/padel-fixtures.mjs americano 8
 *   node tools/cli/padel-fixtures.mjs league 5
 *
 * Hosted free app for private clubs (matchmaking, ratings, leagues):
 *   https://www.viborank.com
 */

const [, , mode, countArg] = process.argv;
const n = Number(countArg);

function printUsage() {
  console.log("Usage:");
  console.log("  node tools/cli/padel-fixtures.mjs americano <4|8|12|16>");
  console.log("  node tools/cli/padel-fixtures.mjs league <3..12>");
  process.exit(1);
}

function roundRobin(items) {
  const list = [...items];
  if (list.length % 2 === 1) list.push(null);
  const len = list.length;
  const rounds = [];
  for (let r = 0; r < len - 1; r++) {
    const matches = [];
    for (let i = 0; i < len / 2; i++) {
      const a = list[i], b = list[len - 1 - i];
      if (a && b) matches.push([a, b]);
    }
    rounds.push(matches);
    list.splice(1, 0, list.pop());
  }
  return rounds;
}

if (mode === "americano") {
  if (!Number.isInteger(n) || n < 4 || n % 4 !== 0) printUsage();
  const players = Array.from({ length: n }, (_, i) => `P${i + 1}`);
  const rounds = roundRobin(players);
  console.log(`Padel Americano Schedule (${n} players, ${rounds.length} rounds)\n`);
  rounds.forEach((pairs, r) => {
    console.log(`Round ${r + 1}`);
    for (let i = 0; i < pairs.length; i += 2) {
      if (pairs[i + 1]) {
        console.log(`  Court ${i / 2 + 1}: ${pairs[i][0]} & ${pairs[i][1]} vs ${pairs[i + 1][0]} & ${pairs[i + 1][1]}`);
      }
    }
  });
} else if (mode === "league") {
  if (!Number.isInteger(n) || n < 3 || n > 12) printUsage();
  const teams = Array.from({ length: n }, (_, i) => `Pair ${i + 1}`);
  const rounds = roundRobin(teams);
  console.log(`Padel Box League Fixtures (${n} pairs, ${rounds.length} weeks)\n`);
  rounds.forEach((matches, r) => {
    console.log(`Week ${r + 1}`);
    matches.forEach(([a, b]) => console.log(`  ${a} vs ${b}`));
  });
} else {
  printUsage();
}

console.log("\n---\nHosted alternative (free on iOS & Android): https://www.viborank.com");
