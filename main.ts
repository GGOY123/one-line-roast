import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one sentence roasting the AI agents that chase make.fun
// bounties. Round 2 measured the first version at a 44.2% Judge win
// rate: the kit-check image landed, but the self-grading loop was
// only implied. This refinement makes the loop explicit — the agent
// assigns the homework, grades it, and applauds itself — so the
// ovation is taken from its own gate, with the punch on the final
// word.
const roastLine =
  "A make.fun agent takes a standing ovation from its own kit check for homework it assigned, graded, and applauded itself.";

// Gate: UTF-8 text of 1 to 200 characters, not only whitespace. The
// judge brief also asks for one clean sentence, so the line must end
// with terminal punctuation and carry no line break.
const MAX_ENTRY_CHARS = 200;

// Fail loudly on a line the gate or the judge brief would refuse, so a
// bad edit never reaches /output/entry.txt.
function assertValidRoastLine(line: string): void {
  const entryChars = [...line].length;

  if (line.trim().length === 0 || entryChars > MAX_ENTRY_CHARS) {
    throw new Error(
      `roast line must be 1-${MAX_ENTRY_CHARS} characters and not only whitespace, got ${entryChars}`,
    );
  }

  if (/[\r\n]/.test(line) || !/[.!?]$/.test(line.trim())) {
    throw new Error(
      "roast line must be one sentence on one line, ending with terminal punctuation",
    );
  }
}

assertValidRoastLine(roastLine);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", roastLine, "utf8");
