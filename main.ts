// Your Dog's One-Line Yelp Review of Living With You
// Candidates drafted for this household, judged on: Yelp shape, a fresh
// laugh, dog voice end to end, and one exact detail only this home has.
//  A. Management hides my pill in cheese / slipper under the rug as rent
//  B. He pretends the cheese is for him, then tells the vet I'm big-boned
//  C. He spells W-A-L-K so I won't understand; at thunder I sleep on his feet
//  D. He apologises to the chair he bumps, then steps on my paw: "move"
//  E. "Last bite" means the crust he never wanted, served like a ceremony
//  F. My bowl is washed more often than his mug, now a small civilisation
// A wins: reciprocal deception, a named object, reviewer voice, and the
// joke lands in the first clause instead of waiting for a final twist.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const review =
  "★★★★☆ Management hides my pill in cheese and calls it a treat; " +
  "I hide his left slipper under the hall rug and call it rent. " +
  "Warm floor, fair terms, mutual respect. Would chew again.";

if ([...review].length > 199) throw new Error("review over 199 characters");

const out = process.env.OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, review, "utf8");
console.log(review);
console.log([...review].length, "characters");
