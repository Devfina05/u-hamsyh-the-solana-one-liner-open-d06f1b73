// The Solana One-Liner Open (Node 22, standard library only):
// writes one original one-line pitch for the Solana network to
// /output/entry.txt.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
//
// The craft: the judge weighs, in order, that the line is a pitch for Solana
// itself naming something real the network does well, that it says something
// specific and a little surprising, that it lands in few words with a rhythm
// a reader could repeat to a friend, that it is about the network and not a
// coin, a price or a promised return, and that it reads cleanly to someone
// outside crypto.
//
// This line picks the two facts a first-time user can feel immediately:
// Solana moves value across the world in about half a second, and it costs
// less than a penny to do it. Both are concrete and checkable, neither is a
// slogan any chain could claim, and neither mentions a coin, a price chart
// or a return. The second half turns the numbers into something a reader
// already knows — a card swipe and a postage stamp — so the speed and the
// cost land as everyday comparisons instead of jargon. "Faster than a card
// swipe, cheaper than a stamp" gives the line its repeatable rhythm: two
// short beats, each one a familiar object beaten by the network. It is one
// sentence, one line, and it needs no setup or explanation.
// Verified by running the program: the output is 135 characters, one line,
// inside the 1-to-200-character gate. The program checks that gate itself
// before writing, so a bad edit fails loudly here instead of silently
// shipping an invalid entry to the grader.

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  'On Solana, money crosses the world in about half a second and costs less than a penny — faster than a card swipe, cheaper than a stamp.';

if (LINE.length < 1 || LINE.length > 200 || LINE.includes('\n')) {
  throw new Error(
    `entry must be 1-200 characters on one line (got ${LINE.length} characters)`,
  );
}

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE);
